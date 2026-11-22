const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const PORT = 3456;
const pdfPath = path.join(__dirname, "../public/Sunshine_Model_School_Admission_Form.pdf");
const outDir = path.join(__dirname, "../public/pdf-preview");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Render PDF</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
</head>
<body style="margin:0; background:#f0f0f0;">
  <div id="status">Loading PDF...</div>
  <canvas id="c1"></canvas>
  <canvas id="c2"></canvas>

  <script>
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    async function renderAndSend() {
      try {
        const loadingTask = pdfjsLib.getDocument('/pdf');
        const pdf = await loadingTask.promise;
        document.getElementById('status').innerText = 'PDF loaded, numPages: ' + pdf.numPages;

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          const viewport = page.getViewport({ scale: 2.0 }); // High resolution 2x
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');

          await page.render({ canvasContext: ctx, viewport: viewport }).promise;
          const dataUrl = canvas.toDataURL('image/png');

          await fetch('/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ page: pageNum, image: dataUrl })
          });
        }

        document.getElementById('status').innerText = 'Completed all pages!';
        await fetch('/done');
      } catch (err) {
        document.getElementById('status').innerText = 'Error: ' + err.message;
        await fetch('/error?msg=' + encodeURIComponent(err.message));
      }
    }

    renderAndSend();
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
  } else if (req.url === "/pdf") {
    res.writeHead(200, {
      "Content-Type": "application/pdf",
      "Access-Control-Allow-Origin": "*",
    });
    fs.createReadStream(pdfPath).pipe(res);
  } else if (req.url === "/save" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const base64Data = data.image.replace(/^data:image\/png;base64,/, "");
        const filePath = path.join(outDir, `page-${data.page}.png`);
        fs.writeFileSync(filePath, Buffer.from(base64Data, "base64"));
        console.log(`Rendered Page ${data.page} -> ${filePath} (${fs.statSync(filePath).size} bytes)`);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: true }));
      } catch (e) {
        res.writeHead(500);
        res.end(e.message);
      }
    });
  } else if (req.url === "/done") {
    console.log("Rendering completed successfully!");
    res.writeHead(200);
    res.end("OK");
    setTimeout(() => {
      server.close();
      process.exit(0);
    }, 500);
  } else if (req.url.startsWith("/error")) {
    console.error("Browser reported error:", req.url);
    res.writeHead(200);
    res.end("OK");
    setTimeout(() => {
      server.close();
      process.exit(1);
    }, 500);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  if (fs.existsSync(edgePath)) {
    console.log("Launching Edge to render pages...");
    const edge = spawn(edgePath, [
      `http://localhost:${PORT}/`,
      "--headless=new",
      "--disable-gpu",
      "--user-data-dir=" + path.join(__dirname, "../.edge-temp"),
    ]);

    edge.on("error", (err) => console.error("Edge launch error:", err));
  } else {
    console.log(`Edge not found at ${edgePath}. Open http://localhost:${PORT}/ in browser.`);
  }
});
