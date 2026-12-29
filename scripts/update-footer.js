const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'components', 'Footer.tsx');
let content = fs.readFileSync(file, 'utf8');

const replacement = `<div className="regulatory-credentials-centered">
              <p>
                AMFI Registered Mutual Fund Distributor | ARN: <strong>ARN-173086</strong> | Inception: <strong>18/02/2007</strong> | Valid Till: <strong>11/11/2029</strong>
              </p>
              <p>
                For Grievances contact: <strong>+91 8141112000 / +91 8141120994</strong> | Grievance Officer: <strong>Mr. Chintan Shah</strong> | Email:{" "}
                <a href={\`mailto:\${SITE.email}\`} className="footer-gold-link">
                  {SITE.email}
                </a>
              </p>
              <p className="apmi-text">
                APMI Registration (PMS): <strong>APRN-04142</strong> (Valid till: 11/11/2026)
              </p>
            </div>`;

content = content.replace(/<div className="regulatory-credentials-centered">[\s\S]*?<\/div>/, replacement.trim());
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully updated Footer credentials box!');
