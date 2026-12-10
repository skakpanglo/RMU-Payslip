import React, { useMemo, useState } from "react";
import rmuLogo from "./assets/rmu-logo.jpeg";

const payslips = [
  {
    id: "2026-03",
    month: "March",
    year: 2026,
    date: "25 Mar 2026",
    basic: 6840,
    housing: 1026,
    transport: 615.6,
    responsibility: 450,
    tax: 1012.5,
    pension: 684,
    other: 120,
  },
  {
    id: "2026-02",
    month: "February",
    year: 2026,
    date: "25 Feb 2026",
    basic: 6840,
    housing: 1026,
    transport: 615.6,
    responsibility: 450,
    tax: 1012.5,
    pension: 684,
    other: 120,
  },
  {
    id: "2026-01",
    month: "January",
    year: 2026,
    date: "26 Jan 2026",
    basic: 6840,
    housing: 1026,
    transport: 615.6,
    responsibility: 450,
    tax: 1012.5,
    pension: 684,
    other: 120,
  },
  {
    id: "2025-12",
    month: "December",
    year: 2025,
    date: "24 Dec 2025",
    basic: 6840,
    housing: 1026,
    transport: 615.6,
    responsibility: 450,
    tax: 1012.5,
    pension: 684,
    other: 120,
  },
];

const employee = {
  name: "Ama Sample Employee",
  title: "Sample Administrative Officer",
  department: "Sample Department",
  employeeId: "DEMO-10482",
  initials: "AS",
};

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
  }).format(amount);

const grossPay = (slip) => slip.basic + slip.housing + slip.transport + slip.responsibility;
const deductions = (slip) => slip.tax + slip.pension + slip.other;
const netPay = (slip) => grossPay(slip) - deductions(slip);

function Icon({ name, size = 20 }) {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    payslip: <><path d="M7 3.75h7l4 4V20a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5.75a2 2 0 0 1 2-2Z" /><path d="M14 4v4h4M8 12h8M8 16h8" /></>,
    profile: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 4.3 1.8c-1.1 1.1-1.9 1.3-1.9 3M12 17.5v.1" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    download: <><path d="M12 3v11m0 0 4-4m-4 4-4-4" /><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function Brand() {
  return (
    <div className="brand">
      <img className="brand-logo" src={rmuLogo} alt="Regional Maritime University logo" />
    </div>
  );
}

function PayslipDialog({ slip, onClose }) {
  if (!slip) return null;

  const earnings = [
    ["Basic salary", slip.basic],
    ["Housing allowance", slip.housing],
    ["Transport allowance", slip.transport],
    ["Responsibility allowance", slip.responsibility],
  ];
  const deductionsList = [
    ["PAYE", slip.tax],
    ["Pension contribution", slip.pension],
    ["Other deductions", slip.other],
  ];

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="payslip-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <div className="dialog-toolbar no-print">
          <div>
            <p className="eyebrow">PAYSLIP DETAILS</p>
            <h2 id="dialog-title">{slip.month} {slip.year}</h2>
          </div>
          <div className="dialog-actions">
            <button className="button button-primary" onClick={() => window.print()}>
              <Icon name="download" size={17} /> Download / Print
            </button>
            <button className="icon-button" aria-label="Close payslip" onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>
        </div>
        <article className="print-slip">
          <header className="slip-header">
            <Brand />
            <div className="slip-heading">
              <span className="eyebrow">EMPLOYEE PAYSLIP</span>
              <h2>{slip.month} {slip.year}</h2>
              <span className="slip-period">Payment date: {slip.date}</span>
            </div>
          </header>
          <div className="print-demo-banner">SAMPLE DATA — NOT AN OFFICIAL PAYSLIP</div>
          <div className="slip-employee">
            <div><span>Employee name</span><strong>{employee.name}</strong></div>
            <div><span>Employee ID</span><strong>{employee.employeeId}</strong></div>
            <div><span>Department</span><strong>{employee.department}</strong></div>
            <div><span>Position</span><strong>{employee.title}</strong></div>
          </div>
          <div className="slip-tables">
            <SlipTable title="Earnings" rows={earnings} totalLabel="Gross pay" total={grossPay(slip)} />
            <SlipTable title="Deductions" rows={deductionsList} totalLabel="Total deductions" total={deductions(slip)} />
          </div>
          <div className="slip-net">
            <div><span>NET PAY</span><small>Amount paid for this period</small></div>
            <strong>{formatMoney(netPay(slip))}</strong>
          </div>
          <p className="slip-footnote">This is a computer-generated payslip. Please contact Human Resources if you have a question about this statement.</p>
        </article>
      </section>
    </div>
  );
}

function SlipTable({ title, rows, totalLabel, total }) {
  return (
    <div className="slip-table-wrap">
      <h3>{title}</h3>
      <table className="slip-table">
        <tbody>
          {rows.map(([label, amount]) => (
            <tr key={label}><td>{label}</td><td>{formatMoney(amount)}</td></tr>
          ))}
          <tr className="slip-table-total"><th>{totalLabel}</th><th>{formatMoney(total)}</th></tr>
        </tbody>
      </table>
    </div>
  );
}

function LoginScreen({ onPreview, onForgotPassword }) {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-brand"><Brand /></div>
        <div className="login-intro">
          <p className="eyebrow">EMPLOYEE SELF-SERVICE</p>
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to securely view your payslips.</p>
        </div>
        <form className="login-form" onSubmit={(event) => {
          event.preventDefault();
          setMessage("Sign-in is not connected in this prototype. Your details have not been sent.");
        }}>
          <label className="login-field">
            <span>Staff number</span>
            <input
              type="text"
              name="staffNumber"
              autoComplete="username"
              placeholder="Enter your staff number"
              required
            />
          </label>
          <label className="login-field">
            <span>Password</span>
            <span className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>
          <div className="login-options">
            <label className="remember-option"><input type="checkbox" /> <span>Remember me</span></label>
            <button type="button" className="text-button" onClick={onForgotPassword}>
              Forgot password?
            </button>
          </div>
          <button type="submit" className="login-submit">Sign in</button>
          {message && <p className="login-message" role="status">{message}</p>}
        </form>
        <p className="login-terms">By signing in, you agree to RMU’s employee portal terms.</p>
        <div className="login-divider" />
        <button type="button" className="preview-link" onClick={onPreview}>
          Open sample payslip portal <Icon name="chevron" size={16} />
        </button>
      </section>
      <footer className="login-footer">© 2026 Regional Maritime University <span>·</span> Employee self-service</footer>
    </main>
  );
}

function ResetPasswordScreen({ onBackToSignIn }) {
  const [employeeNumber, setEmployeeNumber] = useState("");
  const [step, setStep] = useState(0);
  const [message, setMessage] = useState("");
  const steps = ["Account", "Security", "Verify", "OTP", "Password"];
  const headings = [
    "Enter employee number",
    "Account security",
    "Choose verification",
    "Enter verification code",
    "Set a new password",
  ];
  const descriptions = [
    "Please enter your employee number to begin.",
    "Your registered security question would appear here in the connected service.",
    "Choose where to receive your verification code.",
    "Enter the six-digit code sent to your registered contact.",
    "Choose a new password for your account.",
  ];

  const handleContinue = (event) => {
    event.preventDefault();
    setMessage("");

    if (step < steps.length - 1) {
      setStep((currentStep) => currentStep + 1);
      return;
    }

    const formData = new FormData(event.currentTarget);
    if (formData.get("newPassword") !== formData.get("confirmPassword")) {
      setMessage("The passwords do not match.");
      return;
    }

    event.currentTarget.reset();
    setMessage("This prototype does not send or verify information, and no password has been changed.");
  };

  return (
    <main className="login-page">
      <section className="reset-panel" aria-labelledby="reset-title">
        <header className="reset-brand">
          <Brand />
          <p className="eyebrow">EMPLOYEE SELF-SERVICE</p>
          <h1 id="reset-title">Reset your password</h1>
          <p>Follow the steps to recover your account.</p>
        </header>
        <p className="reset-demo-notice">Preview only. Don’t enter real account details—this flow is not connected.</p>
        <div className="reset-step-header">
          <div className="reset-step-number">{step + 1}</div>
          <div>
            <p>STEP {step + 1} OF {steps.length}</p>
            <h2>{headings[step]}</h2>
          </div>
          <div className="reset-progress" aria-label="Password reset progress">
            {steps.map((stepLabel, index) => (
              <div
                className={`reset-step ${index === step ? "reset-step-active" : ""} ${index < step ? "reset-step-complete" : ""}`}
                aria-current={index === step ? "step" : undefined}
                key={stepLabel}
              >
                <span className="reset-step-dot" />
                <span>{stepLabel}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reset-body">
          <div className="reset-person-icon"><Icon name={step === 4 ? "payslip" : "profile"} size={25} /></div>
          <h2>{headings[step]}</h2>
          <p>{descriptions[step]}</p>
          <form className="reset-form" onSubmit={handleContinue}>
            {step === 0 && (
              <label className="reset-field">
                <span>Employee number</span>
                <input
                  type="text"
                  name="employeeNumber"
                  autoComplete="off"
                  placeholder="Enter your employee number"
                  value={employeeNumber}
                  onChange={(event) => setEmployeeNumber(event.target.value)}
                  required
                />
              </label>
            )}
            {step === 1 && (
              <>
                <div className="reset-security-question">
                  Your registered security question will be provided by the connected service.
                </div>
                <label className="reset-field">
                  <span>Answer</span>
                  <input type="text" name="securityAnswer" placeholder="Enter your answer" required />
                </label>
              </>
            )}
            {step === 2 && (
              <fieldset className="reset-methods">
                <legend>Send code to a registered contact</legend>
                <label><input type="radio" name="verificationMethod" value="phone" defaultChecked /> <span>Mobile phone</span></label>
                <label><input type="radio" name="verificationMethod" value="email" /> <span>Email address</span></label>
              </fieldset>
            )}
            {step === 3 && (
              <label className="reset-field">
                <span>Six-digit code <small>(demo only)</small></span>
                <input
                  type="text"
                  name="verificationCode"
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="Enter verification code"
                  required
                />
              </label>
            )}
            {step === 4 && (
              <>
                <label className="reset-field">
                  <span>New password <small>(demo only)</small></span>
                  <input type="password" name="newPassword" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required />
                </label>
                <label className="reset-field">
                  <span>Confirm new password</span>
                  <input type="password" name="confirmPassword" autoComplete="new-password" minLength={8} placeholder="Re-enter new password" required />
                </label>
              </>
            )}
            <button className="reset-continue" type="submit" disabled={step === 0 && !employeeNumber.trim()}>
              {step === steps.length - 1 ? "Reset password" : "Continue"} <Icon name="chevron" size={17} />
            </button>
            {message && <p className="login-message" role="status">{message}</p>}
            <button
              className="reset-back"
              type="button"
              onClick={() => {
                setMessage("");
                if (step === 0) onBackToSignIn();
                else setStep((currentStep) => currentStep - 1);
              }}
            >
              {step === 0 ? "Back to sign in" : "Previous step"}
            </button>
          </form>
        </div>
      </section>
      <footer className="login-footer">Regional Maritime University <span>·</span> Secure payslip portal</footer>
    </main>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [selectedSlip, setSelectedSlip] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPortalPreview, setShowPortalPreview] = useState(false);
  const [showPasswordReset, setShowPasswordReset] = useState(false);

  const years = [...new Set(payslips.map((slip) => slip.year))].sort((a, b) => b - a);
  const filteredPayslips = useMemo(() => payslips.filter((slip) => {
    const matchesYear = year === "all" || slip.year === Number(year);
    const matchesQuery = slip.month.toLowerCase().includes(query.trim().toLowerCase())
      || String(slip.year).includes(query.trim());
    return matchesYear && matchesQuery;
  }), [query, year]);

  const navItems = [
    { label: "Overview", icon: "dashboard", disabled: true },
    { label: "My payslips", icon: "payslip", disabled: false },
    { label: "My profile", icon: "profile", disabled: true },
    { label: "Help & support", icon: "help", disabled: true },
  ];

  if (!showPortalPreview) {
    if (showPasswordReset) {
      return <ResetPasswordScreen onBackToSignIn={() => setShowPasswordReset(false)} />;
    }

    return (
      <LoginScreen
        onPreview={() => setShowPortalPreview(true)}
        onForgotPassword={() => setShowPasswordReset(true)}
      />
    );
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Brand />
          <button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="portal-label">EMPLOYEE PORTAL</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-link ${item.label === "My payslips" ? "nav-link-active" : ""}`}
              disabled={item.disabled}
              title={item.disabled ? `${item.label} is not included in this prototype` : undefined}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === "My payslips" && <span className="nav-count">04</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-help">
          <div className="help-icon"><Icon name="help" size={19} /></div>
          <strong>Need assistance?</strong>
          <p>HR contact details can be configured when the portal is connected to RMU services.</p>
        </div>
        <div className="sidebar-footer">
          <span className="status-dot" /> Employee portal preview
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileMenuOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="breadcrumb"><span>Employee portal</span><Icon name="chevron" size={15} /><strong>My payslips</strong></div>
          <div className="topbar-right">
            <span className="topbar-date"><Icon name="calendar" size={16} /> Thursday, 10 December 2026</span>
            <span className="topbar-divider" />
            <button className="profile-button" aria-label="Sample employee profile">
              <span className="avatar">{employee.initials}</span>
              <span className="profile-button-copy"><strong>{employee.name}</strong><small>Employee</small></span>
              <span className="profile-chevron">⌄</span>
            </button>
          </div>
        </header>

        <div className="page-wrap">
          <div className="demo-notice">
            <span className="demo-notice-icon">i</span>
            <span><strong>Prototype preview.</strong> Names, dates and amounts shown are sample data—not official RMU payroll records.</span>
          </div>

          <section className="welcome-row">
            <div>
              <p className="eyebrow">EMPLOYEE SELF-SERVICE</p>
              <h1>My payslips</h1>
              <p className="page-intro">View, review and print your monthly salary statements.</p>
            </div>
            <div className="employee-chip">
              <span className="avatar avatar-large">{employee.initials}</span>
              <span><strong>{employee.name}</strong><small>{employee.employeeId} <span className="chip-dot">·</span> {employee.department}</small></span>
            </div>
          </section>

          <section className="summary-grid" aria-label="Payslip summary">
            <div className="summary-card">
              <div className="summary-icon summary-icon-navy"><Icon name="payslip" size={19} /></div>
              <div><span className="summary-label">Available payslips</span><strong className="summary-value">04</strong><small className="summary-note">Across 2 calendar years</small></div>
            </div>
            <div className="summary-card summary-card-highlight">
              <div className="summary-icon summary-icon-teal"><Icon name="check" size={19} /></div>
              <div><span className="summary-label">Latest net pay <span className="summary-period">· March 2026</span></span><strong className="summary-value">{formatMoney(netPay(payslips[0]))}</strong><small className="summary-note"><span className="status-dot" /> Payslip available</small></div>
            </div>
            <div className="summary-card">
              <div className="summary-icon summary-icon-gold"><Icon name="calendar" size={19} /></div>
              <div><span className="summary-label">Most recent statement</span><strong className="summary-value summary-date">25 Mar 2026</strong><small className="summary-note">March 2026 payroll</small></div>
            </div>
          </section>

          <section className="payslips-panel">
            <div className="panel-heading">
              <div>
                <h2>Payslip history</h2>
                <p>Select a month to view your full salary breakdown.</p>
              </div>
              <span className="record-count">{filteredPayslips.length} {filteredPayslips.length === 1 ? "record" : "records"}</span>
            </div>
            <div className="filters">
              <label className="search-field">
                <Icon name="search" size={18} />
                <input
                  type="search"
                  placeholder="Search by month or year"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label="Search payslips by month or year"
                />
              </label>
              <label className="year-filter">
                <Icon name="calendar" size={17} />
                <select value={year} onChange={(event) => setYear(event.target.value)} aria-label="Filter payslips by year">
                  <option value="all">All years</option>
                  {years.map((item) => <option value={item} key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <div className="table-scroll">
              <table className="payslip-list">
                <thead>
                  <tr><th>PAY PERIOD</th><th>PAYMENT DATE</th><th>GROSS PAY</th><th>NET PAY</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr>
                </thead>
                <tbody>
                  {filteredPayslips.map((slip) => (
                    <tr key={slip.id}>
                      <td><strong className="month-name">{slip.month} {slip.year}</strong><span className="table-secondary">Monthly salary</span></td>
                      <td><span className="date-cell"><Icon name="calendar" size={15} />{slip.date}</span></td>
                      <td className="amount-cell">{formatMoney(grossPay(slip))}</td>
                      <td className="amount-cell net-amount">{formatMoney(netPay(slip))}</td>
                      <td><span className="available-badge"><span className="status-dot" /> Available</span></td>
                      <td><button className="view-button" onClick={() => setSelectedSlip(slip)}>View <Icon name="chevron" size={16} /></button></td>
                    </tr>
                  ))}
                  {filteredPayslips.length === 0 && (
                    <tr><td className="empty-state" colSpan="6"><div className="empty-icon"><Icon name="search" size={22} /></div><strong>No payslips found</strong><span>Try a different month or year.</span></td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="panel-footer">
              <span>Showing {filteredPayslips.length} of 04 payslips</span>
              <span>RMU Human Resources contact details will be configured before launch.</span>
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 Regional Maritime University</span>
            <span>Employee self-service <span className="footer-dot">·</span> Payslip portal prototype</span>
          </footer>
        </div>
      </main>
      {mobileMenuOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileMenuOpen(false)} />}
      <PayslipDialog slip={selectedSlip} onClose={() => setSelectedSlip(null)} />
    </div>
  );
}

export default App;
