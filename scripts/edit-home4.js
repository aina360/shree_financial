const fs = require("fs");
const CR = String.fromCharCode(13), LF = String.fromCharCode(10);
let s = fs.readFileSync("app/page.tsx", "utf8").split(CR + LF).join(LF);

// 1. services: simple tiles (same look as the calculator tiles) with the current service info
const a = s.indexOf('          <div className="rf-grid-3">\n            {SERVICES.slice(0, 6)');
const b = s.indexOf("      {/* Calculators */}");
if (a < 0 || b < 0) throw new Error("services block");
s = s.slice(0, a) + `          <div className="rf-svc-grid">
            {SERVICES.slice(0, 6).map((svc) => (
              <Link href={\`/\${svc.slug}\`} className="calc-minimal-card rf-svc-simple" key={svc.slug}>
                <div className="calc-minimal-icon-box"><img src={svc.icon} alt="" /></div>
                <h3 className="calc-minimal-title">{svc.label}</h3>
                <p className="rf-svc-blurb">{serviceSummary(svc.slug)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

` + s.slice(b);

// 2. remove calculators section from the landing page
const c1 = s.indexOf("      {/* Calculators */}");
const c2 = s.indexOf("      {/* Process */}");
if (c1 < 0 || c2 < 0) throw new Error("calc block");
s = s.slice(0, c1) + s.slice(c2);
s = s.replace('import { CalcTiles } from "@/components/CalcHub";\n', "");

// unused leftovers
s = s.replace(/const SERVICE_FACTS[\s\S]*?\n};\n\n/, "");
s = s.replace(/const SERVICE_TAGS[\s\S]*?\n};\n\n/, "");
s = s.replace('import { serviceChips, serviceSummary }', 'import { serviceSummary }');
fs.writeFileSync("app/page.tsx", s);
console.log("ok");
