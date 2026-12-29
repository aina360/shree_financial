const fs = require("fs");
const CR = String.fromCharCode(13), LF = String.fromCharCode(10);
let s = fs.readFileSync("app/page.tsx", "utf8").split(CR + LF).join(LF);

// 1. services: back to the rich cards (tag, summary, type chips, explore link)
const a = s.indexOf('          <div className="rf-svc-grid">');
const b = s.indexOf("      {/* Process */}");
if (a < 0 || b < 0) throw new Error("services block");
s = s.slice(0, a) + `          <div className="rf-grid-3">
            {SERVICES.slice(0, 6).map((svc) => {
              const [tag, tint] = SERVICE_TAGS[svc.slug] ?? ["INVESTMENT", "green"];
              return (
                <article className="rf-card rf-card-static" key={svc.slug}>
                  <div className="rf-card-top">
                    <span className={\`rf-icon \${tint}\`}><img src={svc.icon} alt="" /></span>
                    <span className={\`rf-tag \${tint}\`}>{tag}</span>
                  </div>
                  <h3>{svc.label}</h3>
                  <p className="rf-clamp">{serviceSummary(svc.slug)}</p>
                  <div className="rf-chips">
                    {serviceChips(svc.slug).map((c) => (<span key={c}>{c}</span>))}
                  </div>
                  <Link href={\`/\${svc.slug}\`} className="rf-more">Explore {svc.label.length > 22 ? "Service" : svc.label} <ArrowRight size={16} /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculators: 6 simple tiles */}
      <section className="rf-section rf-alt" id="calculators">
        <div className="wrap">
          <div className="rf-head">
            <span className="rf-eyebrow">INVESTMENT</span>
            <h2>Investment Calculators</h2>
            <i className="rf-bar" />
          </div>
          <CalcTiles limit={6} />
          <div className="rf-center"><Link href="/calculator" className="rf-btn rf-btn-dark2">Explore All Calculators <ArrowRight size={16} /></Link></div>
        </div>
      </section>

` + s.slice(b);

s = s.replace('import { serviceSummary }', 'import { serviceChips, serviceSummary }');
s = s.replace('import FeatureTabs from "@/components/FeatureTabs";', 'import FeatureTabs from "@/components/FeatureTabs";\nimport { CalcTiles } from "@/components/CalcHub";');
s = s.replace("export default function Home() {", `const SERVICE_TAGS: Record<string, [string, string]> = {
  "mutual-funds": ["CORE DISTRIBUTION", "green"],
  "goal-based-mutual-fund-investing": ["LIFE MILESTONES", "blue"],
  pms: ["HNI SOLUTIONS", "purple"],
  retirement: ["LONG-TERM FOCUS", "amber"],
  "child-marriage": ["FUTURE SECURITY", "rose"],
  education: ["HIGHER STUDIES", "blue"],
  bonds: ["FIXED INCOME", "green"],
};

export default function Home() {`);

// 2. features section: dark band, no phone
s = s.replace('      <section className="rf-section rf-alt">\n        <div className="wrap">\n          <div className="rf-head">\n            <span className="rf-eyebrow">FEATURES</span>\n            <h2>Top Features We Provide</h2>',
  '      <section className="rf-section rf-dark rf-features">\n        <div className="wrap">\n          <div className="rf-head light">\n            <span className="rf-eyebrow">FEATURES</span>\n            <h2>Top Features We Provide</h2>');
fs.writeFileSync("app/page.tsx", s);

// CalcTiles limit prop
let c = fs.readFileSync("components/CalcHub.tsx", "utf8").split(CR + LF).join(LF);
c = c.replace("export function CalcTiles() {", "export function CalcTiles({ limit }: { limit?: number } = {}) {");
c = c.replace("{INVESTMENT_CALCULATOR_CARDS.map((item) => (\n        <Link key={item.slug} href={`/calculator/${item.slug}`} className=\"calc-minimal-card\">",
  "{INVESTMENT_CALCULATOR_CARDS.slice(0, limit).map((item) => (\n        <Link key={item.slug} href={`/calculator/${item.slug}`} className=\"calc-minimal-card\">");
fs.writeFileSync("components/CalcHub.tsx", c);
console.log("ok", c.includes("slice(0, limit)"));
