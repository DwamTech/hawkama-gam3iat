export type Mode = "correct" | "rewrite" | "generate";

export const sample = "تعلن الجمعيه عن ورشه تدريبيه للمتطوعين حول اداره الوقت. ندعوكم الى المشاركه في البرنامج.";
export const initialTopic = "برنامج تأهيل المتطوعين";

export const modes: { id: Mode; label: string; icon: "governance" | "content" | "growth" }[] = [
  { id: "correct", label: "تصحيح إملائي", icon: "governance" },
  { id: "rewrite", label: "إعادة صياغة", icon: "content" },
  { id: "generate", label: "توليد محتوى", icon: "growth" },
];

const spelling = new Map([
  ["الجمعيه", "الجمعية"], ["جمعيه", "جمعية"], ["ورشه", "ورشة"],
  ["تدريبيه", "تدريبية"], ["اداره", "إدارة"], ["الى", "إلى"],
  ["المشاركه", "المشاركة"], ["المؤسسه", "المؤسسة"],
  ["مبادره", "مبادرة"], ["الانشطه", "الأنشطة"],
  ["المدرسه", "المدرسة"], ["مهاره", "مهارة"],
  ["تنميه", "تنمية"], ["الخدمه", "الخدمة"],
  ["المجتمعيه", "المجتمعية"],
]);

export function draft(mode: Mode, input: string): string {
  const clean = input.trim();
  if (!clean) return "";

  if (mode === "generate") {
    return "دعوة للمشاركة في «" + clean + "»\n\nتدعو الجمعية المهتمين بـ«" + clean + "» إلى التعرف على المبادرة والمشاركة فيها.\n\nتفاصيل المشاركة: [الموعد] · [المكان أو الرابط] · [طريقة التسجيل].";
  }

  const corrected = clean.replace(/[\p{Script=Arabic}\p{M}]+/gu, word => spelling.get(word) ?? word);
  if (mode === "correct") return corrected;

  return corrected
    .replace(/^تعلن الجمعية عن (.+?)([.!؟\n]|$)/u, "يسرّ الجمعية أن تقدم $1$2")
    .replace(/ندعوكم إلى المشاركة في/g, "يسعدنا انضمامكم إلى")
    .replace(/يهدف البرنامج إلى/g, "نسعى من خلال البرنامج إلى")
    .replace(/يمكنكم التسجيل/g, "التسجيل متاح لكم");
}
