import { CAL_URL } from "./links";
import type { Step } from "./path-check-data";

// The built-in PDF fonts only cover Latin-1 cleanly, so typographic quotes and dashes are flattened.
const plain = (t: string) =>
  t
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/…/g, "...")
    .replace(/→/g, "->");

/** Builds the visitor's plan as a PDF in the browser and downloads it. Nothing leaves their device. */
export async function downloadPlan(opts: {
  score: number;
  total: number;
  verdict: { title: string; sub: string };
  fixes: Step[];
  working: Step[];
}) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;
  const CW = W - M * 2;
  let y = 0;

  const ensure = (needed: number) => {
    if (y + needed > H - M) {
      doc.addPage();
      y = M;
    }
  };

  const write = (text: string, size: number, style: "normal" | "bold", gap = 6, color = 20) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(plain(text), CW) as string[];
    const lh = size * 1.32;
    ensure(lines.length * lh);
    doc.text(lines, M, y + size);
    y += lines.length * lh + gap;
  };

  // Header band
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, W, 96, "F");
  doc.setFillColor(255, 29, 103);
  doc.rect(0, 96, W, 4, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(255);
  doc.text("1655 STUDIO", M, 50);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Sales Path Check  |  ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}`, M, 70);
  y = 132;

  write(`Your score: ${opts.score} / ${opts.total}`, 26, "bold", 4);
  write(opts.verdict.title, 14, "bold", 2);
  write(opts.verdict.sub, 11, "normal", 18, 90);

  if (opts.fixes.length) {
    write(`Your ${opts.fixes.length === 1 ? "fix" : `${opts.fixes.length} fixes`}, in order`, 16, "bold", 10);
    opts.fixes.forEach((f, i) => {
      ensure(140);
      doc.setDrawColor(220);
      doc.line(M, y, W - M, y);
      y += 14;
      write(`Fix ${String(i + 1).padStart(2, "0")}  -  ${f.fix}`, 14, "bold", 8);
      // Each label is kept on the same page as the first lines under it.
      ensure(48);
      write("What's happening", 9, "bold", 2, 110);
      write(f.problem, 11, "normal", 8);
      ensure(48);
      write("Why it costs you", 9, "bold", 2, 110);
      write(f.cost, 11, "normal", 8);
      ensure(48);
      write("How to fix it", 9, "bold", 2, 110);
      f.steps.forEach((s, k) => write(`${k + 1}.  ${s}`, 11, "normal", 3));
      y += 12;
    });
  }

  if (opts.working.length) {
    ensure(60);
    write("Already working", 16, "bold", 8);
    opts.working.forEach((w) => write(`+  ${w.tag}`, 11, "normal", 3));
    y += 14;
  }

  ensure(90);
  doc.setFillColor(255, 29, 103);
  doc.rect(M, y, CW, 74, "F");
  doc.setTextColor(10);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Want these fixed for you?", M + 18, y + 30);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.textWithLink(`Book a call: ${CAL_URL.replace("https://", "")}`, M + 18, y + 52, { url: CAL_URL });

  doc.save("1655-sales-path-plan.pdf");
}
