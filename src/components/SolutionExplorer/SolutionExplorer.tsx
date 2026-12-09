"use client";

import { Fragment, useId, useState } from "react";
import { solutions, type Solution } from "./solutionData";
import LottieIcon from "@/components/LottieIcon/LottieIcon";
import { requestDemoWhatsAppHref } from "@/lib/whatsapp";
import styles from "./SolutionExplorer.module.css";

interface SolutionExplorerProps {
  /** Set false when the next CTA strip already contains the same action. */
  showCta?: boolean;
  /** Point to the actual request-demo section or page. */
  demoHref?: string;
  /** Optional callback for an existing client-side lead modal. */
  onRequestDemo?: () => void;
}

function CircuitArt() {
  return (
    <svg className={styles.circuit} viewBox="0 0 1100 280" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true" focusable="false">
      <g stroke="#9ed5b4" strokeWidth="1" opacity=".34">
        <path d="M0 45h100l34 34h82l36 36h75M0 72h70l30 30h72l38 38h92M0 235h130l43-43h94M1100 25H990l-36 36h-100l-32 32h-74M1100 250H980l-42-42h-120l-32-32h-70" />
        <path d="M340 0v40l30 30v40M560 280v-42l30-30h45M680 0v40l-22 22v32" />
      </g>
      <g className={styles.circuitLine} stroke="#eac782" strokeWidth="1.5">
        <path d="M0 45h100l34 34h82l36 36h75M1100 250H980l-42-42h-120l-32-32h-70" />
      </g>
      <g fill="#eac782"><circle cx="327" cy="115" r="3"/><circle cx="716" cy="176" r="3"/><circle cx="370" cy="110" r="2.5"/></g>
    </svg>
  );
}

function ModulePreview({ solution }: { solution: Solution }) {
  return (
    <div className={styles.visual}>
      {/* Illustrative interface, not a screenshot. Replace with approved product imagery if available. */}
      <div className={styles.preview} aria-hidden="true">
        <div className={styles.previewTop}>
          <span className={styles.previewLabel} dir="ltr">HAWKAMA / {solution.code}</span>
          <span className={styles.dots}><i/><i/><i/></span>
        </div>
        <div className={styles.previewBody}>
          <div className={styles.previewRail}>
            <LottieIcon icon="brand" className={styles.railMark}/>
            <LottieIcon icon="services" className={styles.railIcon}/>
            <LottieIcon icon="content" className={styles.railIcon}/>
            <LottieIcon icon="reports" className={styles.railIcon}/>
          </div>
          <div className={styles.previewMain}>
            <div className={styles.previewTitleRow}>
              <span className={styles.previewTitle}>{solution.previewTitle}</span>
              <span className={styles.previewTag}>نموذج</span>
            </div>
            <div className={styles.previewRows}>
              {solution.rows.map((row) => (
                <div className={styles.previewRow} key={row}>
                  <span className={styles.rowMark}><LottieIcon icon={solution.id} className={styles.rowIcon}/></span>
                  <span className={styles.rowText}>{row}</span>
                  <span className={styles.rowStatus}>مثال</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <span className={styles.scanLine}/>
      </div>
      <p className={styles.previewCaption}>معاينة توضيحية للواجهة — ليست لقطة من النظام الفعلي</p>
    </div>
  );
}

export default function SolutionExplorer({ showCta = true, demoHref = requestDemoWhatsAppHref, onRequestDemo }: SolutionExplorerProps) {
  const uid = useId();
  const [activeId, setActiveId] = useState<Solution["id"] | null>(solutions[0].id);
  const headingId = `${uid}-heading`;
  return (
    <section id="solutions" className={styles.section} dir="rtl" lang="ar" aria-labelledby={headingId}>
      <div className={styles.backdrop} aria-hidden="true"/>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow} dir="ltr"><span className={styles.eyebrowDot}/>01 / SOLUTION EXPLORER</p>
            <h2 id={headingId} className={styles.heading}>منظومة واحدة. <span className={styles.headingAccent}>حلول مترابطة.</span></h2>
          </div>
          <div className={styles.introCard}>
            <p className={styles.introLead}>ابدأ بما تحتاجه مؤسستك اليوم.</p>
            <p className={styles.intro}>تصفّح حلولًا رقمية صُممت للجمعيات والأوقاف، واختر المجال الأقرب لأولوياتك لتكتشف تفاصيله.</p>
          </div>
        </header>
        <div className={styles.grid}>
          {solutions.map((solution) => {
            const active = activeId === solution.id;
            const buttonId = `${uid}-${solution.id}-button`;
            const panelId = `${uid}-${solution.id}-panel`;
            return (
              <Fragment key={solution.id}>
                <button type="button" id={buttonId} className={styles.moduleCard} data-active={active} aria-expanded={active} aria-controls={panelId} onClick={() => setActiveId(current => current === solution.id ? null : solution.id)}>
                  <span className={styles.iconBox}><LottieIcon icon={solution.id} className={styles.icon}/></span>
                  <span className={styles.cardText}>
                    <span className={styles.cardTitle}>{solution.title}</span>
                    <span className={styles.cardSummary}>{solution.summary}</span>
                  </span>
                  <span className={styles.cardMeta} aria-hidden="true">
                    <span className={styles.cardCode}>{solution.code}</span>
                    <LottieIcon icon="chevron" className={styles.chevron}/>
                  </span>
                </button>
                <div id={panelId} className={styles.details} role="region" aria-labelledby={buttonId} hidden={!active}>
                  {active && <>
                    <CircuitArt/>
                    <div className={styles.detailCopy}>
                      <p className={styles.detailLabel} dir="ltr"><span className={styles.statusDot}/>SOLUTION / {solution.code}</p>
                      <h3 className={styles.detailHeading}>{solution.heading}</h3>
                      <p className={styles.detailDescription}>{solution.description}</p>
                      <ul className={styles.bullets}>
                        {solution.bullets.map((bullet) => <li key={bullet}><LottieIcon icon="check" className={styles.check}/>{bullet}</li>)}
                      </ul>
                    </div>
                    <ModulePreview solution={solution}/>
                  </>}
                </div>
              </Fragment>
            );
          })}
        </div>
        {showCta && (
          <div className={styles.cta}>
            <p className={styles.ctaText}>تعرّف على الحلول المناسبة لاحتياجات جمعيتك.</p>
            {onRequestDemo ? (
              <button type="button" className={styles.ctaLink} onClick={onRequestDemo}>اطلب عرضًا توضيحيًا <LottieIcon icon="arrow" className={styles.icon}/></button>
            ) : (
              <a href={demoHref} className={styles.ctaLink} target={demoHref.startsWith("https://") ? "_blank" : undefined} rel={demoHref.startsWith("https://") ? "noopener noreferrer" : undefined}>اطلب عرضًا توضيحيًا <LottieIcon icon="arrow" className={styles.icon}/></a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
