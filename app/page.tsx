import Link from "next/link";
import GoalHero from "@/components/GoalHero";
import FeatureTabs from "@/components/FeatureTabs";
import { CalcTiles } from "@/components/CalcHub";
import HomeNewsWidget from "@/components/HomeNewsWidget";
import { serviceChips, serviceSummary } from "@/lib/serviceSummary";
import { FEATURES, SERVICES, SITE, TESTIMONIALS, TOOLS } from "@/content/site";
import { ArrowRight, Award, CheckCircle2, Star, ShieldCheck, TrendingUp } from "lucide-react";

// [horizon, risk] – same figures shown on each service page
const SERVICE_TAGS: Record<string, [string, string]> = {
  "mutual-funds": ["CORE DISTRIBUTION", "green"],
  "goal-based-mutual-fund-investing": ["LIFE MILESTONES", "blue"],
  pms: ["HNI SOLUTIONS", "purple"],
  retirement: ["LONG-TERM FOCUS", "amber"],
  "child-marriage": ["FUTURE SECURITY", "rose"],
  education: ["HIGHER STUDIES", "blue"],
  bonds: ["FIXED INCOME", "green"],
};

export default function Home() {
  const steps = [FEATURES[3], FEATURES[1], FEATURES[2]];

  return (
    <>
      <GoalHero />

      <div className="rf-ribbon">
        <div className="wrap rf-ribbon-in">
          <span><ShieldCheck size={17} /> AMFI Registered Mutual Fund Distributor <b>ARN-173086</b></span>
          <span><Award size={17} /> APMI Registered PMS Distributor <b>APRN-04142</b></span>
          <span><CheckCircle2 size={17} /> Founded in <b>2007</b> · Khambhat, Gujarat</span>
        </div>
      </div>

      {/* Services */}
      <section className="rf-section" id="services">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">SERVICES</span>
            <h2>What We Provide</h2>
            <i className="rf-bar" />
          </div>
          <div className="rf-grid-3">
            {SERVICES.slice(0, 6).map((svc) => {
              const [tag, tint] = SERVICE_TAGS[svc.slug] ?? ["INVESTMENT", "green"];
              return (
                <article className="rf-card rf-card-static" key={svc.slug}>
                  <div className="rf-card-top">
                    <span className={`rf-icon ${tint}`}><img src={svc.icon} alt="" /></span>
                    <span className={`rf-tag ${tint}`}>{tag}</span>
                  </div>
                  <h3>{svc.label}</h3>
                  <p className="rf-clamp">{serviceSummary(svc.slug)}</p>
                  <div className="rf-chips">
                    {serviceChips(svc.slug).map((c) => (<span key={c}>{c}</span>))}
                  </div>
                  <Link href={`/${svc.slug}`} className="rf-more">Explore {svc.label.length > 22 ? "Service" : svc.label} <ArrowRight size={16} /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculators: 10 simple tiles (two rows of five) */}
      <section className="rf-section rf-alt" id="calculators">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">INVESTMENT</span>
            <h2>Investment Calculators</h2>
            <i className="rf-bar" />
          </div>
          <CalcTiles limit={10} />
          <div className="rf-center"><Link href="/calculator" className="rf-btn rf-btn-dark2">Explore All Calculators <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      {/* Process */}
      <section className="rf-section rf-alt">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">FRICTIONLESS PROCESS</span>
            <h2>Begin in 3 Simple Digital Steps</h2>
            <i className="rf-bar" />
          </div>
          <div className="rf-grid-3">
            {steps.map((f, n) => (
              <div className="rf-step" key={f.title}>
                <span className="rf-step-no">0{n + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="rf-center"><Link href="/client-onboarding-policy" className="rf-link">Read complete Client Onboarding &amp; KYC Policy →</Link></div>
        </div>
      </section>

      {/* Features */}
      <section className="rf-section rf-dark rf-features">
        <div className="wrap">
          <div className="rf-head light">
            <span className="rf-eyebrow">FEATURES</span>
            <h2>Top Features We Provide</h2>
            <i className="rf-bar" />
          </div>
          <FeatureTabs />
        </div>
      </section>

      {/* Tools */}
      <section className="rf-section" id="tools">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">TOOLS</span>
            <h2>Provide Awesome Service With Our Tools</h2>
            <i className="rf-bar" />
          </div>
          <div className="rf-grid-5">
            {TOOLS.map((t, n) => (
              <article className="rf-card rf-card-sm rf-card-tool" key={t.title}>
                <div className="rf-card-top">
                  <span className={`rf-icon ${["green", "amber", "rose", "purple", "blue"][n % 5]}`}><img src={t.icon} alt="" /></span>
                  <span className={`rf-tag ${["green", "amber", "rose", "purple", "blue"][n % 5]}`}>ONLINE TOOL</span>
                </div>
                <h3>{t.title}</h3>
                <p className="rf-clamp">{t.text}</p>
                <Link href={t.href} className="rf-more rf-more-line">Read More <ArrowRight size={16} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="rf-section rf-alt">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">TESTIMONIALS</span>
            <h2>What Our Client Says</h2>
            <i className="rf-bar" />
          </div>
          <div className="rf-grid-3">
            {TESTIMONIALS.map((t) => (
              <figure className="rf-quote" key={t.name}>
                <div className="rf-stars">{[...Array(5)].map((_, i) => (<Star key={i} size={16} fill="#f59e0b" stroke="#f59e0b" />))}</div>
                <blockquote>“{t.text}”</blockquote>
                <figcaption><span className="rf-avatar sm">{t.name.charAt(0)}</span><div><b>{t.name}</b><small>{t.role}</small></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <HomeNewsWidget />

      {/* CTA band */}
      <section className="rf-cta">
        <div className="wrap rf-cta-in">
          <span className="rf-pill light">AMFI ARN-173086 • ESTD. 2007 • 100% DIGITAL</span>
          <h2>Ready to Begin or Streamline Your Mutual Fund Portfolio?</h2>
          <p>Connect directly with the mutual fund distribution desk at Shah Financial Services. 100% paperless process of investment.</p>
          <div className="rf-hero-cta" style={{ justifyContent: "center" }}>
            <Link href="/contact" className="rf-btn rf-btn-red">Get in Touch with Our Team <ArrowRight size={16} /></Link>
            <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="rf-btn rf-btn-glass"><TrendingUp size={16} /> Call: {SITE.phones[0]}</a>
          </div>
          <small>Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully.</small>
        </div>
      </section>
    </>
  );
}
