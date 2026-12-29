const fs = require("fs");
const CR = String.fromCharCode(13), LF = String.fromCharCode(10);
let s = fs.readFileSync("app/page.tsx", "utf8").split(CR + LF).join(LF);

// 1. services: rich static cards like the reference
const a = s.indexOf('          <div className="rf-svc-grid">');
const b = s.indexOf("      {/* Why */}");
if (a < 0 || b < 0) throw new Error("services block");
s = s.slice(0, a) + `          <div className="rf-grid-3">
            {SERVICES.slice(0, 6).map((svc) => {
              const [tag, tint] = SERVICE_TAGS[svc.slug] ?? ["INVESTMENT", "green"];
              const [horizon, risk] = SERVICE_FACTS[svc.slug] ?? ["Long Term", "Profile Aligned"];
              return (
                <article className="rf-card rf-card-static" key={svc.slug}>
                  <div className="rf-card-top">
                    <span className={\`rf-icon \${tint}\`}><img src={svc.icon} alt="" /></span>
                    <span className={\`rf-tag \${tint}\`}>{tag}</span>
                  </div>
                  <h3>{svc.label}</h3>
                  <p className="rf-clamp">{serviceSummary(svc.slug)}</p>
                  <div className="rf-statbox">
                    <div><small>HORIZON</small><b>{horizon}</b></div>
                    <div><small>RISK RATING</small><b>{risk}</b></div>
                  </div>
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

` + s.slice(b);

// 2. remove Why section
const w1 = s.indexOf("      {/* Why */}");
const w2 = s.indexOf("      {/* Calculators */}");
if (w1 < 0 || w2 < 0) throw new Error("why block");
s = s.slice(0, w1) + s.slice(w2);
s = s.replace("FEATURES, SERVICES, SITE, TESTIMONIALS, TOOLS, WHY }", "FEATURES, SERVICES, SITE, TESTIMONIALS, TOOLS }");

// 3. constants
s = s.replace("export default function Home() {", `const SERVICE_TAGS: Record<string, [string, string]> = {
  "mutual-funds": ["CORE DISTRIBUTION", "green"],
  "goal-based-mutual-fund-investing": ["LIFE MILESTONES", "blue"],
  pms: ["HNI SOLUTIONS", "purple"],
  retirement: ["LONG-TERM FOCUS", "amber"],
  "child-marriage": ["FUTURE SECURITY", "rose"],
  education: ["HIGHER STUDIES", "blue"],
  bonds: ["FIXED INCOME", "green"],
};

// [horizon, risk] – same figures shown on each service page
const SERVICE_FACTS: Record<string, [string, string]> = {
  "mutual-funds": ["3 to 10+ Years", "Scheme Dependent"],
  "goal-based-mutual-fund-investing": ["1 to 20+ Years", "Balanced Allocation"],
  pms: ["3 to 7+ Years", "High Alpha Potential"],
  retirement: ["10 to 30 Years", "Gradual De-risking"],
  "child-marriage": ["7 to 18 Years", "Moderate to Growth"],
  education: ["5 to 15 Years", "Growth + Preservation"],
  bonds: ["1 to 10 Years", "Low to Sovereign"],
};

export default function Home() {`);
fs.writeFileSync("app/page.tsx", s);
console.log("ok");
