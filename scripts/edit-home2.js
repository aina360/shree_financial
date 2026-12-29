const fs = require("fs");
const CR = String.fromCharCode(13), LF = String.fromCharCode(10);
let s = fs.readFileSync("app/page.tsx", "utf8").split(CR + LF).join(LF);
const cut = (from, to) => {
  const a = s.indexOf(from), b = s.indexOf(to);
  if (a < 0 || b < 0 || b < a) throw new Error("marker " + from);
  s = s.slice(0, a) + s.slice(b);
};

// Services: simple static tiles (icon + title), 6 only
const sa = s.indexOf('          <div className="rf-grid-3">\n            {SERVICES.slice(0, 6)');
const sb = s.indexOf("      {/* Why */}");
if (sa < 0 || sb < 0) throw new Error("services block");
s = s.slice(0, sa) + `          <div className="rf-svc-grid">
            {SERVICES.slice(0, 6).map((svc) => (
              <Link href={\`/\${svc.slug}\`} className="rf-svc-tile" key={svc.slug}>
                <span className="rf-svc-icon"><img src={svc.icon} alt="" /></span>
                <h3>{svc.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

` + s.slice(sb);

// Calculators: same 14 minimal tiles as the calculator page
const ca = s.indexOf('          <div className="rf-grid-3">\n            {calcs.map');
const cb = s.indexOf("      {/* Process */}");
if (ca < 0 || cb < 0) throw new Error("calc block");
s = s.slice(0, ca) + `          <CalcTiles />
        </div>
      </section>

` + s.slice(cb);

// Contact form section removed (contact lives on /contact); keep CTA band
cut("      {/* Contact */}", "      {/* CTA band */}");

// imports / unused
s = s.replace('import LeadForm from "@/components/LeadForm";\n', "");
s = s.replace('import ContactInfo from "@/components/ContactInfo";\n', 'import { CalcTiles } from "@/components/CalcHub";\n');
s = s.replace('import { INVESTMENT_CALCULATOR_CARDS } from "@/content/calcCards";\n', "");
s = s.replace(/\n\s*const info = Object\.fromEntries[^\n]*\n/, "\n");
s = s.replace(/\n\s*const calcs = HOME_CALCS[^\n]*\n/, "\n");
s = s.replace(/const SERVICE_TAGS[\s\S]*?\n};\n\n/, "");
s = s.replace(/const HOME_CALCS[^\n]*\nconst CALC_TAGS[^\n]*\nconst CALC_TINTS[^\n]*\n\n/, "");
s = s.replace("FEATURES, INVEST_CALCS, SERVICES", "FEATURES, SERVICES");
fs.writeFileSync("app/page.tsx", s);
console.log("ok");
