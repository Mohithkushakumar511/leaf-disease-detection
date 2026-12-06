import { jsPDF } from "jspdf";
import { DISEASE_INFO } from "./diseaseInfo";
import type { PredictionResponse } from "./types";

async function toJpegDataUrl(imageUrl: string): Promise<string | null> {
  if (!imageUrl) return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const maxDim = 640;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => resolve(null);
    img.src = imageUrl;
  });
}

export async function generateDiagnosisPdf(
  prediction: PredictionResponse,
  imageUrl: string,
  scanTimestamp: string
): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  // Header bar
  doc.setFillColor(15, 41, 30);
  doc.rect(0, 0, pageWidth, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("CashewGuard AI - Plant Disease Diagnosis Report", margin, 13);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(163, 230, 53);
  doc.text(
    "Pretrained ConvNeXt-Small (5-Class Cashew Leaf Classifier)",
    margin,
    21
  );

  y = 36;
  doc.setTextColor(30, 41, 35);
  doc.setFontSize(9.5);
  doc.text(`Scan Date & Time: ${scanTimestamp}`, margin, y);
  doc.text(`Filename: ${prediction.filename}`, margin, y + 5.5);
  doc.text(
    `Compute Device: ${prediction.device}  |  Inference Time: ${prediction.inference_time_ms.toFixed(1)} ms`,
    margin,
    y + 11
  );

  y += 18;

  // Image + Primary Result side by side
  const jpegData = await toJpegDataUrl(imageUrl);
  const imgBoxW = 58;
  const imgBoxH = 44;

  if (jpegData) {
    doc.setDrawColor(210, 218, 213);
    doc.rect(margin, y, imgBoxW, imgBoxH);
    doc.addImage(jpegData, "JPEG", margin + 1, y + 1, imgBoxW - 2, imgBoxH - 2);
  }

  const infoX = jpegData ? margin + imgBoxW + 8 : margin;
  const infoW = jpegData ? contentWidth - imgBoxW - 8 : contentWidth;

  doc.setFillColor(244, 246, 245);
  doc.rect(infoX, y, infoW, imgBoxH, "F");
  doc.setDrawColor(220, 227, 222);
  doc.rect(infoX, y, infoW, imgBoxH);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(92, 112, 102);
  doc.text("PREDICTED CATEGORY", infoX + 5, y + 8);

  doc.setFontSize(16);
  doc.setTextColor(15, 41, 30);
  doc.text(prediction.predicted_class, infoX + 5, y + 16);

  doc.setFontSize(11);
  doc.setTextColor(77, 124, 15);
  doc.text(`Model Score: ${prediction.confidence.toFixed(2)}%`, infoX + 5, y + 23.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(80, 95, 88);
  doc.text("Top-3 Predictions:", infoX + 5, y + 30.5);
  prediction.top_3.forEach((item, idx) => {
    doc.text(
      `${idx + 1}. ${item.label}: ${item.confidence.toFixed(2)}%`,
      infoX + 5,
      y + 35 + idx * 4
    );
  });

  y += imgBoxH + 10;

  // Disease info & recommendations
  const meta = DISEASE_INFO[prediction.predicted_class]?.en;
  if (meta) {
    const addSection = (title: string, lines: string[]) => {
      if (y > 260) {
        doc.addPage();
        y = 18;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(15, 41, 30);
      doc.text(title, margin, y);
      y += 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(47, 69, 58);
      for (const line of lines) {
        const wrapped = doc.splitTextToSize(line, contentWidth);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 4.6 + 1;
      }
      y += 3;
    };

    addSection("Category Overview", [meta.summary]);
    addSection(
      "Common Visible Symptoms",
      meta.symptoms.map((s) => `- ${s}`)
    );
    addSection(
      "General Prevention Methods",
      meta.prevention.map((s) => `- ${s}`)
    );
    addSection(
      "Recommended Management Practices",
      meta.management.map((s) => `- ${s}`)
    );
    addSection("When to Contact an Agricultural Expert", [meta.whenToConsult]);
  }

  // Disclaimer box
  if (y > 252) {
    doc.addPage();
    y = 18;
  }
  const disclaimerText =
    "IMPORTANT DISCLAIMER: Model confidence is a raw softmax score and not a scientifically calibrated probability. This classifier only recognizes 5 categories (Anthracnose, Gummosis, Healthy, Leaf Miner, Red Rust); unsupported conditions or non-leaf images may produce misleading predictions. Always verify with a qualified agricultural officer or plant pathologist before applying treatments.";
  const wrappedDisclaimer = doc.splitTextToSize(disclaimerText, contentWidth - 8);
  const boxH = wrappedDisclaimer.length * 4.5 + 8;

  doc.setFillColor(254, 249, 195);
  doc.setDrawColor(234, 179, 8);
  doc.rect(margin, y, contentWidth, boxH, "FD");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(113, 63, 18);
  doc.text(wrappedDisclaimer, margin + 4, y + 6);

  const safeName = prediction.filename.replace(/[^a-zA-Z0-9_-]/g, "_");
  doc.save(`CashewGuard_Report_${safeName}.pdf`);
}
