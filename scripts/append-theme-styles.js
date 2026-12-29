const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'app', 'globals.css');
let content = fs.readFileSync(file, 'utf8');

const themeCss = `
/* ==========================================================================
   THEME REDESIGN STYLES (Royal Navy #1e255e, Golden Amber #d97706, Emerald #059669)
   Specification: Image 1, Image 2, Image 3, Image 4 & Image 7
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CALCULATOR HUB 14-CARD MINIMALIST GRID (Image 3)
   -------------------------------------------------------------------------- */
.calc-minimal-14-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  margin: 32px 0 24px;
}

.calc-minimal-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 34px 16px 26px 16px;
  min-height: 172px;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  position: relative;
}

.calc-minimal-card:hover {
  border-color: #1e255e;
  transform: translateY(-4px);
  box-shadow: 0 12px 28px -6px rgba(30, 37, 94, 0.14);
}

.calc-minimal-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: 18px;
  transition: transform 0.25s ease;
}

.calc-minimal-card:hover .calc-minimal-icon-box {
  transform: scale(1.08);
}

.calc-minimal-icon-box svg {
  width: 44px;
  height: 44px;
  stroke: #1e255e;
  transition: stroke 0.25s ease;
}

.calc-minimal-card:hover .calc-minimal-icon-box svg {
  stroke: #d97706;
}

.calc-minimal-title {
  font-size: 14.5px;
  font-weight: 600;
  color: #0f172a;
  line-height: 1.35;
  margin: 0;
  transition: color 0.2s ease;
}

.calc-minimal-card:hover .calc-minimal-title {
  color: #1e255e;
}

.calc-statutory-disclaimer-note {
  text-align: center;
  font-size: 12.5px;
  color: #64748b;
  margin: 28px auto 0;
  max-width: 960px;
  line-height: 1.6;
}

@media (max-width: 1100px) {
  .calc-minimal-14-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
}

@media (max-width: 860px) {
  .calc-minimal-14-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
}

@media (max-width: 580px) {
  .calc-minimal-14-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .calc-minimal-card {
    padding: 24px 12px 18px 12px;
    min-height: 148px;
    border-radius: 14px;
  }
  .calc-minimal-icon-box {
    width: 44px;
    height: 44px;
    margin-bottom: 12px;
  }
  .calc-minimal-icon-box svg {
    width: 36px;
    height: 36px;
  }
  .calc-minimal-title {
    font-size: 13px;
  }
}

@media (max-width: 380px) {
  .calc-minimal-14-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

/* --------------------------------------------------------------------------
   2. SINGLE CALCULATOR VIEW WITH IMAGE 1 SPECIFICATION
   -------------------------------------------------------------------------- */
.image1-calc-root {
  max-width: 1160px;
  margin: 0 auto;
}

.image1-header-center {
  text-align: center;
  margin-bottom: 34px;
}

.image1-eyebrow-capsule {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 16px;
  background: #fffdf5;
  border: 1px solid #fde68a;
  border-radius: 999px;
  color: #b45309;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 14px;
}

.image1-main-title {
  font-size: clamp(28px, 4.5vw, 42px);
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 12px;
  letter-spacing: -0.02em;
}

.gold-title-word {
  color: #d97706;
}

.image1-sub-desc {
  max-width: 660px;
  margin: 0 auto;
  font-size: 15px;
  color: #64748b;
  line-height: 1.6;
}

.image1-mode-switch-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #f1f5f9;
  padding: 4px;
  border-radius: 12px;
  margin-top: 20px;
}

.image1-mode-pill {
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  text-decoration: none;
  transition: all 0.2s;
}

.image1-mode-pill.active {
  background: #1e255e;
  color: #ffffff;
}

.image1-main-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: start;
}

@media (max-width: 960px) {
  .image1-main-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

/* Left Column: Input Sliders & Presets */
.image1-inputs-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 22px;
  padding: 34px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
}

.image1-inputs-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.image1-slider-row {
  display: flex;
  flex-direction: column;
}

.image1-label-input-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.image1-input-label {
  font-size: 13.5px;
  font-weight: 700;
  color: #1e293b;
  letter-spacing: 0.01em;
}

.image1-value-box {
  display: inline-flex;
  align-items: center;
  background: #f8fafc;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  padding: 6px 14px;
  min-width: 130px;
  justify-content: flex-end;
  gap: 4px;
}

.image1-value-box:focus-within {
  border-color: #1e255e;
  background: #ffffff;
}

.currency-prefix,
.unit-suffix {
  font-size: 14.5px;
  font-weight: 700;
  color: #64748b;
}

.image1-number-input {
  border: none;
  background: transparent;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  text-align: right;
  width: 90px;
  outline: none;
  font-family: inherit;
}

.image1-slider-track-wrap {
  margin: 6px 0 10px;
}

.image1-range-slider {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  appearance: none;
  -webkit-appearance: none;
  accent-color: #1e255e;
  outline: none;
  cursor: pointer;
}

.image1-slider-guide-marks {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  color: #94a3b8;
  margin-top: 4px;
}

.image1-preset-pills-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.image1-preset-pill {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #334155;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.image1-preset-pill:hover {
  border-color: #1e255e;
  color: #1e255e;
}

.image1-preset-pill.active {
  background: #0f172a;
  color: #ffffff;
  border-color: #0f172a;
}

.image1-input-bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid #f1f5f9;
}

.image1-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: #64748b;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 6px;
  transition: all 0.2s;
}

.image1-reset-btn:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.image1-hint-note {
  font-size: 12px;
  color: #94a3b8;
}

/* Right Column: Dark Maturity Card & Rule of 72 Card */
.image1-right-stack {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.image1-dark-maturity-card {
  background: linear-gradient(145deg, #070b14 0%, #0f172a 100%);
  border-radius: 22px;
  padding: 30px;
  color: #ffffff;
  box-shadow: 0 14px 40px -10px rgba(7, 11, 20, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.dark-card-eyebrow {
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #cbd5e1;
  font-weight: 700;
  display: block;
}

.dark-card-huge-number {
  font-size: clamp(34px, 4.5vw, 46px);
  font-weight: 800;
  color: #ffffff;
  margin: 10px 0 18px;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.dark-card-stats-split {
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 16px;
}

.dark-stat-label {
  font-size: 12px;
  color: #cbd5e1;
  display: block;
  margin-bottom: 3px;
}

.dark-stat-val {
  font-size: 16.5px;
  font-weight: 700;
  color: #ffffff;
}

.text-emerald-gains {
  color: #10b981 !important;
}

.dark-multiple-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13.5px;
  color: #cbd5e1;
  margin-bottom: 12px;
}

.dark-multiple-val {
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
}

.dark-progress-track {
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.1);
}

.dark-progress-bar.principal-bar {
  background: #38bdf8;
}

.dark-progress-bar.gains-bar {
  background: #10b981;
}

.dark-progress-labels {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 6px;
}

/* Rule of 72 Benchmark Card in Warm Gold (Image 1) */
.image1-rule72-benchmark-card {
  background: #fffdf7;
  border: 1.5px solid #fde68a;
  border-radius: 22px;
  padding: 26px;
  box-shadow: 0 4px 18px rgba(245, 158, 11, 0.08);
}

.rule72-header-row {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 8px;
}

.rule72-eyebrow {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d97706;
}

.rule72-title {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 10px;
}

.rule72-desc {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.55;
  margin-bottom: 16px;
}

.rule72-summary-table {
  background: #ffffff;
  border: 1px solid #fef3c7;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 18px;
}

.rule72-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  font-size: 13px;
  color: #475569;
}

.rule72-row.total-row {
  border-top: 1px solid #fde68a;
  padding-top: 8px;
  margin-top: 4px;
  font-weight: 700;
  color: #0f172a;
  font-size: 14px;
}

.rule72-cta-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background: #1e255e;
  color: #ffffff;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.25s ease;
}

.rule72-cta-btn:hover {
  background: #161947;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(30, 37, 94, 0.2);
}

/* Bottom Section: Yearly Progression Table */
.image1-progression-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 22px;
  padding: 34px;
  margin-top: 36px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
}

.progression-title {
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 6px;
}

.progression-sub {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 22px;
}

.progression-table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.image1-growth-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.image1-growth-table th {
  padding: 12px 16px;
  background: #f8fafc;
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  letter-spacing: 0.06em;
  text-align: left;
  border-bottom: 1.5px solid #e2e8f0;
}

.image1-growth-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #f1f5f9;
  color: #1e293b;
}

.image1-growth-table tr:nth-child(even) td {
  background: #fafbfc;
}

.image1-growth-table tr:hover td {
  background: #f0f2ff;
}

@media (max-width: 640px) {
  .image1-inputs-card,
  .image1-progression-card {
    padding: 22px 16px;
    border-radius: 16px;
  }
  .image1-dark-maturity-card,
  .image1-rule72-benchmark-card {
    padding: 22px 18px;
    border-radius: 16px;
  }
}

/* --------------------------------------------------------------------------
   3. SERVICES IMAGE 4 LAYOUT (Left Sticky Sidebar + Right Separate Content)
   -------------------------------------------------------------------------- */
.svc-image4-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 36px;
  align-items: start;
}

.svc-image4-sidebar {
  display: flex;
  flex-direction: column;
  gap: 22px;
  position: sticky;
  top: 96px;
}

.image4-services-nav-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 24px 16px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
}

.image4-nav-eyebrow {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #64748b;
  padding: 0 10px 12px;
  display: block;
  border-bottom: 1px solid #f1f5f9;
}

.image4-nav-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 10px;
}

.image4-nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  color: #334155;
  transition: all 0.2s ease;
}

.image4-nav-item:hover {
  background: #f8fafc;
  color: #1e255e;
}

.image4-nav-item.active {
  background: #f0f2ff;
  color: #1e255e;
  font-weight: 700;
}

.image4-item-icon-box {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.image4-item-icon {
  width: 22px;
  height: 22px;
  object-fit: contain;
}

.image4-item-label {
  line-height: 1.35;
}

/* "Start your goal today" Dark Navy Card (Image 4) */
.image4-start-goal-card {
  background: linear-gradient(155deg, #161947 0%, #1e255e 100%);
  border-radius: 20px;
  padding: 26px 22px;
  color: #ffffff;
  box-shadow: 0 12px 32px -8px rgba(22, 25, 71, 0.45);
}

.start-goal-title {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 4px;
}

.start-goal-sub {
  font-size: 13px;
  color: #cbd5e1;
  margin: 0 0 16px;
  line-height: 1.5;
}

.start-goal-phone-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.start-goal-phone-link {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15.5px;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s;
}

.start-goal-phone-link:hover {
  color: #fde68a;
}

.start-goal-wa-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #059669;
  color: #ffffff;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  margin-bottom: 10px;
  transition: background 0.2s;
}

.start-goal-wa-btn:hover {
  background: #047857;
}

.start-goal-consult-link {
  display: block;
  text-align: center;
  font-size: 12.5px;
  color: #fde68a;
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.2s;
}

.start-goal-consult-link:hover {
  opacity: 0.85;
}

.svc-image4-content-col {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

@media (max-width: 960px) {
  .svc-image4-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .svc-image4-sidebar {
    position: static;
  }
}
`;

content = content + '\n' + themeCss;
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully appended theme redesign styles to app/globals.css!');
