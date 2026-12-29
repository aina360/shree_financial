const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'components', 'DedicatedServiceView.tsx');
let content = fs.readFileSync(file, 'utf8');

const targetStart = '{/* 3. Main Content & Sidebar (Simple Cards Layout) */}';
const targetEnd = '{/* 4. Explore Other Services Grid (Simple Cards) */}';

const idxStart = content.indexOf(targetStart);
const idxEnd = content.indexOf(targetEnd);

if (idxStart === -1 || idxEnd === -1) {
  console.error('Target not found', { idxStart, idxEnd });
  process.exit(1);
}

const replacement = `{/* 3. Main Content & Sidebar Layout (Image 4 Specification: Left Sidebar + Right Content) */}
      <section className="section white svc-body-section">
        <div className="wrap">
          <div className="svc-image4-layout">
            {/* LEFT COLUMN: Sticky Services Navigation & "Start your goal today" Card (Image 4) */}
            <aside className="svc-image4-sidebar">
              {/* Card 1: OUR SERVICES Vertical List */}
              <div className="image4-services-nav-card">
                <span className="image4-nav-eyebrow">OUR SERVICES</span>
                <nav className="image4-nav-list" aria-label="Services List">
                  {SERVICES.map((s) => {
                    const isActive = s.slug === slug;
                    return (
                      <Link
                        key={s.slug}
                        href={\`/\${s.slug}\`}
                        className={\`image4-nav-item \${isActive ? "active" : ""}\`}
                      >
                        <div className="image4-item-icon-box">
                          <img src={s.icon} alt="" className="image4-item-icon" />
                        </div>
                        <span className="image4-item-label">{s.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Card 2: "Start your goal today" Dark Navy Card (Image 4) */}
              <div className="image4-start-goal-card">
                <h3 className="start-goal-title">Start your goal today</h3>
                <p className="start-goal-sub">Speak with our team or begin online.</p>

                <div className="start-goal-phone-block">
                  <a href={tel(SITE.phones[0])} className="start-goal-phone-link">
                    <Phone size={15} className="phone-icon text-amber-400" />
                    <span>{SITE.phones[0]}</span>
                  </a>
                  {SITE.phones[1] && (
                    <a href={tel(SITE.phones[1])} className="start-goal-phone-link">
                      <Phone size={15} className="phone-icon text-amber-400" />
                      <span>{SITE.phones[1]}</span>
                    </a>
                  )}
                </div>

                <a
                  href={\`https://wa.me/\${SITE.whatsapp}?text=Hello%20Shah%20Financial%20Services,%20I%20have%20an%20inquiry%20regarding%20\${encodeURIComponent(service.title)}.\`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="start-goal-wa-btn"
                >
                  <MessageCircle size={15} />
                  <span>Chat on WhatsApp</span>
                  <ExternalLink size={13} />
                </a>

                <Link href="/contact" className="start-goal-consult-link">
                  <span>Book Free In-Person Review →</span>
                </Link>
              </div>

              {/* Card 3: Key Highlights */}
              <div className="svc-side-card">
                <h3 className="side-card-title">Key Highlights</h3>
                <ul className="side-highlights-list">
                  {meta.highlights.map((h) => (
                    <li key={h} className="side-highlight-item">
                      <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* RIGHT COLUMN: Clean Separate Content Cards (Image 4) */}
            <div className="svc-image4-content-col">
              {contentSections.map((sec, idx) => (
                <div key={idx} className="svc-simple-card">
                  <div className="svc-card-header">
                    <span className="svc-card-step-badge">0{idx + 1}</span>
                    <h2 className="svc-card-heading">{sec.h}</h2>
                  </div>
                  <div
                    className="svc-card-body prose"
                    dangerouslySetInnerHTML={{ __html: sec.html }}
                  />
                </div>
              ))}

              {/* 4-Step Methodology Card */}
              <div className="svc-simple-card svc-methodology-card">
                <div className="svc-card-header">
                  <span className="svc-card-step-badge">
                    <Layers size={14} />
                  </span>
                  <div>
                    <h2 className="svc-card-heading">How We Guide You to Success</h2>
                    <p className="svc-card-sub">
                      A systematic 4-step framework engineered for long-term consistency and peace of mind.
                    </p>
                  </div>
                </div>

                <div className="svc-methodology-grid">
                  {meta.processSteps.map((step, idx) => (
                    <div key={step.title} className="method-step-box">
                      <span className="method-num">{idx + 1}</span>
                      <h4 className="method-title">{step.title}</h4>
                      <p className="method-desc">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Calculator Banner Card */}
              <div className="svc-calc-cta-card">
                <div className="cta-calc-content">
                  <span className="cta-calc-tag">Financial Assessment Tools</span>
                  <h3 className="cta-calc-title">Assess Your SIP &amp; Milestone Growth</h3>
                  <p className="cta-calc-desc">
                    Use our interactive financial calculators with Rule of 72 doubling benchmarks and year-by-year compounding tables.
                  </p>
                </div>
                <Link href="/calculator" className="btn btn-primary cta-calc-btn">
                  <span>Explore All Calculators</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Regulatory Notice Card */}
              <div className="svc-side-card compliance-side-card">
                <span className="compliance-tag">Regulatory Notice</span>
                <p className="compliance-text">
                  Mutual Fund investments are subject to market risks. Please read all scheme-related documents
                  carefully before investing. Past performance is not indicative of future returns. Shah Financial
                  Services is an AMFI registered Mutual Fund Distributor (ARN-173086).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      `;

const newContent = content.slice(0, idxStart) + replacement + content.slice(idxEnd);
fs.writeFileSync(file, newContent, 'utf8');
console.log('Successfully updated DedicatedServiceView.tsx with Image 4 layout!');
