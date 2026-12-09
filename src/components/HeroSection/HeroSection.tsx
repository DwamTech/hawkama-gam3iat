"use client";
/* eslint-disable @next/next/no-img-element -- The supplied scene animates native image elements directly. */
// حوكمة — Hero Section (كود بالكامل، بدون فيديو)
// كل الحركة CSS + requestAnimationFrame. الأصول الوحيدة: صورتين للمبنى + صورة اليد + شرائح اللوجو.
// ضع مجلد assets في public/hero/ ثم استورد المكوّن.
import { useEffect } from "react";
import { requestDemoWhatsAppHref } from "@/lib/whatsapp";
import runScene from "./heroScene";
import "./HeroSection.css";

export default function HawkamaHero() {
  useEffect(() => {
    const stop = runScene();
    return () => { if (typeof stop === "function") stop(); };
  }, []);

  return (
    <section aria-label="حوكمة — حلول التحول الرقمي" dir="rtl" lang="ar" className="hawkama-hero">
<div id="stage">
  <div id="band">
    <div id="media">
<div id="plateCamera">
  <img className="plate" id="plateA" src="/hero/hero-plate-a.jpeg" alt="" />
  <img className="plate" id="plateB" src="/hero/hero-plate-b.jpeg" alt="" />
</div>
  <div id="gradeTint"></div>
  <div id="gradeWarm"></div>
  <div id="fxGlow"></div>
  <div id="flash"></div>
  <div id="vignette"></div>
  <div id="veilRight"></div>
  <div id="veilTop"></div>
  <div id="veilBottom"></div>
  <div id="grain"></div>


  
<div id="scene">
    <svg id="fx" viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="gHalo"><stop offset="0" stopColor="#C9A24A" stopOpacity=".55"/><stop offset=".55" stopColor="#C9A24A" stopOpacity=".14"/><stop offset="1" stopColor="#C9A24A" stopOpacity="0"/></radialGradient>
        <linearGradient id="gSweep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9BF3CD" stopOpacity="0"/><stop offset=".5" stopColor="#CFFBE6" stopOpacity=".75"/><stop offset="1" stopColor="#9BF3CD" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2D79B" stopOpacity="0"/><stop offset=".75" stopColor="#F2D79B" stopOpacity=".35"/><stop offset="1" stopColor="#FFF3D2" stopOpacity=".9"/>
        </linearGradient>
        <filter id="fGlow" x="-70%" y="-70%" width="240%" height="240%">
          <feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <g id="haloG" opacity="0"><ellipse id="halo" cx="470" cy="560" rx="330" ry="300" fill="url(#gHalo)"/></g>
      <g id="pulse"></g>
      <g id="hud" opacity="0" fill="none" stroke="#7FF0C6" strokeWidth="1.6"></g>
      <g id="sweepG" opacity="0"><rect id="sweepRect" x="0" y="0" width="1920" height="120" fill="url(#gSweep)"/></g>
      <g id="particles" opacity="0"></g>
      <g id="connectors" fill="none" stroke="#C9A24A" strokeWidth="1.8" opacity=".7"></g>
      <g id="trigger" opacity="0"></g>
    </svg>

    <div className="card" id="siteCard">
      <div className="browserBar"><b></b><b></b><b></b><span className="url">hawkama.sa</span></div>
      <div className="siteWrap">
        <div className="siteL">
          <div className="eb">نظام إدارة الجمعيات</div>
          <div className="hh">منظومة رقمية موثوقة</div>
          <div className="p">حوكمة وإفصاح وتقارير في مكان واحد.</div>
          <div className="row"><span className="a">اطلب عرضًا</span><span className="b">استكشف</span></div>
        </div>
        <div className="siteR"><span className="badge">ح</span></div>
      </div>
    </div>

    <div className="card" id="dashCard">
      <div className="dashHead"><span className="t">لوحة التحكم</span><span className="d"></span></div>
      <div className="kpis">
        <div className="kpi"><div className="n">12</div><div className="l">اجتماع</div></div>
        <div className="kpi"><div className="n">98%</div><div className="l">التزام</div></div>
        <div className="kpi"><div className="n">24</div><div className="l">تقرير</div></div>
      </div>
      <div className="chartRow">
        <div className="bars"><i style={{height: '34%'}}></i><i style={{height: '56%'}}></i><i style={{height: '44%'}}></i><i style={{height: '78%'}}></i><i style={{height: '62%'}}></i><i style={{height: '92%'}}></i></div>
        <div className="donut">
          <svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="16" fill="none" stroke="rgba(233,227,211,.9)" strokeWidth="5"/>
          <circle id="donutArc" cx="21" cy="21" r="16" fill="none" stroke="#0B4A33" strokeWidth="5"
            strokeLinecap="round" strokeDasharray="100.5" strokeDashoffset="100.5" transform="rotate(-90 21 21)"/></svg>
          <span className="val">86%</span>
        </div>
      </div>
      <div className="rows"><i></i><i></i><i></i></div>
    </div>

    <img id="hand" src="/hero/robot-hand-keyed.png" alt="" />
    <div id="contactGlow"></div>
    <div id="chips"></div>
    <div id="caption"></div>
  </div>

    </div>
  </div>
<div id="logoWrap">
    <img className="part" id="lp-mark" src="/hero/logo_mark.png" alt="" />
    <img className="part" id="lp-divider" src="/hero/logo_divider.png" alt="" />
    <img className="part" id="lp-wordmark" src="/hero/logo_wordmark.png" alt="" />
    <img className="part" id="lp-ribbon" src="/hero/logo_ribbon.png" alt="" />
    <img className="full" id="logoFull" src="/hero/logo_full.png" alt="حوكمة" />
  </div>

  <section id="copy">
    <svg className="copyTech" viewBox="0 0 900 660" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="techTrace" d="M20 70h120l35 35h160 M885 38H755l-42 42H600 M890 345H750l-50 50H535 M25 510h195l45-45h155" />
      <path className="techTrace techTraceGold" d="M900 260h-95l-30 30h-130 M835 0v90l-35 35h-95" />
      <path className="techTrace techTraceLower" d="M35 595h205l38-38h170 M895 625H730l-42-42H525" />
      <g className="techNodes">
        <circle className="techNode techNodeOne" cx="140" cy="70" r="4" />
        <circle className="techNode techNodeTwo" cx="755" cy="38" r="4" />
        <circle className="techNode techNodeFive" cx="750" cy="345" r="4" />
        <circle className="techNode techNodeSix" cx="265" cy="465" r="4" />
        <circle className="techNode techNodeEight" cx="775" cy="290" r="4" />
        <circle className="techNode techNodeTen" cx="800" cy="125" r="4" />
        <circle className="techNode techNodeEleven" cx="278" cy="557" r="4" />
        <circle className="techNode techNodeTwelve" cx="688" cy="583" r="4" />
      </g>
    </svg>
    <span id="eyebrow"><i></i>حلول التحول الرقمي والحوكمة للجمعيات</span>
    <h1 id="h1">حوّل جمعيتك إلى منظومة<br />رقمية موثوقة</h1>
    {/* <div id="rule"></div> */}
    <p id="desc">ساعد جمعيتك على مواكبة متطلبات التحول الرقمي، وتعزيز الحوكمة والشفافية، وبناء الثقة بصورة مؤسسية حديثة.</p>
    <div id="ctas">
      <a className="cta" id="ctaP" href={requestDemoWhatsAppHref} target="_blank" rel="noopener noreferrer">
        <span className="ctaIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span>اطلب عرضًا توضيحيًا</span>
      </a>
      <span className="cta" id="ctaS">
        <span className="ctaIcon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" stroke="currentColor" strokeWidth="1.8" /><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
        </span>
        <span>استكشف النظام</span>
      </span>
    </div>
    {/* <span id="dashLink">
      <svg viewBox="0 0 24 24" fill="none" stroke="#8A6B2A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 5h5v5"/><path d="M19 5l-8 8"/><rect x="4" y="9" width="9" height="11" rx="2"/></svg>
      افتح لوحة التحكم
    </span> */}
  </section>

  
</div>
    </section>
  );
}
