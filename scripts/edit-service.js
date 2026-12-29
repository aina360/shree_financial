const fs = require("fs");
let s = fs.readFileSync("components/DedicatedServiceView.tsx", "utf8").split(String.fromCharCode(13, 10)).join(String.fromCharCode(10));
const a = s.indexOf("{/* Card 1: OUR SERVICES Vertical List */}");
const b = s.indexOf('{/* Card 2: "Start your goal today"');
if (a < 0 || b < 0) throw new Error("sidebar markers");
const toc = `{/* Card 1: contents of THIS service only */}
              <div className="image4-services-nav-card">
                <span className="image4-nav-eyebrow">ON THIS PAGE</span>
                <nav className="image4-nav-list" aria-label="On this page">
                  {contentSections.map((sec, idx) => (
                    <a key={idx} href={"#sec-" + idx} className="image4-nav-item">
                      <div className="image4-item-icon-box"><span className="toc-num">{"0" + (idx + 1)}</span></div>
                      <span className="image4-item-label">{sec.h}</span>
                    </a>
                  ))}
                </nav>
              </div>

              `;
s = s.slice(0, a) + toc + s.slice(b);
s = s.replace('<div key={idx} className="svc-simple-card">', '<div key={idx} id={"sec-" + idx} className="svc-simple-card">');
// drop "other services" block
const c = s.indexOf("{/* 4. Explore Other Services Grid (Simple Cards) */}");
const d = s.lastIndexOf("    </div>\n  );\n}");
if (c < 0 || d < 0) throw new Error("other markers");
s = s.slice(0, c) + s.slice(d);
s = s.replace("  const otherServices = SERVICES.filter((s) => s.slug !== slug);\n", "");
fs.writeFileSync("components/DedicatedServiceView.tsx", s);
