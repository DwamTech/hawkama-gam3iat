import styles from "./FirstCTA.module.css";
import LottieIcon from "@/components/LottieIcon/LottieIcon";

type Props = { demoHref?: string; dashboardHref?: string };

export default function FirstCTA({ demoHref, dashboardHref }: Props) {
  return (
    <section className={styles.strip} dir="rtl" lang="ar" aria-label="استكشف نظام حوكمة">
      <svg className={styles.trace} viewBox="0 0 1100 120" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        <path d="M-20 107h390l82-82h160l48 48h466 M-20 115h396l82-82h150l48 48h470" stroke="currentColor"/>
        <path className={styles.pulse} pathLength="200" d="M-20 107h390l82-82h160l48 48h466" strokeWidth="3"/>
        <circle cx="612" cy="25" r="4" fill="#f6dfb1"/>
      </svg>
      <div className={styles.intro}>
        <LottieIcon icon="intro" className={styles.mark} />
        <div><h2 className={styles.title}>كيف تبدو إدارة جمعيتك من الداخل؟</h2>
          <p className={styles.copy}>استكشف لوحة التحكم، أو اطلب عرضًا يناسب احتياجات جمعيتك.</p></div>
      </div>
      <div className={styles.actions}>
        {demoHref ? (
          <a className={`${styles.action} ${styles.primary}`} href={demoHref} target={demoHref.startsWith("https://") ? "_blank" : undefined} rel={demoHref.startsWith("https://") ? "noopener noreferrer" : undefined}>
            <span className={styles.actionLabel}>اطلب عرضًا توضيحيًا</span>
            <LottieIcon icon="demo" className={styles.primaryIcon} />
          </a>
        ) : (
          <span className={`${styles.action} ${styles.primary} ${styles.actionStatic}`}>
            <span className={styles.actionLabel}>اطلب عرضًا توضيحيًا</span>
            <LottieIcon icon="demo" className={styles.primaryIcon} />
          </span>
        )}
        {dashboardHref ? (
          <a className={`${styles.action} ${styles.secondary}`} href={dashboardHref}>
            <LottieIcon icon="dashboard" className={styles.dashboardIcon} />
            <span className={styles.actionLabel}>فتح لوحة التحكم</span>
          </a>
        ) : (
          <span className={`${styles.action} ${styles.secondary} ${styles.actionStatic}`}>
            <LottieIcon icon="dashboard" className={styles.dashboardIcon} />
            <span className={styles.actionLabel}>فتح لوحة التحكم</span>
          </span>
        )}
      </div>
    </section>
  );
}
