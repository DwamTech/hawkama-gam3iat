import Image from "next/image";
import styles from "./Footer.module.css";

export type FooterLink = { label: string; href?: string };

const defaultContacts: FooterLink[] = [
  { label: "اتصل بنا" },
  { label: "البريد الإلكتروني" },
  { label: "واتساب" },
];

const defaultLegal: FooterLink[] = [
  { label: "سياسة الخصوصية" },
  { label: "الشروط والأحكام" },
];

function footerItem(item: FooterLink) {
  return item.href
    ? <a key={item.label} href={item.href} target={item.href.startsWith("https://") ? "_blank" : undefined} rel={item.href.startsWith("https://") ? "noopener noreferrer" : undefined}>{item.label}</a>
    : <span key={item.label}>{item.label}</span>;
}

type Props = {
  logoSrc?: string;
  links: readonly FooterLink[];
  contacts?: readonly FooterLink[];
  legal?: readonly FooterLink[];
  socials?: readonly FooterLink[];
};

export default function Footer({
  logoSrc = "/footer/logo-transparent.png",
  links,
  contacts = defaultContacts,
  legal = defaultLegal,
  socials = [],
}: Props) {
  return (
    <footer dir="rtl" lang="ar" className={styles.footer}>
      <svg className={styles.circuit} viewBox="0 0 1200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <path d="M0 20H240L290 70H520L570 20H800L850 70H1200"/>
          <path d="M0 40H180L230 90H650L700 40H1200"/>
          <path d="M0 0H320L360 40H950L990 0H1200"/>
        </g>
        <path className={styles.pulse} d="M0 20H240L290 70H520L570 20H800L850 70H1200" fill="none" stroke="#d4a34e" strokeWidth="2" pathLength="100"/>
      </svg>

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Image className={styles.logo} src={logoSrc} alt="حوكمة — نظام برمجي لإدارة الجمعيات والأوقاف" width={260} height={94} unoptimized/>
            <h2>مستقبل رقمي. <span>ثقة مؤسسية.</span></h2>
            <p>حلول رقمية للجمعيات والأوقاف، نحو إدارة أكثر تنظيمًا وشفافية.</p>
          </div>
          <nav className={styles.linkColumn} aria-label="روابط المنتج">
            <h3>استكشف حوكمة</h3>
            {links.map(footerItem)}
          </nav>
          <div className={styles.linkColumn}>
            <h3>لنبقَ على تواصل</h3>
            {contacts.map(footerItem)}
            {socials.length > 0 && <div className={styles.socials}>{socials.map(footerItem)}</div>}
          </div>
        </div>

        <div className={styles.bottom}>
          <nav className={styles.legal} aria-label="الروابط القانونية">{legal.map(footerItem)}</nav>
          <div className={styles.credit}>
            <span>تصميم وتطوير شركة</span>
            <a href="https://dwam-tech.com/" target="_blank" rel="noopener noreferrer" aria-label="زيارة موقع شركة دوام">
              <Image src="/footer/dwam-transparent.png" alt="دوام" width={56} height={56} unoptimized/>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
