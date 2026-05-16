# OnboardIQ — IT User Onboarding Automation Dashboard

> A realistic internal IT support tool that simulates how an IT team manages new employee onboarding, built for portfolio demonstration purposes.

![OnboardIQ Screenshot](./screenshot.png)

---

## About the Project

**OnboardIQ** is an internal IT onboarding dashboard designed to simulate the workflow an IT Support team follows when preparing a new employee for their first day. The app covers everything from Microsoft 365 account provisioning, device assignment, software installation, security policy acknowledgement and manager sign-off.

This project was built to demonstrate practical skills in IT Support, Service Desk operations, Microsoft 365 administration, and Windows device management — combined with modern frontend development.

---

## Features

- **Dashboard Overview** — live progress summary, department completion rates, recent activity feed
- **Onboarding Requests** — searchable, filterable table of all employee onboarding tickets
- **Employee Detail Page** — interactive checklist per employee, activity log, device assignment
- **Devices & Assets** — hardware inventory with assignment tracking and warranty dates
- **Documentation** — step-by-step IT procedures for each onboarding task (M365, email, Intune, security)
- **Status Labels** — Pending, In Progress, Completed, Blocked
- **Search & Filter** — by department, status and priority

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 |
| Styling | Tailwind CSS |
| State Management | React useState / useMemo |
| Data | Mock data (no backend required) |
| Build Tool | Vite |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/onboardiq.git
cd onboardiq

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
onboardiq/
├── src/
│   ├── data/
│   │   └── mockData.js        # All mock employee, device and activity data
│   ├── App.jsx                # Main application — all pages and components
│   └── main.jsx               # React entry point
├── public/
├── index.html
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## IT Concepts Demonstrated

This project demonstrates understanding of real IT Support and enterprise workflows:

| Concept | Implementation |
|---|---|
| Microsoft 365 Admin | Account creation, licence assignment, MFA, security groups |
| Exchange Online | Mailbox provisioning, email signature, Outlook AutoDiscover |
| Microsoft Intune | Device enrolment, MDM configuration profiles, BitLocker |
| Asset Management | Device inventory, assignment tracking, warranty records |
| Service Desk | Ticketing workflow, status tracking, priority management |
| Security Policy | Acceptable Use Policy, security awareness, compliance verification |
| Documentation | Step-by-step IT procedures matching real enterprise processes |
| Windows 11 | BitLocker, Windows Update, device configuration baselines |

---

## Onboarding Checklist Items

Each employee onboarding request includes the following tasks:

1. ✅ **Microsoft 365 Account** — AAD account creation and licence assignment
2. ✅ **Email Mailbox Setup** — Exchange Online mailbox and Outlook configuration
3. ✅ **Laptop / Device Assigned** — Asset register update and device allocation
4. ✅ **Windows Configuration** — Intune enrolment and device policy application
5. ✅ **Required Software Installed** — M365 Apps, department software, VPN client
6. ✅ **Security Policy Accepted** — Training completion and AUP signature
7. ✅ **Manager Sign-off** — Hiring manager confirms employee readiness

---

## Mock Data

All data in this project is simulated. No real employee information is used.

Employees are spread across departments: Engineering, Marketing, Finance, Human Resources, and Customer Success — each at different stages of the onboarding process to demonstrate the full status range.

---

## Roadmap

- [ ] Add localStorage persistence for checklist state
- [ ] New Request form (modal) with validation
- [ ] Export onboarding report to PDF
- [ ] Email notification simulation

---

## Author

Built by [Your Name] — IT Support & Cloud Student  
[LinkedIn](https://linkedin.com/in/yourprofile) · [GitHub](https://github.com/yourusername)

---

## Licence

MIT — free to use, adapt and share.
