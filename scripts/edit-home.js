const fs = require("fs");
let s = fs.readFileSync("app/page.tsx", "utf8");
const cut = (from, to) => {
  const a = s.indexOf(from), b = s.indexOf(to);
  if (a < 0 || b < 0 || b < a) throw new Error("marker " + from);
  s = s.slice(0, a) + s.slice(b);
};
// remove About + SIP sections
cut("      {/* About */}", "      {/* Features */}");
cut("      {/* SIP */}", "      {/* Tools */}");
// imports
s = s.replace('import SipCalculator from "@/components/SipCalculator";\n', "");
s = s.replace('import { FEATURES, INVEST_CALCS, PARTNERS, SERVICES, SITE, TESTIMONIALS, TOOLS, WHY } from "@/content/site";',
  'import { INVESTMENT_CALCULATOR_CARDS } from "@/content/calcCards";\nimport { FEATURES, INVEST_CALCS, SERVICES, SITE, TESTIMONIALS, TOOLS, WHY } from "@/content/site";');
// services: 6 only, static, no CTA card, no intro paragraph
s = s.replace("{SERVICES.map((s) => {", "{SERVICES.slice(0, 6).map((s) => {");
s = s.replace('<article className="rf-card" key={s.slug}>', '<article className="rf-card rf-card-static" key={s.slug}>');
cut('            <article className="rf-card rf-card-cta">', "          </div>\n        </div>\n      </section>\n\n      {/* Why */}");
s = s.replace(/\s*<p>Mutual funds, PMS, goal-based planning[^<]*<\/p>/, "");
s = s.replace(/\s*<p>Use a variety of investment calculators[^<]*<\/p>/, "");
s = s.replace(/\s*<p>We offer a 100% paperless process of investment\.<\/p>/, "");
// calculators: richer, taller cards
s = s.replace(/<article className="rf-card rf-card-sm" key=\{c\.slug\}>[\s\S]*?<\/article>/, `<article className="rf-card rf-card-calc" key={c.slug}>
                <div className="rf-card-top">
                  <span className={\`rf-icon \${CALC_TINTS[n]}\`}><img src={c.icon} alt="" /></span>
                  <span className={\`rf-tag \${CALC_TINTS[n]}\`}>{CALC_TAGS[n]}</span>
                </div>
                <h3>{c.title}</h3>
                {info[c.slug] && (
                  <>
                    <p className="rf-clamp">{info[c.slug].desc}</p>
                    <div className="rf-statbox">
                      <div><small>{info[c.slug].stat1Label}</small><b>{info[c.slug].stat1Val}</b></div>
                      <div><small>{info[c.slug].stat2Label}</small><b>{info[c.slug].stat2Val}</b></div>
                    </div>
                  </>
                )}
                <Link href={\`/calculator/\${c.slug}\`} className="rf-more rf-more-line">Calculate Now <ArrowRight size={16} /></Link>
              </article>`);
s = s.replace("  const steps = [", "  const info = Object.fromEntries(INVESTMENT_CALCULATOR_CARDS.map((c) => [c.slug, c]));\n  const steps = [");
// tools: five per row
s = s.replace(/(\{\/\* Tools \*\/\}[\s\S]*?)<div className="rf-grid-3">/, '$1<div className="rf-grid-5">');
s = s.replace('<article className="rf-card rf-card-sm" key={t.title}>', '<article className="rf-card rf-card-sm rf-card-tool" key={t.title}>');
fs.writeFileSync("app/page.tsx", s);
