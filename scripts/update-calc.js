const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'components', 'ModernCalculator.tsx');
let content = fs.readFileSync(file, 'utf8');

const targetStart = '  // Donut circumference (radius 50)';
const idxStart = content.indexOf(targetStart);

if (idxStart === -1) {
  console.error('Target not found', { idxStart });
  process.exit(1);
}

const replacement = `  // Donut circumference (radius 50)
  const donutRadius = 50;
  const circumference = 2 * Math.PI * donutRadius;
  const gainsStroke = (Math.min(100, Math.max(0, calcOutput.donutPercent)) / 100) * circumference;
  const principalStroke = circumference - gainsStroke;

  // Rule of 72 and Multipliers (Image 1 specification)
  const currentRate = values.rate ?? 12;
  const currentYears = values.years ?? 10;
  const doublingYears = (72 / Math.max(1, currentRate)).toFixed(1);
  const capitalMultiple = (calcOutput.maturityVal / Math.max(1, calcOutput.primaryVal)).toFixed(2);
  const principalPct = Math.max(5, Math.min(95, 100 - calcOutput.donutPercent));
  const gainsPct = 100 - principalPct;

  // Helper for slider quick preset pills (Image 1 specification)
  const getSliderPresets = (sliderId: string, isCurrency?: boolean) => {
    if (sliderId === 'rate' || sliderId === 'inflation') {
      return [
        { label: '10% p.a.', val: 10 },
        { label: '12% p.a.', val: 12 },
        { label: '14% p.a.', val: 14 },
        { label: '16% p.a.', val: 16 },
      ];
    }
    if (sliderId === 'years') {
      return [
        { label: '3 Years', val: 3 },
        { label: '5 Years', val: 5 },
        { label: '10 Years', val: 10 },
        { label: '15 Years', val: 15 },
      ];
    }
    if (isCurrency) {
      if (activeSlug === 'sip-calculator' || activeSlug === 'sip-performance') {
        return [
          { label: '₹2,500', val: 2500 },
          { label: '₹5,000', val: 5000 },
          { label: '₹10,000', val: 10000 },
          { label: '₹25,000', val: 25000 },
          { label: '₹50,000', val: 50000 },
        ];
      }
      return [
        { label: '₹10,000', val: 10000 },
        { label: '₹1 Lakh', val: 100000 },
        { label: '₹5 Lakhs', val: 500000 },
        { label: '₹10 Lakhs', val: 1000000 },
        { label: '₹25 Lakhs', val: 2500000 },
      ];
    }
    return [];
  };

  // Split title into 2 words for Image 1 two-tone title: "Lumpsum [Calculator]"
  const titleParts = config.title.split(' ');
  const firstTitleWord = titleParts[0];
  const secondTitleWords = titleParts.slice(1).join(' ') || 'Calculator';

  return (
    <div className="theme-calc-container image1-calc-root">
      {/* 1. Top Centered Header with Eyebrow Pill and Two-Tone Title (Image 1) */}
      <div className="image1-header-center">
        <div className="image1-eyebrow-capsule">
          <Sparkles size={13} className="text-amber-500" />
          <span>{config.badge === 'INVESTMENT' ? 'ONE-TIME CAPITAL COMPOUNDING' : \`\${config.badge} COMPOUNDING\`}</span>
        </div>

        <h1 className="image1-main-title">
          {firstTitleWord} <span className="gold-title-word">{secondTitleWords}</span>
        </h1>

        <p className="image1-sub-desc">{config.desc}</p>

        {showModeSwitcher && (
          <div className="image1-mode-switch-row">
            <Link
              href="/calculator/lumpsum-calculator"
              className={\`image1-mode-pill \${activeSlug === 'lumpsum-calculator' ? 'active' : ''}\`}
            >
              Lumpsum Investment
            </Link>
            <Link
              href="/calculator/sip-calculator"
              className={\`image1-mode-pill \${activeSlug === 'sip-calculator' ? 'active' : ''}\`}
            >
              Monthly SIP
            </Link>
          </div>
        )}
      </div>

      {/* 2. Main Top Grid: Inputs on Left, 2 Structured Cards on Right (Image 1) */}
      <div className="image1-main-grid">
        {/* Left Column: Input Sliders & Quick Preset Pills */}
        <div className="image1-inputs-card">
          <div className="image1-inputs-stack">
            {config.sliders.map((s) => {
              const currentVal = values[s.id] ?? s.defaultVal;
              const presets = getSliderPresets(s.id, s.isCurrency);

              return (
                <div className="image1-slider-row" key={s.id}>
                  <div className="image1-label-input-flex">
                    <label htmlFor={\`image1-\${s.id}\`} className="image1-input-label">
                      {s.label}
                    </label>

                    <div className="image1-value-box">
                      {s.isCurrency && <span className="currency-prefix">₹</span>}
                      <input
                        id={\`image1-\${s.id}\`}
                        type="number"
                        min={s.min}
                        max={s.max}
                        step={s.step}
                        value={currentVal}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          if (!isNaN(v)) updateVal(s.id, v);
                        }}
                        aria-label={s.label}
                        className="image1-number-input"
                      />
                      {!s.isCurrency && <span className="unit-suffix">{s.unit}</span>}
                    </div>
                  </div>

                  {/* Range Slider */}
                  <div className="image1-slider-track-wrap">
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={currentVal}
                      onChange={(e) => updateVal(s.id, Number(e.target.value))}
                      className="image1-range-slider"
                    />
                    <div className="image1-slider-guide-marks">
                      <span>{s.isCurrency ? formatCompactInr(s.min) : \`\${s.min} \${s.unit}\`}</span>
                      {s.id === 'rate' && <span className="guide-mid">12% (Equity average)</span>}
                      {s.id === 'amount' && <span className="guide-mid">₹50 Lakhs</span>}
                      <span>{s.isCurrency ? formatCompactInr(s.max) : \`\${s.max} \${s.unit}\`}</span>
                    </div>
                  </div>

                  {/* Quick Preset Pills matching Image 1 */}
                  {presets.length > 0 && (
                    <div className="image1-preset-pills-row">
                      {presets.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          className={\`image1-preset-pill \${currentVal === p.val ? 'active' : ''}\`}
                          onClick={() => updateVal(s.id, p.val)}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="image1-input-bottom-row">
            <button type="button" className="image1-reset-btn" onClick={handleReset}>
              <RotateCcw size={13} />
              <span>Reset to Defaults</span>
            </button>
            <span className="image1-hint-note">Real-time dynamic compounding preview</span>
          </div>
        </div>

        {/* Right Column: Dark Maturity Card (Top) + Rule of 72 Card (Bottom) */}
        <div className="image1-right-stack">
          {/* Card A: Dark Midnight Maturity Card (Image 1) */}
          <div className="image1-dark-maturity-card">
            <span className="dark-card-eyebrow">{calcOutput.maturityLabel}</span>
            <div className="dark-card-huge-number">{formatCompactInr(calcOutput.maturityVal)}</div>

            <div className="dark-card-stats-split">
              <div className="dark-stat-col">
                <span className="dark-stat-label">Initial Capital</span>
                <strong className="dark-stat-val">{formatCompactInr(calcOutput.primaryVal)}</strong>
              </div>
              <div className="dark-stat-col text-right">
                <span className="dark-stat-label">Est. Capital Gain</span>
                <strong className="dark-stat-val text-emerald-gains">
                  +{formatCompactInr(calcOutput.secondaryVal)}
                </strong>
              </div>
            </div>

            <div className="dark-multiple-row">
              <span className="dark-multiple-label">Capital Growth Multiple:</span>
              <strong className="dark-multiple-val">{capitalMultiple}x</strong>
            </div>

            {/* Two-Tone Progress Bar */}
            <div className="dark-progress-track">
              <div
                className="dark-progress-bar principal-bar"
                style={{ width: \`\${principalPct}%\` }}
                title={\`Principal: \${principalPct}%\`}
              />
              <div
                className="dark-progress-bar gains-bar"
                style={{ width: \`\${gainsPct}%\` }}
                title={\`Gains: \${gainsPct}%\`}
              />
            </div>
            <div className="dark-progress-labels">
              <span>Principal ({principalPct}%)</span>
              <span className="text-right">Gains ({gainsPct}%)</span>
            </div>
          </div>

          {/* Card B: Rule of 72 Benchmark Card in Warm Gold (Image 1) */}
          <div className="image1-rule72-benchmark-card">
            <div className="rule72-header-row">
              <Sparkles size={14} className="text-amber-600" />
              <span className="rule72-eyebrow">THE RULE OF 72 BENCHMARK</span>
            </div>

            <h3 className="rule72-title">How Fast Your Capital Doubles</h3>

            <p className="rule72-desc">
              At {currentRate}% CAGR, by the Rule of 72 (72 ÷ {currentRate}), your capital doubles every{' '}
              <b>{doublingYears} years</b>. Over {currentYears} years, your money will multiply by{' '}
              <b>{capitalMultiple} times</b>!
            </p>

            <div className="rule72-summary-table">
              <div className="rule72-row">
                <span>Starting Capital:</span>
                <strong>{formatCompactInr(calcOutput.primaryVal)}</strong>
              </div>
              <div className="rule72-row">
                <span>Estimated Compounded Gains:</span>
                <strong className="text-emerald-gains">+{formatCompactInr(calcOutput.secondaryVal)}</strong>
              </div>
              <div className="rule72-row total-row">
                <span>Final Portfolio Value:</span>
                <strong>{formatCompactInr(calcOutput.maturityVal)}</strong>
              </div>
            </div>

            <Link href="/contact" className="rule72-cta-btn">
              <span>Inquire for {firstTitleWord} Investment</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* 3. Bottom Section: Yearly Capital Growth Progression Table (Image 1) */}
      <div className="image1-progression-card">
        <div className="progression-head">
          <h2 className="progression-title">Yearly Capital Growth Progression</h2>
          <p className="progression-sub">
            Track the compounding progression on your {formatCompactInr(calcOutput.primaryVal)} investment across{' '}
            {currentYears} years.
          </p>
        </div>

        <div className="progression-table-wrapper">
          <table className="image1-growth-table">
            <thead>
              <tr>
                <th className="th-year">YEAR</th>
                <th className="th-principal">INITIAL PRINCIPAL</th>
                <th className="th-gains">CUMULATIVE GAINS</th>
                <th className="th-total text-right">TOTAL PORTFOLIO VALUE</th>
              </tr>
            </thead>
            <tbody>
              {calcOutput.progression.map((row) => {
                const cumulativeGain = Math.max(0, row.projectedValue - row.initialCapital);
                return (
                  <tr key={row.year}>
                    <td className="td-year">Year {row.year}</td>
                    <td className="td-principal">{formatInr(row.initialCapital)}</td>
                    <td className="td-gains text-emerald-gains">+{formatInr(cumulativeGain)}</td>
                    <td className="td-total text-right font-bold">{formatInr(row.projectedValue)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
`;

const newContent = content.slice(0, idxStart) + replacement;
fs.writeFileSync(file, newContent, 'utf8');
console.log('Successfully updated ModernCalculator.tsx with Image 1 layout!');
