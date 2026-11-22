import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "public", "Sunshine_Model_School_Admission_Form.pdf");

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Admission form PDF not found" }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Sunshine_Model_School_Admission_Form.pdf"',
        "Content-Length": fileBuffer.length.toString(),
        "Cache-Control": "public, max-age=3600, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Error serving admission form PDF:", error);
    return NextResponse.json({ error: "Failed to download admission form" }, { status: 500 });
  }
}
