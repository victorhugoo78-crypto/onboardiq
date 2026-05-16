import { useState, useMemo } from "react";
import {
  employees as initialEmployees,
  devices,
  checklistTemplate,
  departments,
  statuses,
  priorities,
  recentActivity,
} from "./data/mockData";

// ─── Utility helpers ───────────────────────────────────────────────────────────

function getChecklistProgress(checklist) {
  const keys = Object.keys(checklist);
  const done = keys.filter((k) => checklist[k]).length;
  return { done, total: keys.length, pct: Math.round((done / keys.length) * 100) };
}

function StatusBadge({ status }) {
  const map = {
    Completed: "bg-green-100 text-green-700 border-green-200",
    "In Progress": "bg-blue-100 text-blue-700 border-blue-200",
    Pending: "bg-gray-100 text-gray-600 border-gray-200",
    Blocked: "bg-red-100 text-red-700 border-red-200",
    Assigned: "bg-blue-100 text-blue-700 border-blue-200",
    Available: "bg-green-100 text-green-700 border-green-200",
    "In Repair": "bg-amber-100 text-amber-700 border-amber-200",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const map = {
    High: "text-red-600",
    Medium: "text-amber-600",
    Low: "text-gray-500",
  };
  const dotMap = {
    High: "bg-red-500",
    Medium: "bg-amber-500",
    Low: "bg-gray-400",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${map[priority]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotMap[priority]}`} />
      {priority}
    </span>
  );
}

function Avatar({ initials, size = "md" }) {
  const sizes = { sm: "w-7 h-7 text-xs", md: "w-8 h-8 text-sm", lg: "w-11 h-11 text-base" };
  const colors = {
    A: "bg-violet-100 text-violet-700", B: "bg-blue-100 text-blue-700",
    C: "bg-cyan-100 text-cyan-700", D: "bg-indigo-100 text-indigo-700",
    E: "bg-emerald-100 text-emerald-700", F: "bg-fuchsia-100 text-fuchsia-700",
    G: "bg-green-100 text-green-700", H: "bg-orange-100 text-orange-700",
    I: "bg-pink-100 text-pink-700", J: "bg-amber-100 text-amber-700",
    K: "bg-teal-100 text-teal-700", L: "bg-lime-100 text-lime-700",
    M: "bg-rose-100 text-rose-700", N: "bg-sky-100 text-sky-700",
    O: "bg-purple-100 text-purple-700", P: "bg-violet-100 text-violet-700",
    Q: "bg-blue-100 text-blue-700", R: "bg-red-100 text-red-700",
    S: "bg-slate-100 text-slate-700", T: "bg-teal-100 text-teal-700",
  };
  const color = colors[initials[0]] || "bg-gray-100 text-gray-700";
  return (
    <div className={`${sizes[size]} ${color} rounded-full flex items-center justify-center font-semibold flex-shrink-0`}>
      {initials}
    </div>
  );
}

function ProgressBar({ pct, color = "bg-blue-500" }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-1.5">
      <div className={`${color} h-1.5 rounded-full transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { id: "requests", label: "Onboarding Requests", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { id: "devices", label: "Devices & Assets", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { id: "docs", label: "Documentation", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
];

function Sidebar({ page, setPage, collapsed, setCollapsed }) {
  return (
    <aside className={`${collapsed ? "w-16" : "w-56"} transition-all duration-200 bg-white border-r border-gray-200 flex flex-col flex-shrink-0`}>
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-gray-100">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        {!collapsed && (
          <div>
            <div className="text-sm font-bold text-gray-900 leading-tight">OnboardIQ</div>
            <div className="text-xs text-gray-400">IT Onboarding Portal</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2">
        {!collapsed && <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-2 mb-2">Main Menu</p>}
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 text-sm font-medium transition-all
              ${page === item.id
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}
          >
            <svg className="w-4.5 h-4.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
            </svg>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center gap-2 px-4 py-3 text-xs text-gray-400 hover:text-gray-600 border-t border-gray-100 transition-colors"
      >
        <svg className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}

// ─── Page: Dashboard ──────────────────────────────────────────────────────────

function Dashboard({ employees, setPage, setSelectedEmployee }) {
  const stats = useMemo(() => {
    const total = employees.length;
    const completed = employees.filter((e) => e.status === "Completed").length;
    const inProgress = employees.filter((e) => e.status === "In Progress").length;
    const blocked = employees.filter((e) => e.status === "Blocked").length;
    const pending = employees.filter((e) => e.status === "Pending").length;
    return { total, completed, inProgress, blocked, pending };
  }, [employees]);

  const upcoming = employees
    .filter((e) => e.status !== "Completed")
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back — here's your onboarding overview for May 2025</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Requests", value: stats.total, color: "text-gray-900", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
          { label: "Completed", value: stats.completed, color: "text-green-600", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "In Progress", value: stats.inProgress, color: "text-blue-600", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "Blocked", value: stats.blocked, color: "text-red-600", icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{stat.label}</p>
              <svg className={`w-4 h-4 ${stat.color} opacity-60`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
              </svg>
            </div>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming onboardings */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Upcoming Onboardings</h2>
            <button onClick={() => setPage("requests")} className="text-xs text-blue-600 hover:underline">View all</button>
          </div>
          <div className="divide-y divide-gray-50">
            {upcoming.map((emp) => {
              const { done, total, pct } = getChecklistProgress(emp.checklist);
              return (
                <button
                  key={emp.id}
                  onClick={() => { setSelectedEmployee(emp.id); setPage("detail"); }}
                  className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors text-left"
                >
                  <Avatar initials={emp.avatar} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium text-gray-900">{emp.name}</span>
                      <StatusBadge status={emp.status} />
                    </div>
                    <p className="text-xs text-gray-500">{emp.role} · {emp.department} · Starts {emp.startDate}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <ProgressBar pct={pct} />
                      <span className="text-xs text-gray-400 whitespace-nowrap">{done}/{total}</span>
                    </div>
                  </div>
                  <PriorityBadge priority={emp.priority} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Activity log */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="px-5 py-3 space-y-3">
            {recentActivity.slice(0, 6).map((item) => {
              const typeMap = {
                created: "bg-blue-100 text-blue-600",
                progress: "bg-amber-100 text-amber-600",
                completed: "bg-green-100 text-green-600",
                blocked: "bg-red-100 text-red-600",
              };
              const iconMap = {
                created: "M12 6v6m0 0v6m0-6h6m-6 0H6",
                progress: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                completed: "M5 13l4 4L19 7",
                blocked: "M6 18L18 6M6 6l12 12",
              };
              return (
                <div key={item.id} className="flex gap-3">
                  <div className={`w-6 h-6 rounded-full ${typeMap[item.type]} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={iconMap[item.type]} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-700 leading-snug">{item.action}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time} · {item.user}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress by department */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">Progress by Department</h2>
        <div className="space-y-3">
          {["Engineering", "Marketing", "Finance", "Human Resources", "Customer Success"].map((dept) => {
            const deptEmps = employees.filter((e) => e.department === dept);
            if (deptEmps.length === 0) return null;
            const avgPct = Math.round(
              deptEmps.reduce((sum, e) => sum + getChecklistProgress(e.checklist).pct, 0) / deptEmps.length
            );
            return (
              <div key={dept} className="flex items-center gap-4">
                <span className="text-xs text-gray-600 w-36 flex-shrink-0">{dept}</span>
                <div className="flex-1">
                  <ProgressBar pct={avgPct} color={avgPct === 100 ? "bg-green-500" : avgPct > 50 ? "bg-blue-500" : "bg-amber-500"} />
                </div>
                <span className="text-xs font-medium text-gray-600 w-8 text-right">{avgPct}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Page: Onboarding Requests ────────────────────────────────────────────────

function OnboardingRequests({ employees, setPage, setSelectedEmployee }) {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filtered = useMemo(() => {
    return employees.filter((e) => {
      const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.role.toLowerCase().includes(search.toLowerCase()) ||
        e.id.toLowerCase().includes(search.toLowerCase());
      const matchDept = deptFilter === "All" || e.department === deptFilter;
      const matchStatus = statusFilter === "All" || e.status === statusFilter;
      const matchPriority = priorityFilter === "All" || e.priority === priorityFilter;
      return matchSearch && matchDept && matchStatus && matchPriority;
    });
  }, [employees, search, deptFilter, statusFilter, priorityFilter]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Onboarding Requests</h1>
          <p className="text-sm text-gray-500 mt-0.5">{employees.length} total requests</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Request
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name, role, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {[
          { label: "Department", value: deptFilter, setter: setDeptFilter, opts: ["All", "Engineering", "Marketing", "Finance", "Human Resources", "Customer Success"] },
          { label: "Status", value: statusFilter, setter: setStatusFilter, opts: ["All", "Pending", "In Progress", "Completed", "Blocked"] },
          { label: "Priority", value: priorityFilter, setter: setPriorityFilter, opts: ["All", "High", "Medium", "Low"] },
        ].map((f) => (
          <select
            key={f.label}
            value={f.value}
            onChange={(e) => f.setter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {f.opts.map((o) => <option key={o}>{o === "All" ? `All ${f.label}s` : o}</option>)}
          </select>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {["Employee", "Department", "Start Date", "Progress", "Status", "Priority", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((emp) => {
              const { done, total, pct } = getChecklistProgress(emp.checklist);
              return (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar initials={emp.avatar} />
                      <div>
                        <p className="font-medium text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.role} · {emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{emp.department}</td>
                  <td className="px-4 py-3 text-gray-600">{emp.startDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 w-32">
                      <ProgressBar pct={pct} />
                      <span className="text-xs text-gray-500 whitespace-nowrap">{done}/{total}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={emp.status} /></td>
                  <td className="px-4 py-3"><PriorityBadge priority={emp.priority} /></td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => { setSelectedEmployee(emp.id); setPage("detail"); }}
                      className="text-xs text-blue-600 font-medium hover:underline"
                    >
                      View →
                    </button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="text-center py-12 text-gray-400 text-sm">No results match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Employee Detail ─────────────────────────────────────────────────────

function EmployeeDetail({ employees, setEmployees, employeeId, setPage }) {
  const emp = employees.find((e) => e.id === employeeId);
  if (!emp) return <div className="p-8 text-gray-500">Employee not found.</div>;

  const { done, total, pct } = getChecklistProgress(emp.checklist);

  function toggleChecklist(key) {
    setEmployees((prev) =>
      prev.map((e) =>
        e.id === emp.id
          ? { ...e, checklist: { ...e.checklist, [key]: !e.checklist[key] } }
          : e
      )
    );
  }

  const categoryColors = {
    Access: "bg-blue-50 text-blue-700",
    Hardware: "bg-amber-50 text-amber-700",
    Software: "bg-violet-50 text-violet-700",
    Security: "bg-red-50 text-red-700",
    Approval: "bg-green-50 text-green-700",
  };

  return (
    <div className="space-y-5">
      {/* Back + header */}
      <div>
        <button onClick={() => setPage("requests")} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-3 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Requests
        </button>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex flex-wrap items-start gap-4">
            <Avatar initials={emp.avatar} size="lg" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-lg font-bold text-gray-900">{emp.name}</h1>
                <StatusBadge status={emp.status} />
                <PriorityBadge priority={emp.priority} />
              </div>
              <p className="text-sm text-gray-500">{emp.role} · {emp.department}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                <span>📅 Start date: <strong className="text-gray-700">{emp.startDate}</strong></span>
                <span>👤 Manager: <strong className="text-gray-700">{emp.manager}</strong></span>
                <span>📧 {emp.email}</span>
                <span>📍 {emp.location}</span>
                {emp.deviceId && <span>💻 Device: <strong className="text-gray-700">{emp.deviceId}</strong></span>}
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900">{pct}%</p>
              <p className="text-xs text-gray-500">{done} of {total} tasks</p>
              <div className="w-24 mt-1.5 ml-auto">
                <ProgressBar pct={pct} color={pct === 100 ? "bg-green-500" : "bg-blue-500"} />
              </div>
            </div>
          </div>
          {emp.notes && (
            <div className="mt-4 bg-amber-50 border border-amber-100 rounded-lg px-4 py-2.5 text-xs text-amber-800">
              <span className="font-semibold">Notes: </span>{emp.notes}
            </div>
          )}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Checklist */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Onboarding Checklist</h2>
            <span className="text-xs text-gray-500">{done}/{total} completed</span>
          </div>
          <div className="divide-y divide-gray-50">
            {checklistTemplate.map((item) => {
              const checked = emp.checklist[item.key];
              return (
                <label
                  key={item.key}
                  className={`flex items-start gap-4 px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${checked ? "opacity-70" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChecklist(item.key)}
                    className="mt-0.5 w-4 h-4 rounded text-blue-600 border-gray-300 cursor-pointer flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-sm font-medium ${checked ? "line-through text-gray-400" : "text-gray-900"}`}>
                        {item.label}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[item.category]}`}>
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                  </div>
                  {checked && (
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        {/* Activity log */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Activity Log</h2>
          </div>
          <div className="px-5 py-4 space-y-4">
            {emp.activityLog.map((log, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                  {i < emp.activityLog.length - 1 && <div className="w-px flex-1 bg-gray-100 mt-1" />}
                </div>
                <div className="pb-3">
                  <p className="text-xs text-gray-700">{log.action}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{log.date} · {log.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page: Devices & Assets ────────────────────────────────────────────────────

function DevicesPage({ devices }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = devices.filter((d) => {
    const matchSearch =
      d.id.toLowerCase().includes(search.toLowerCase()) ||
      d.model.toLowerCase().includes(search.toLowerCase()) ||
      (d.assignedTo && d.assignedTo.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === "All" || d.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: devices.length,
    assigned: devices.filter((d) => d.status === "Assigned").length,
    available: devices.filter((d) => d.status === "Available").length,
    inRepair: devices.filter((d) => d.status === "In Repair").length,
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Devices & Assets</h1>
        <p className="text-sm text-gray-500 mt-0.5">Hardware inventory and assignment tracking</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Devices", value: stats.total, color: "text-gray-900" },
          { label: "Assigned", value: stats.assigned, color: "text-blue-600" },
          { label: "Available", value: stats.available, color: "text-green-600" },
          { label: "In Repair", value: stats.inRepair, color: "text-amber-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">{s.label}</p>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by ID, model or assignee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          {["All", "Assigned", "Available", "In Repair"].map((o) => (
            <option key={o}>{o === "All" ? "All Statuses" : o}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {["Asset ID", "Type / Model", "Specs", "OS", "Assigned To", "Location", "Warranty", "Status"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((dev) => (
              <tr key={dev.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">{dev.id}</span>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900">{dev.brand} {dev.model}</p>
                  <p className="text-xs text-gray-500">{dev.type}</p>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{dev.specs}</td>
                <td className="px-4 py-3 text-xs text-gray-600">{dev.os}</td>
                <td className="px-4 py-3">
                  {dev.assignedTo ? (
                    <span className="text-sm text-gray-700">{dev.assignedTo}</span>
                  ) : (
                    <span className="text-xs text-gray-400 italic">Unassigned</span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{dev.location}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{dev.warranty}</td>
                <td className="px-4 py-3"><StatusBadge status={dev.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Page: Documentation ──────────────────────────────────────────────────────

function Documentation() {
  const [openSection, setOpenSection] = useState("m365");

  const sections = [
    {
      id: "m365",
      title: "Microsoft 365 Account Setup",
      icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18",
      category: "Access",
      content: [
        { step: "1", title: "Create Azure AD Account", detail: "Log into Microsoft Admin Centre (admin.microsoft.com) → Users → Add User. Enter employee full name, set username to firstname.lastname@company.com, assign Business Standard licence." },
        { step: "2", title: "Assign Licences", detail: "Navigate to Active Users → Select user → Licences and Apps. Enable Microsoft 365 Business Standard. Add any additional licences such as Power BI Pro or Visio if required by department." },
        { step: "3", title: "Configure MFA", detail: "Under Azure Active Directory → Security → MFA, enforce MFA for the new account. Send the employee their temporary password via a secure channel." },
        { step: "4", title: "Set Up Security Groups", detail: "Add user to the relevant department security group and any shared mailbox groups. This ensures correct SharePoint site access, Teams channels and shared resources." },
      ],
    },
    {
      id: "email",
      title: "Email Mailbox Configuration",
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      category: "Access",
      content: [
        { step: "1", title: "Verify Mailbox Provisioning", detail: "After account creation, allow up to 30 minutes for the Exchange Online mailbox to provision. Verify in Exchange Admin Centre → Recipients → Mailboxes." },
        { step: "2", title: "Configure Email Signature", detail: "Apply company email signature template using the Mail Flow rule in Exchange Admin Centre, or guide employee to Settings → Mail → Compose and reply in Outlook on the web." },
        { step: "3", title: "Set Up Outlook Profile", detail: "On the assigned device, open Outlook. Enter the employee email address and credentials. Outlook will auto-discover and configure the Exchange account via AutoDiscover." },
      ],
    },
    {
      id: "device",
      title: "Laptop / Device Setup",
      icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      category: "Hardware",
      content: [
        { step: "1", title: "Retrieve Device from Inventory", detail: "Check the asset register in OnboardIQ Devices page for an available device. Update the device status to Assigned and log the employee name and start date." },
        { step: "2", title: "Enrol in Microsoft Intune", detail: "Power on the device. At the Windows OOBE, sign in with the employee's M365 account. The device will auto-enrol in Intune if the Intune auto-enrolment policy is configured. Verify enrolment in Intune Admin Centre." },
        { step: "3", title: "Apply Device Configuration Profile", detail: "In Intune → Devices → Configuration Profiles, confirm the Standard Windows 11 Policy has been applied. This includes BitLocker encryption, screensaver timeout, Windows Update settings and security baselines." },
        { step: "4", title: "Enable BitLocker Encryption", detail: "Confirm BitLocker is active via Settings → Privacy & Security → Device Encryption. The recovery key will be backed up to Azure AD automatically via Intune policy." },
      ],
    },
    {
      id: "software",
      title: "Software Installation",
      icon: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4",
      category: "Software",
      content: [
        { step: "1", title: "Microsoft 365 Apps", detail: "Microsoft 365 Apps (Word, Excel, PowerPoint, Teams, Outlook) will be deployed via Intune. Verify apps are installed after device enrolment by checking the Company Portal app." },
        { step: "2", title: "Department Software", detail: "Deploy department-specific applications via Intune App Management or manually install. Engineering: VS Code, Docker Desktop, Git. Marketing: Adobe Creative Cloud, Canva Desktop. Finance: SAP, Power BI Desktop." },
        { step: "3", title: "VPN Client", detail: "Install the company VPN client (GlobalProtect or equivalent). Configure with the company VPN gateway address. Test connectivity by connecting and accessing an internal resource." },
        { step: "4", title: "Verify Company Portal", detail: "Open the Company Portal app on the device. Confirm all required applications show as Installed. If any show as Required but not installed, trigger a device sync in Intune." },
      ],
    },
    {
      id: "security",
      title: "Security Policy & Compliance",
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      category: "Security",
      content: [
        { step: "1", title: "Security Awareness Training", detail: "Share the link to the Security Awareness Training module via email. Employee must complete the training and pass the quiz before onboarding can be marked complete." },
        { step: "2", title: "Acceptable Use Policy", detail: "Share the IT Acceptable Use Policy document. Employee must read, sign and return the form digitally via DocuSign or the HR portal." },
        { step: "3", title: "Password Policy", detail: "Inform employee of password requirements: minimum 12 characters, uppercase, number and symbol. Passwords must not be reused. Recommend using the Microsoft Authenticator app for MFA." },
        { step: "4", title: "Confirm Compliance", detail: "Verify in Intune → Devices that the device shows as Compliant. If not compliant, review the compliance policy report for the specific failure reason." },
      ],
    },
  ];

  const activeSection = sections.find((s) => s.id === openSection);

  const categoryColor = {
    Access: "bg-blue-50 text-blue-700",
    Hardware: "bg-amber-50 text-amber-700",
    Software: "bg-violet-50 text-violet-700",
    Security: "bg-red-50 text-red-700",
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Documentation & Procedures</h1>
        <p className="text-sm text-gray-500 mt-0.5">Standard IT onboarding procedures and checklists</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Section nav */}
        <div className="bg-white rounded-xl border border-gray-200 p-3 space-y-1 h-fit">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setOpenSection(s.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-all
                ${openSection === s.id ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
              </svg>
              <span className="leading-snug">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        {activeSection && (
          <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d={activeSection.icon} />
              </svg>
              <div>
                <h2 className="text-base font-semibold text-gray-900">{activeSection.title}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColor[activeSection.category]}`}>
                  {activeSection.category}
                </span>
              </div>
            </div>
            <div className="px-6 py-5 space-y-5">
              {activeSection.content.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employees, setEmployees] = useState(initialEmployees);

  return (
    <div className="layout h-screen bg-gray-50 font-sans">
      <Sidebar page={page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>IT Support</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium capitalize">{page === "detail" ? "Employee Detail" : page === "docs" ? "Documentation" : page}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-gray-500 hover:text-gray-800 flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">1</span>
            </button>
            <div className="flex items-center gap-2 border-l border-gray-200 pl-3">
              <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">IT</div>
              <div className="text-xs">
                <p className="font-medium text-gray-800">IT Admin</p>
                <p className="text-gray-400">it.admin@company.com</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {page === "dashboard" && (
            <Dashboard employees={employees} setPage={setPage} setSelectedEmployee={setSelectedEmployee} />
          )}
          {page === "requests" && (
            <OnboardingRequests employees={employees} setPage={setPage} setSelectedEmployee={setSelectedEmployee} />
          )}
          {page === "detail" && (
            <EmployeeDetail
              employees={employees}
              setEmployees={setEmployees}
              employeeId={selectedEmployee}
              setPage={setPage}
            />
          )}
          {page === "devices" && <DevicesPage devices={devices} />}
          {page === "docs" && <Documentation />}
        </main>
      </div>
    </div>
  );
}
