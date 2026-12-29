const fs = require("fs");
const CR = String.fromCharCode(13), LF = String.fromCharCode(10);
let s = fs.readFileSync("components/CalcHub.tsx", "utf8").split(CR + LF).join(LF);

const a = s.indexOf("        {/* All investment calculators as rich cards */}");
const b = s.indexOf("        {/* Regulatory Disclaimer matching Image 3 footer text */}");
if (a < 0 || b < 0) throw new Error("hub markers");
s = s.slice(0, a) + "        <CalcTiles />\n\n" + s.slice(b);

const marker = "/**\n * Main Calculator Hub Page (/calculator)";
const m = s.indexOf(marker);
if (m < 0) throw new Error("hub doc marker");
const tiles = `/** Minimal line-art tiles for all 14 investment calculators (used on /calculator and the home page). */
export function CalcTiles() {
  return (
    <div className="calc-minimal-14-grid">
      {INVESTMENT_CALCULATOR_CARDS.map((item) => (
        <Link key={item.slug} href={\`/calculator/\${item.slug}\`} className="calc-minimal-card">
          <div className="calc-minimal-icon-box">{renderLineArtIcon(item.slug)}</div>
          <h3 className="calc-minimal-title">{item.title}</h3>
        </Link>
      ))}
    </div>
  );
}

`;
s = s.slice(0, m) + tiles + s.slice(m);
fs.writeFileSync("components/CalcHub.tsx", s);
console.log("ok");
