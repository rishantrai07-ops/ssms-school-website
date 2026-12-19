"use client";

import AdmissionPDF from "./AdmissionPDF";

interface StudentAdmissionPDFProps {
  admission: Record<string, any>;
}

export default function StudentAdmissionPDF({
  admission,
}: StudentAdmissionPDFProps) {
  return <AdmissionPDF admission={admission} containerId="student-admission-pdf" />;
}
