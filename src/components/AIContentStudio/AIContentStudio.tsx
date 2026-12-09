"use client";

import { Fragment, useState } from "react";
import LottieIcon from "@/components/LottieIcon/LottieIcon";
import { draft, initialTopic, modes, sample, type Mode } from "./studioLogic";
import styles from "./AIContentStudio.module.css";

const runLabels: Record<Mode, string> = {
  correct: "صحّح النص",
  rewrite: "أعد الصياغة",
  generate: "ولّد مسودة",
};

export default function AIContentStudio() {
  const [mode, setMode] = useState<Mode>("correct");
  const [source, setSource] = useState(sample);
  const [topic, setTopic] = useState(initialTopic);
  const [proposal, setProposal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [status, setStatus] = useState("معاينة بقواعد وقوالب محلية");

  const input = mode === "generate" ? topic : source;
  const canApply = Boolean(proposal && proposal !== input.trim());

  function resetProposal(nextStatus = "معاينة بقواعد وقوالب محلية") {
    setProposal("");
    setStatus(nextStatus);
  }

  function changeMode(next: Mode) {
    setMode(next);
    resetProposal();
  }

  function changeInput(value: string) {
    if (mode === "generate") setTopic(value);
    else setSource(value);
    resetProposal();
  }

  function run() {
    const next = draft(mode, input);
    setProposal(next);
    setStatus(next && next !== input.trim() ? "المسودة جاهزة للمراجعة" : "لم تجد الأداة المحلية تعديلًا لهذا النص.");
  }

  function apply() {
    if (!canApply) return;
    setHistory(current => [...current, source]);
    setSource(proposal);
    setMode("correct");
    resetProposal("تم اعتماد المسودة داخل المحرّر");
  }

  function undo() {
    if (!history.length) return;
    setSource(history[history.length - 1]);
    setHistory(current => current.slice(0, -1));
    setMode("correct");
    resetProposal("تم استرجاع النص السابق");
  }

  const originalWords = input.trim().split(/(\s+)/);
  const suggestedWords = proposal.split(/(\s+)/);

  return (
    <section className={styles.section} id="ai-content-studio" lang="ar" dir="rtl" aria-labelledby="studio-title">
      <div className={styles.layout}>
        <header className={styles.introBlock}>
          <span className={styles.eyebrow} dir="ltr">04 / AI CONTENT STUDIO</span>
          <h2 id="studio-title">من مسودة أولى<br/><em>إلى نصّ للنشر.</em></h2>
          <p>جرّبي أدوات التحرير على إعلان جمعيتك، وراجعي كل تعديل قبل اعتماد المسودة.</p>
          <div className={styles.introDetail} aria-hidden="true"><span/><span/><span/></div>
        </header>

        <div className={styles.desk}>
          <div className={styles.bar}>
            <div className={styles.barTitle}><LottieIcon icon="brand" className={styles.barIcon}/><b>محرّر الجمعية</b></div>
            <span className={styles.localBadge}>تجربة محلية</span>
          </div>
          <div className={styles.tools} role="group" aria-label="أداة التحرير">
            {modes.map(item => (
              <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => changeMode(item.id)}>
                <LottieIcon icon={item.icon} className={styles.toolIcon}/>{item.label}
              </button>
            ))}
          </div>
          <div className={styles.sheet}>
            <div className={styles.pane}>
              <label htmlFor="studio-input">{mode === "generate" ? "موضوع المحتوى" : "النص الأصلي"}</label>
              <textarea id="studio-input" rows={4} maxLength={2500} value={input} onChange={event => changeInput(event.target.value)}/>
              <button className={styles.run} type="button" disabled={!input.trim()} onClick={run}>{runLabels[mode]}</button>
            </div>
            <div className={`${styles.pane} ${styles.proposalPane}`}>
              <h3>المسودة المقترحة</h3>
              <output aria-live="off" className={proposal ? styles.result : styles.placeholder}>
                {!proposal ? "ستظهر المسودة هنا للمراجعة." : mode === "correct" ? suggestedWords.map((word, index) => (
                  <Fragment key={index}>{word === originalWords[index] ? word : <mark>{word}</mark>}</Fragment>
                )) : proposal}
              </output>
            </div>
          </div>
          <div className={styles.foot}>
            <span className={styles.status} role="status">{status}</span>
            <div className={styles.footActions}>
              <button type="button" className={styles.undo} disabled={!history.length} onClick={undo}>تراجع</button>
              <button type="button" className={styles.apply} disabled={!canApply} onClick={apply}>اعتماد المسودة</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
