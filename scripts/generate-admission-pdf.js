const fs = require("fs");
const path = require("path");
const { jsPDF } = require("jspdf");

function generateAdmissionFormPDF() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginLeft = 14;
  const marginRight = 14;
  const contentWidth = pageWidth - marginLeft - marginRight; // 182mm

  // Professional Color Palette
  const COLOR_PRIMARY = [26, 92, 42]; // Deep Forest Green
  const COLOR_ACCENT = [201, 168, 76]; // Warm Gold
  const COLOR_TEXT = [30, 30, 30]; // Dark Charcoal
  const COLOR_MUTED = [85, 85, 85]; // Medium Slate Gray
  const COLOR_LIGHT_BG = [246, 250, 246]; // Soft green-tinted background
  const COLOR_BORDER = [185, 198, 185]; // Clean border gray

  // Helper: Section Header Banner
  function drawSectionHeader(y, title) {
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(marginLeft, y, contentWidth, 6.5, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(title.toUpperCase(), marginLeft + 4, y + 4.6);
  }

  // Helper: Field Box with proper vertical separation of label & writing space
  function drawFieldBox(x, y, w, h, label, subtext = "") {
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.25);
    doc.setFillColor(255, 255, 255);
    doc.rect(x, y, w, h, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(label, x + 2.5, y + 4);

    if (subtext) {
      const labelW = doc.getTextWidth(label);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(6.5);
      doc.setTextColor(...COLOR_MUTED);
      if (labelW + doc.getTextWidth(subtext) + 6 < w) {
        doc.text(subtext, x + 2.5 + labelW + 2, y + 4);
      } else {
        doc.text(subtext, x + 2.5, y + 7.5);
      }
    }
  }

  // Helper: Checkbox
  function drawCheckbox(x, y, label, isBold = false) {
    doc.setDrawColor(...COLOR_PRIMARY);
    doc.setLineWidth(0.35);
    doc.rect(x, y - 2.8, 3.2, 3.2);

    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLOR_TEXT);
    doc.text(label, x + 4.8, y);
    return 4.8 + doc.getTextWidth(label) + 4;
  }

  // Helper: Dotted Handwriting Guide Line
  function drawGuideLine(x1, y, x2) {
    doc.setDrawColor(190, 190, 190);
    doc.setLineWidth(0.25);
    doc.setLineDashPattern([1, 1.2], 0);
    doc.line(x1, y, x2, y);
    doc.setLineDashPattern([], 0);
  }

  // =========================================================================
  // PAGE 1: STUDENT DETAILS & RESIDENTIAL INFORMATION
  // =========================================================================

  // Outer Page Borders
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.7);
  doc.rect(marginLeft - 4, 8, contentWidth + 8, pageHeight - 16);
  doc.setLineWidth(0.25);
  doc.setDrawColor(...COLOR_ACCENT);
  doc.rect(marginLeft - 3, 9, contentWidth + 6, pageHeight - 18);

  // Logo (Top Left)
  const logoPath = path.join(__dirname, "../public/logo.jpeg");
  if (fs.existsSync(logoPath)) {
    try {
      const logoData = fs.readFileSync(logoPath).toString("base64");
      // 1:1 aspect ratio square logo
      doc.addImage(logoData, "JPEG", marginLeft + 2, 12, 23, 23);
    } catch (e) {
      console.warn("Could not add logo image on page 1:", e.message);
    }
  }

  // Header Typography
  const headerTextX = marginLeft + 28;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("SUNSHINE MODEL SCHOOL", headerTextX, 18);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_ACCENT);
  doc.text("Learning for Enlightenment • Established 2000", headerTextX, 22.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_TEXT);
  doc.text("Hatipotha Bazaar, Alipurduar, West Bengal – 736201", headerTextX, 26.8);
  doc.text("Phone: +91 96356 50048 | Email: bssms2000@gmail.com", headerTextX, 31);

  // Passport Size Photo Box (Top Right)
  const photoW = 32;
  const photoH = 41;
  const photoX = marginLeft + contentWidth - photoW;
  const photoY = 12;

  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.35);
  doc.setLineDashPattern([1.5, 1.5], 0);
  doc.roundedRect(photoX, photoY, photoW, photoH, 1, 1);
  doc.setLineDashPattern([], 0);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("AFFIX RECENT", photoX + photoW / 2, photoY + 14, { align: "center" });
  doc.text("PASSPORT SIZE", photoX + photoW / 2, photoY + 18, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.text("COLOUR PHOTO", photoX + photoW / 2, photoY + 22, { align: "center" });
  doc.setFont("helvetica", "italic");
  doc.setFontSize(6);
  doc.text("(Self-Attested)", photoX + photoW / 2, photoY + 26.5, { align: "center" });

  // Main Form Title Bar (Sits cleanly to the left of the photo box)
  const titleW = contentWidth - photoW - 4; // 146mm
  const titleY = 36.5;
  doc.setFillColor(...COLOR_PRIMARY);
  doc.roundedRect(marginLeft, titleY, titleW, 7.2, 1, 1, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text("ADMISSION APPLICATION FORM", marginLeft + titleW / 2, titleY + 5, { align: "center" });

  // Meta Strip (Academic Session, Form No, Date)
  const metaY = 45.5;
  doc.setFillColor(...COLOR_LIGHT_BG);
  doc.roundedRect(marginLeft, metaY, titleW, 7.5, 1, 1, "FD");
  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginLeft, metaY, titleW, 7.5, 1, 1, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Academic Session:", marginLeft + 3, metaY + 5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLOR_TEXT);
  doc.text("2026 – 2027", marginLeft + 30, metaY + 5);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Form No.:", marginLeft + 53, metaY + 5);
  drawGuideLine(marginLeft + 68, metaY + 5.5, marginLeft + 98);

  doc.text("Date:", marginLeft + 104, metaY + 5);
  drawGuideLine(marginLeft + 113, metaY + 5.5, marginLeft + titleW - 3);

  // -------------------------------------------------------------------------
  // SECTION 1: STUDENT INFORMATION
  // -------------------------------------------------------------------------
  let curY = 56.5;
  drawSectionHeader(curY, "1. Student Information");
  curY += 8.5;

  // 1.1 Full Name of Student
  drawFieldBox(marginLeft, curY, contentWidth, 12, "1.1 Full Name of Student (in CAPITAL Letters):");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 1.2 DOB, 1.3 Age, 1.4 Gender
  const col3W = (contentWidth - 6) / 3; // 58.6mm

  // Date of Birth
  drawFieldBox(marginLeft, curY, col3W, 12, "1.2 Date of Birth:", "(DD / MM / YYYY)");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + col3W - 4);

  // Age as on 31 March
  drawFieldBox(marginLeft + col3W + 3, curY, col3W, 12, "1.3 Age as on 31-03-2026:");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_TEXT);
  doc.text("______ Years   ______ Months", marginLeft + col3W + 7, curY + 9);

  // Gender
  drawFieldBox(marginLeft + (col3W + 3) * 2, curY, col3W, 12, "1.4 Gender:");
  let gX = marginLeft + (col3W + 3) * 2 + 4;
  gX += drawCheckbox(gX, curY + 9, "Male");
  gX += drawCheckbox(gX, curY + 9, "Female");
  drawCheckbox(gX, curY + 9, "Other");
  curY += 14;

  // 1.5 Class Applying For & 1.6 Blood Group
  const classW = 138;
  const bgW = contentWidth - classW - 3; // 41mm

  drawFieldBox(marginLeft, curY, classW, 12, "1.5 Class Applying For:");
  let clX = marginLeft + 4;
  const classList = ["Nur", "LKG", "UKG", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
  classList.forEach((cls) => {
    clX += drawCheckbox(clX, curY + 9, cls);
  });

  drawFieldBox(marginLeft + classW + 3, curY, bgW, 12, "1.6 Blood Group:");
  drawGuideLine(marginLeft + classW + 7, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 1.7 Aadhaar Number & 1.8 Mother Tongue
  const col2W = (contentWidth - 4) / 2; // 89mm
  drawFieldBox(marginLeft, curY, col2W, 12, "1.7 Student Aadhaar Card Number (12 Digits):");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_TEXT);
  doc.text("[   ] [   ] [   ] [   ]  —  [   ] [   ] [   ] [   ]  —  [   ] [   ] [   ] [   ]", marginLeft + 6, curY + 9);

  drawFieldBox(marginLeft + col2W + 4, curY, col2W, 12, "1.8 Mother Tongue:");
  drawGuideLine(marginLeft + col2W + 8, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 1.9 Nationality, 1.10 Religion, 1.11 Category / Caste
  drawFieldBox(marginLeft, curY, col3W, 12, "1.9 Nationality:");
  let nX = marginLeft + 4;
  nX += drawCheckbox(nX, curY + 9, "Indian");
  drawCheckbox(nX, curY + 9, "Other");

  drawFieldBox(marginLeft + col3W + 3, curY, col3W, 12, "1.10 Religion:");
  drawGuideLine(marginLeft + col3W + 7, curY + 9.5, marginLeft + col3W * 2 - 1);

  drawFieldBox(marginLeft + (col3W + 3) * 2, curY, col3W, 12, "1.11 Category / Caste:");
  let catX = marginLeft + (col3W + 3) * 2 + 3;
  catX += drawCheckbox(catX, curY + 9, "Gen");
  catX += drawCheckbox(catX, curY + 9, "SC");
  catX += drawCheckbox(catX, curY + 9, "ST");
  drawCheckbox(catX, curY + 9, "OBC");
  curY += 14;

  // 1.12 Visible Identification Mark
  drawFieldBox(marginLeft, curY, contentWidth, 12, "1.12 Visible Identification Mark of Student:");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 1.13 Previous School & 1.14 Previous Class
  const prevSchoolW = 118;
  const prevClassW = contentWidth - prevSchoolW - 3; // 61mm
  drawFieldBox(marginLeft, curY, prevSchoolW, 12, "1.13 Previous School Name & Address (if attended):");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + prevSchoolW - 4);

  drawFieldBox(marginLeft + prevSchoolW + 3, curY, prevClassW, 12, "1.14 Previous Class & Result:");
  drawGuideLine(marginLeft + prevSchoolW + 7, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 16;

  // -------------------------------------------------------------------------
  // SECTION 2: RESIDENTIAL & CONTACT INFORMATION
  // -------------------------------------------------------------------------
  drawSectionHeader(curY, "2. Residential & Contact Information");
  curY += 8.5;

  // 2.1 Present Residential Address (Spacious with 2 clear lines)
  drawFieldBox(marginLeft, curY, contentWidth, 17, "2.1 Present Residential Address:", "(House No. / Village, Post Office, Police Station, District, State & PIN Code)");
  drawGuideLine(marginLeft + 4, curY + 9, marginLeft + contentWidth - 4);
  drawGuideLine(marginLeft + 4, curY + 14, marginLeft + contentWidth - 4);
  curY += 19.5;

  // 2.2 Permanent Address
  drawFieldBox(marginLeft, curY, contentWidth, 17, "2.2 Permanent Address:", "(Tick [  ] Same as Present Address, or write below)");
  drawGuideLine(marginLeft + 4, curY + 9, marginLeft + contentWidth - 4);
  drawGuideLine(marginLeft + 4, curY + 14, marginLeft + contentWidth - 4);
  curY += 19.5;

  // 2.3 Primary Contact, 2.4 WhatsApp Contact, 2.5 Email Address
  drawFieldBox(marginLeft, curY, col3W, 12, "2.3 Primary Contact No. *:");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + col3W - 4);

  drawFieldBox(marginLeft + col3W + 3, curY, col3W, 12, "2.4 WhatsApp Number:");
  drawGuideLine(marginLeft + col3W + 7, curY + 9.5, marginLeft + col3W * 2 - 1);

  drawFieldBox(marginLeft + (col3W + 3) * 2, curY, col3W, 12, "2.5 Email Address:");
  drawGuideLine(marginLeft + (col3W + 3) * 2 + 4, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 2.6 Emergency Contact Person & 2.7 Emergency Phone Number
  drawFieldBox(marginLeft, curY, col2W, 12, "2.6 Emergency Contact Person Name:");
  drawGuideLine(marginLeft + 4, curY + 9.5, marginLeft + col2W - 4);

  drawFieldBox(marginLeft + col2W + 4, curY, col2W, 12, "2.7 Emergency Phone & Relationship:");
  drawGuideLine(marginLeft + col2W + 8, curY + 9.5, marginLeft + contentWidth - 4);
  curY += 14;

  // 2.8 Distance & 2.9 Mode of Transport
  drawFieldBox(marginLeft, curY, col2W, 11, "2.8 Distance from School (km):");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_TEXT);
  doc.text("Approx. ________ km", marginLeft + 6, curY + 8.2);

  drawFieldBox(marginLeft + col2W + 4, curY, col2W, 11, "2.9 Mode of Transport:");
  let trX = marginLeft + col2W + 8;
  trX += drawCheckbox(trX, curY + 8.2, "School Bus");
  trX += drawCheckbox(trX, curY + 8.2, "Private Vehicle");
  drawCheckbox(trX, curY + 8.2, "Walking");

  // Page 1 Footer
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("Sunshine Model School • Admission Application Form (Session 2026–2027)", marginLeft, pageHeight - 11);
  doc.text("Page 1 of 2", marginLeft + contentWidth, pageHeight - 11, { align: "right" });

  // =========================================================================
  // PAGE 2: PARENT DETAILS, CHECKLIST, DECLARATION & OFFICE USE (WITH SEAL)
  // =========================================================================
  doc.addPage("a4", "portrait");

  // Page 2 Outer Borders
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.7);
  doc.rect(marginLeft - 4, 8, contentWidth + 8, pageHeight - 16);
  doc.setLineWidth(0.25);
  doc.setDrawColor(...COLOR_ACCENT);
  doc.rect(marginLeft - 3, 9, contentWidth + 6, pageHeight - 18);

  // Top Page 2 Header Banner Strip
  doc.setFillColor(...COLOR_PRIMARY);
  doc.rect(marginLeft, 12, contentWidth, 5.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text("SUNSHINE MODEL SCHOOL — ADMISSION APPLICATION FORM (SESSION 2026–2027)", marginLeft + contentWidth / 2, 15.8, { align: "center" });

  curY = 20.5;

  // -------------------------------------------------------------------------
  // SECTION 3: PARENT & GUARDIAN INFORMATION
  // -------------------------------------------------------------------------
  drawSectionHeader(curY, "3. Parent & Guardian Information");
  curY += 8.5;

  // Father's & Mother's Side-by-Side Detailed Boxes (Height = 54mm: accommodates all 6 fields with zero clipping)
  const parentBoxH = 54;
  const parentColW = (contentWidth - 5) / 2; // 88.5mm

  // Helper for Parent detail field
  function drawParentField(x, y, label, width) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_TEXT);
    doc.text(label, x, y);
    const lw = doc.getTextWidth(label);
    drawGuideLine(x + lw + 2, y + 0.8, x + width);
  }

  // --- FATHER'S BOX ---
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.35);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(marginLeft, curY, parentColW, parentBoxH, 1, 1, "FD");

  doc.setFillColor(...COLOR_LIGHT_BG);
  doc.rect(marginLeft, curY, parentColW, 5.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("3.1 FATHER'S DETAILS", marginLeft + 3, curY + 3.8);

  let fY = curY + 11.5;
  drawParentField(marginLeft + 3, fY, "Full Name:", parentColW - 6);
  fY += 7.8;
  drawParentField(marginLeft + 3, fY, "Occupation / Designation:", parentColW - 6);
  fY += 7.8;
  drawParentField(marginLeft + 3, fY, "Educational Qualification:", parentColW - 6);
  fY += 7.8;
  drawParentField(marginLeft + 3, fY, "Mobile Number *:", parentColW - 6);
  fY += 7.8;
  drawParentField(marginLeft + 3, fY, "WhatsApp / Alt. Number:", parentColW - 6);
  fY += 7.8;
  drawParentField(marginLeft + 3, fY, "Aadhaar Card Number:", parentColW - 6);

  // --- MOTHER'S BOX ---
  const motherX = marginLeft + parentColW + 5;
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.35);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(motherX, curY, parentColW, parentBoxH, 1, 1, "FD");

  doc.setFillColor(...COLOR_LIGHT_BG);
  doc.rect(motherX, curY, parentColW, 5.5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("3.2 MOTHER'S DETAILS", motherX + 3, curY + 3.8);

  let mY = curY + 11.5;
  drawParentField(motherX + 3, mY, "Full Name:", parentColW - 6);
  mY += 7.8;
  drawParentField(motherX + 3, mY, "Occupation / Designation:", parentColW - 6);
  mY += 7.8;
  drawParentField(motherX + 3, mY, "Educational Qualification:", parentColW - 6);
  mY += 7.8;
  drawParentField(motherX + 3, mY, "Mobile Number *:", parentColW - 6);
  mY += 7.8;
  drawParentField(motherX + 3, mY, "WhatsApp / Alt. Number:", parentColW - 6);
  mY += 7.8;
  drawParentField(motherX + 3, mY, "Aadhaar Card Number:", parentColW - 6);

  curY += parentBoxH + 3.5;

  // --- LEGAL GUARDIAN'S BOX ---
  const guardianH = 18;
  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.3);
  doc.rect(marginLeft, curY, contentWidth, guardianH);

  doc.setFillColor(...COLOR_LIGHT_BG);
  doc.rect(marginLeft, curY, contentWidth, 5, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("3.3 LEGAL GUARDIAN'S DETAILS (To be completed only if student is not staying with parents):", marginLeft + 3, curY + 3.6);

  let gY = curY + 10;
  drawParentField(marginLeft + 3, gY, "Guardian Full Name:", 90);
  drawParentField(marginLeft + 96, gY, "Relationship with Student:", 83);
  gY += 6;
  drawParentField(marginLeft + 3, gY, "Contact Number:", 90);
  drawParentField(marginLeft + 96, gY, "Residential Address:", 83);

  curY += guardianH + 4;

  // -------------------------------------------------------------------------
  // SECTION 4: REQUIRED DOCUMENTS CHECKLIST
  // -------------------------------------------------------------------------
  drawSectionHeader(curY, "4. Documents Required to be Attached (Tick Enclosed Copies)");
  curY += 8.5;

  const docBoxH = 22;
  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.25);
  doc.rect(marginLeft, curY, contentWidth, docBoxH);

  const docColW = (contentWidth - 6) / 2;
  const docsLeft = [
    "Attested copy of Student's Birth Certificate",
    "Self-attested copy of Student's Aadhaar Card",
    "Self-attested copies of Parents' Aadhaar Cards",
  ];
  const docsRight = [
    "Previous School Report Card / Marksheet (if applicable)",
    "Original Transfer Certificate (TC) from previous school",
    "Three (3) recent passport-sized coloured photographs",
  ];

  let dY = curY + 5.5;
  docsLeft.forEach((docItem) => {
    drawCheckbox(marginLeft + 4, dY, docItem);
    dY += 6;
  });

  dY = curY + 5.5;
  docsRight.forEach((docItem) => {
    drawCheckbox(marginLeft + docColW + 6, dY, docItem);
    dY += 6;
  });

  curY += docBoxH + 4;

  // -------------------------------------------------------------------------
  // SECTION 5: DECLARATION BY PARENT / GUARDIAN
  // -------------------------------------------------------------------------
  drawSectionHeader(curY, "5. Declaration by Parent / Guardian");
  curY += 8.5;

  const decBoxH = 40;
  doc.setDrawColor(...COLOR_BORDER);
  doc.setLineWidth(0.3);
  doc.setFillColor(255, 255, 255);
  doc.rect(marginLeft, curY, contentWidth, decBoxH);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  doc.setTextColor(...COLOR_TEXT);
  const declarationText =
    "1. I hereby solemnly declare that all particulars furnished by me in this application form are true, complete and correct to the best of my knowledge and belief.\n" +
    "2. I understand that if any information or document submitted is found to be false, incorrect or misleading at any stage, the admission of my ward will be cancelled immediately without any claim or refund.\n" +
    "3. I agree to abide by the rules, regulations, code of conduct, and disciplinary policies of Sunshine Model School as in force from time to time.\n" +
    "4. I undertake to ensure that my ward attends school regularly in proper uniform and adheres to the school's standards of discipline and moral values.";

  const splitDeclaration = doc.splitTextToSize(declarationText, contentWidth - 8);
  doc.text(splitDeclaration, marginLeft + 4, curY + 4.8);

  // Signatures inside Declaration Box
  const sigY = curY + 33.5;
  doc.setDrawColor(140, 140, 140);
  doc.setLineWidth(0.3);

  // Date
  doc.line(marginLeft + 4, sigY, marginLeft + 38, sigY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  doc.setTextColor(...COLOR_TEXT);
  doc.text("Date: ____/____/2026", marginLeft + 4, sigY + 4);

  // Place
  doc.line(marginLeft + 44, sigY, marginLeft + 78, sigY);
  doc.text("Place: ______________", marginLeft + 44, sigY + 4);

  // Mother Signature
  doc.line(marginLeft + 86, sigY, marginLeft + 128, sigY);
  doc.text("Signature of Mother", marginLeft + 91, sigY + 4);

  // Father/Guardian Signature
  doc.line(marginLeft + 136, sigY, marginLeft + contentWidth - 4, sigY);
  doc.text("Signature of Father / Guardian", marginLeft + 138, sigY + 4);

  curY += decBoxH + 4;

  // -------------------------------------------------------------------------
  // SECTION 6: FOR OFFICE USE ONLY (WITH OFFICIAL SCHOOL SEAL AT BOTTOM-RIGHT)
  // -------------------------------------------------------------------------
  drawSectionHeader(curY, "6. For Office Use Only (To be filled by School Administration)");
  curY += 8.5;

  const officeBoxH = 50;
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.4);
  doc.setFillColor(...COLOR_LIGHT_BG);
  doc.rect(marginLeft, curY, contentWidth, officeBoxH, "FD");

  // LEFT SIDE: Office fields and signatures (Width = 136mm)
  const officeLeftW = 136;

  // Row 1
  let offY = curY + 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Application Received Date:", marginLeft + 3, offY);
  drawGuideLine(marginLeft + 38, offY + 0.5, marginLeft + 66);

  doc.text("Admission Status:", marginLeft + 70, offY);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLOR_TEXT);
  doc.text("[ ] Granted    [ ] Rejected    [ ] Pending", marginLeft + 94, offY);

  // Row 2
  offY += 7.5;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Class Admitted To:", marginLeft + 3, offY);
  drawGuideLine(marginLeft + 28, offY + 0.5, marginLeft + 48);

  doc.text("Section:", marginLeft + 51, offY);
  drawGuideLine(marginLeft + 62, offY + 0.5, marginLeft + 74);

  doc.text("Roll No.:", marginLeft + 77, offY);
  drawGuideLine(marginLeft + 89, offY + 0.5, marginLeft + 101);

  doc.text("Scholar / Reg. No.:", marginLeft + 104, offY);
  drawGuideLine(marginLeft + 128, offY + 0.5, marginLeft + officeLeftW - 3);

  // Row 3
  offY += 7.5;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Fee Receipt No.:", marginLeft + 3, offY);
  drawGuideLine(marginLeft + 24, offY + 0.5, marginLeft + 54);

  doc.text("Date of Admission:", marginLeft + 58, offY);
  drawGuideLine(marginLeft + 84, offY + 0.5, marginLeft + 106);

  doc.text("Verified By:", marginLeft + 110, offY);
  drawGuideLine(marginLeft + 125, offY + 0.5, marginLeft + officeLeftW - 3);

  // Row 4: Signature Lines with plenty of space
  const offSigY = curY + 36;
  doc.setDrawColor(130, 130, 130);
  doc.setLineWidth(0.3);

  doc.line(marginLeft + 8, offSigY, marginLeft + 60, offSigY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Signature of Admission In-Charge", marginLeft + 11, offSigY + 4.5);

  doc.line(marginLeft + 76, offSigY, marginLeft + 128, offSigY);
  doc.text("Signature of Principal", marginLeft + 86, offSigY + 4.5);

  // -------------------------------------------------------------------------
  // RIGHT SIDE: OFFICIAL SCHOOL SEAL (AT BOTTOM-RIGHT OF LAST PAGE)
  // -------------------------------------------------------------------------
  // Column: x = 152 to x = 194 (width = 42mm, sits strictly within page margins)
  const sealBoxX = marginLeft + officeLeftW + 2; // 152mm
  const sealBoxW = contentWidth - officeLeftW - 2; // 44mm

  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.35);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(sealBoxX, curY + 2.5, sealBoxW, officeBoxH - 5, 1.5, 1.5, "FD");

  // Seal Title at Top of Seal Box
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.8);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("OFFICIAL SCHOOL SEAL", sealBoxX + sealBoxW / 2, curY + 6.8, { align: "center" });

  // Place the actual official school seal (500x500 square, 1:1 original ratio)
  if (fs.existsSync(logoPath)) {
    try {
      const sealData = fs.readFileSync(logoPath).toString("base64");
      const sealDim = 27; // 27mm x 27mm square
      const sealImgX = sealBoxX + (sealBoxW - sealDim) / 2;
      const sealImgY = curY + 8.5;
      doc.addImage(sealData, "JPEG", sealImgX, sealImgY, sealDim, sealDim);
    } catch (e) {
      console.warn("Could not add school seal to last page:", e.message);
    }
  }

  // Caption under seal
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text("Sunshine Model School", sealBoxX + sealBoxW / 2, curY + 39, { align: "center" });
  doc.setFont("helvetica", "italic");
  doc.setFontSize(5.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("Hatipotha Bazaar, Alipurduar", sealBoxX + sealBoxW / 2, curY + 42, { align: "center" });

  // Page 2 Footer
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("Sunshine Model School • Hatipotha Bazaar, Alipurduar, West Bengal – 736201", marginLeft, pageHeight - 11);
  doc.text("Page 2 of 2", marginLeft + contentWidth, pageHeight - 11, { align: "right" });

  return doc;
}

// Generate and write to files
const doc = generateAdmissionFormPDF();
const pdfBuffer = Buffer.from(doc.output("arraybuffer"));

const targetPaths = [
  path.join(__dirname, "../public/Sunshine_Model_School_Admission_Form.pdf"),
  path.join(__dirname, "../public/admission-form.pdf"),
];

targetPaths.forEach((dest) => {
  fs.writeFileSync(dest, pdfBuffer);
  console.log(`Saved PDF (${pdfBuffer.length} bytes) to ${dest}`);
});
