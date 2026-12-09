import LottieIcon, { type LottieIconName } from "@/components/LottieIcon/LottieIcon";
import styles from "./WhyChooseUs.module.css";

type WhyItem = { title: string; description: string; icon: LottieIconName };

const defaults: WhyItem[] = [
  { title: "حلول تنطلق من احتياجات جمعيتك", description: "تجربة رقمية تراعي طبيعة العمل المؤسسي.", icon: "target" },
  { title: "مرونة في إدارة حضورك الرقمي", description: "مساحة لتنظيم المحتوى وتجربة الجمهور.", icon: "layers" },
  { title: "حوكمة أكثر وضوحًا", description: "تنظيم المعلومات بما يدعم الشفافية والإفصاح.", icon: "governance" },
  { title: "استمرارية وتطور", description: "رؤية رقمية تواكب احتياجات المؤسسة المتغيرة.", icon: "growth" },
];

export default function WhyChooseUs({ items = defaults }: { items?: readonly WhyItem[] }) {
  return (
    <section dir="rtl" id="why-choose-us" aria-labelledby="why-title" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.story}>
          <span className={styles.eyebrow}>03 / WHY CHOOSE US</span>
          <h2 id="why-title">الثقة ليست وعدًا.<br/><em>بل منظومة.</em></h2>
          <p>نحو حضور رقمي مؤسسي أكثر وضوحًا وتنظيمًا.</p>
          <div className={styles.core} aria-hidden="true">
            <svg viewBox="0 0 420 200" fill="none">
              <g stroke="#438f76" opacity=".55">
                <path d="M0 40H90L150 100H270L330 40H420M0 160H90L150 100M270 100L330 160H420"/>
                <path d="M60 0V55L105 100H315L360 55V0M60 200V145L105 100M315 100L360 145V200"/>
                <circle cx="210" cy="100" r="76" strokeDasharray="3 8"/>
                <circle cx="210" cy="100" r="60"/>
              </g>
              <g className={styles.pulse} stroke="#d4a34e" strokeWidth="2">
                <path d="M0 40H90L150 100H270L330 160H420"/>
              </g>
              <g fill="#d4a34e"><circle cx="90" cy="40" r="4"/><circle cx="330" cy="160" r="4"/><circle cx="60" cy="145" r="3"/><circle cx="360" cy="55" r="3"/></g>
            </svg>
            <LottieIcon icon="shieldLight" className={styles.coreIcon}/>
          </div>
        </div>
        <div className={styles.list}>
          {items.map((item, index) => (
            <article className={styles.item} key={item.title}>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <LottieIcon icon={item.icon} className={styles.itemIcon}/>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
