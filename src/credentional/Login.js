import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
    ComposedChart,
    Area,
    Line,
    CartesianGrid,
} from "recharts";
import Sidebar from "../constants/Sidebar";

const statCards = [
    { label: "Total Ministries Reporting", value: 52, color: "blue" },
    { label: "Total Departments Reporting", value: 52, color: "yellow" },
    { label: "Pending QPR Submissions", value: 12, color: "purple" },
    { label: "Submitted QPRs", value: 40, color: "gold" },
];

// Updated Quarter-wise Data with Submitted, Pending, and Total
const quarterData = [
    { 
        quarter: "Q1", 
        submitted: 35, 
        pending: 17, 
        total: 52 
    },
    { 
        quarter: "Q2", 
        submitted: 42, 
        pending: 10, 
        total: 52 
    },
    { 
        quarter: "Q3", 
        submitted: 28, 
        pending: 24, 
        total: 52 
    },
    { 
        quarter: "Q4", 
        submitted: 48, 
        pending: 4, 
        total: 52 
    },
];

// Ministry-wise Progress
const ministryProgress = [
    { label: "Finance", value: 92, color: "#ef4444" },
    { label: "Health", value: 88, color: "#9333ea" },
    { label: "Education", value: 80, color: "#2563eb" },
    { label: "Agriculture", value: 84, color: "#16a34a" },
    { label: "Transport", value: 95, color: "#172554" },
];

// Department-wise Dataset Progress (Pie)
const departmentPieData = [
    { name: "Finance Dept", value: 25, color: "#2563eb" },
    { name: "Health Dept", value: 31, color: "#16a34a" },
    { name: "Education Dept", value: 7, color: "#d97706" },
    { name: "Agriculture Dept", value: 24, color: "#dc2626" },
    { name: "Transport Dept", value: 13, color: "#7c3aed" },
];

// Indicator Performance Data
const indicatorData = [
    { 
        indicator: "GDP Growth", 
        target: 80, 
        achieved: 72, 
        gap: 8 
    },
    { 
        indicator: "Inflation Rate", 
        target: 60, 
        achieved: 55, 
        gap: 5 
    },
    { 
        indicator: "Employment Rate", 
        target: 90, 
        achieved: 78, 
        gap: 12 
    },
    { 
        indicator: "Export Growth", 
        target: 70, 
        achieved: 65, 
        gap: 5 
    },
    { 
        indicator: "Investment", 
        target: 85, 
        achieved: 82, 
        gap: 3 
    },
];

// System Performance Data
const performanceData = [
    { time: "00:00", response: 130, traffic: 60 },
    { time: "04:00", response: 110, traffic: 90 },
    { time: "08:00", response: 140, traffic: 130 },
    { time: "12:00", response: 220, traffic: 260 },
    { time: "16:00", response: 300, traffic: 330 },
    { time: "20:00", response: 260, traffic: 360 },
    { time: "23:59", response: 200, traffic: 300 },
];

// Reports Data
const reports = [
    {
        type: "pdf",
        title: "QPR Summary Report — Q1 FY 2025-26",
        subtitle: "All Ministries · National Level",
    },
    {
        type: "xls",
        title: "QPR Summary Report — Q2 FY 2025-26",
        subtitle: "All Ministries · National Level",
    },
];

export default function Dashboard() {
    return (
        <main className="dashboard">
            <Sidebar />
            
            <div className="dashboard-content">
                {/* Stat Cards */}
                <div className="stat-cards">
                    {statCards.map((card) => (
                        <div key={card.label} className={`stat-card stat-${card.color}`}>
                            <div className="stat-info">
                                <p className="stat-label">{card.label}</p>
                                <p className="stat-value">{card.value}</p>
                            </div>
                            <div className="stat-icon">
                                {card.label.includes("Pending") ? "⏳" : 
                                 card.label.includes("Submitted") ? "✅" : "📋"}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Row 1: Quarter-wise Submission Status (Stacked Bar) */}
                <div className="dashboard-row">
                    <div className="dashboard-card">
                        <h3 className="card-title">Quarter-wise Submission Status</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={quarterData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="quarter" 
                                    tick={{ fontSize: 12, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false} 
                                />
                                <YAxis 
                                    tick={{ fontSize: 11, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false}
                                />
                                <Tooltip 
                                    formatter={(value, name) => [`${value} Submissions`, name]}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                />
                                <Legend />
                                <Bar 
                                    dataKey="submitted" 
                                    name="Submitted" 
                                    stackId="a" 
                                    fill="#16a34a" 
                                    radius={[0, 0, 0, 0]}
                                    barSize={40}
                                    label={{ 
                                        position: "inside", 
                                        fill: "white", 
                                        fontSize: 11, 
                                        formatter: (v) => v > 0 ? v : "" 
                                    }}
                                />
                                <Bar 
                                    dataKey="pending" 
                                    name="Pending" 
                                    stackId="a" 
                                    fill="#ef4444" 
                                    radius={[4, 4, 0, 0]}
                                    barSize={40}
                                    label={{ 
                                        position: "inside", 
                                        fill: "white", 
                                        fontSize: 11, 
                                        formatter: (v) => v > 0 ? v : "" 
                                    }}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'center', 
                            gap: '30px', 
                            marginTop: '10px',
                            fontSize: '12px',
                            color: '#6b7280'
                        }}>
                            <span>✅ Submitted: <strong style={{ color: '#16a34a' }}>Total</strong></span>
                            <span>⏳ Pending: <strong style={{ color: '#ef4444' }}>Remaining</strong></span>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <h3 className="card-title">Ministry-wise Dataset Progress</h3>
                        <div className="progress-list">
                            {ministryProgress.map((item) => (
                                <div key={item.label} className="progress-item">
                                    <p className="progress-label">{item.label}</p>
                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${item.value}%`, backgroundColor: item.color }}
                                        />
                                    </div>
                                    <span style={{ 
                                        fontSize: '12px', 
                                        fontWeight: '600', 
                                        color: '#334155', 
                                        minWidth: '36px' 
                                    }}>
                                        {item.value}%
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Row 2: Department-wise + Indicator Performance */}
                <div className="dashboard-row">
                    <div className="dashboard-card">
                        <h3 className="card-title">Department-wise Dataset Progress</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={departmentPieData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    label={({ name, value }) => `${name}: ${value}%`}
                                    labelLine={false}
                                >
                                    {departmentPieData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    formatter={(value) => `${value}%`}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                />
                                <Legend 
                                    layout="vertical" 
                                    verticalAlign="middle" 
                                    align="right"
                                    iconType="circle"
                                    wrapperStyle={{ fontSize: '11px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="dashboard-card">
                        <h3 className="card-title">Indicator Performance</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <ComposedChart data={indicatorData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="indicator" 
                                    tick={{ fontSize: 10, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false} 
                                />
                                <YAxis 
                                    tick={{ fontSize: 10, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false}
                                    domain={[0, 100]}
                                />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                />
                                <Legend />
                                <Bar
                                    dataKey="target"
                                    name="Target"
                                    fill="#3b82f6"
                                    radius={[4, 4, 0, 0]}
                                    barSize={20}
                                />
                                <Bar
                                    dataKey="achieved"
                                    name="Achieved"
                                    fill="#16a34a"
                                    radius={[4, 4, 0, 0]}
                                    barSize={20}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="gap"
                                    name="Gap"
                                    stroke="#ef4444"
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Row 3: System Performance (Area + Line) */}
                <div className="dashboard-row" style={{ marginBottom: '24px' }}>
                    <div className="dashboard-card" style={{ gridColumn: '1 / -1' }}>
                        <h3 className="card-title">System Performance Metrics</h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <ComposedChart data={performanceData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="time" 
                                    tick={{ fontSize: 10, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false} 
                                />
                                <YAxis 
                                    tick={{ fontSize: 10, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false}
                                    yAxisId="left"
                                />
                                <YAxis 
                                    tick={{ fontSize: 10, fill: "#6b7280" }} 
                                    axisLine={false} 
                                    tickLine={false}
                                    yAxisId="right"
                                    orientation="right"
                                />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
                                />
                                <Legend 
                                    verticalAlign="top" 
                                    height={36}
                                    iconType="circle"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="response"
                                    name="Response Time (ms)"
                                    stroke="#3b82f6"
                                    fill="#dbeafe"
                                    strokeWidth={2}
                                    yAxisId="left"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="traffic"
                                    name="Traffic (req/s)"
                                    stroke="#16a34a"
                                    strokeDasharray="5 5"
                                    dot={{ r: 4 }}
                                    strokeWidth={2}
                                    yAxisId="right"
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Report Download Section */}
                <div className="dashboard-card report-card">
                    <h3 className="card-title">📄 Report Download</h3>
                    <p className="report-subtitle">Export analytical reports in your preferred format</p>
                    <div className="report-list">
                        {reports.map((report, idx) => (
                            <div key={idx} className="report-item">
                                <span className={`report-icon report-${report.type}`}>
                                    {report.type === "pdf" ? "PDF" : "XLS"}
                                </span>
                                <div className="report-text">
                                    <p className="report-title">{report.title}</p>
                                    <p className="report-sub">{report.subtitle}</p>
                                </div>
                                <span className="report-download">⬇️</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}