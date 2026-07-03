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
import { 
    FaBuilding, 
    FaUniversity, 
    FaClock, 
    FaCheckCircle,
    FaFilePdf,
    FaFileExcel,
    FaDownload,
    FaChartBar,
    FaChartPie,
    FaFileAlt,
    FaLandmark
} from 'react-icons/fa';
import Footer from "../constants/Footer";

/* ---- Stat Cards: Total Ministries / Departments / Pending / Submitted ---- */
const statCards = [
    { label: "Total Ministries Reporting", value: 52, color: "blue", icon: FaBuilding },
    { label: "Total Departments Reporting", value: 52, color: "yellow", icon: FaLandmark },
    { label: "Pending QPR Submissions", value: 52, color: "purple", icon: FaClock },
    { label: "Submitted QPRs", value: 52, color: "gold", icon: FaCheckCircle },
];

/* ---- Quarter-wise Submission Status ---- */
const quarterData = [
    { quarter: "Q1 FY25-26", submitted: 38, pending: 14 },
    { quarter: "Q2 FY25-26", submitted: 45, pending: 7 },
    { quarter: "Q3 FY25-26", submitted: 41, pending: 11 },
    { quarter: "Q4 FY25-26", submitted: 49, pending: 3 },
];

/* ---- Ministry-wise Dataset Progress ---- */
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


/* ---- Indicator Performance Charts (Target vs Achieved, quarter-wise) ---- */
const indicatorPerformanceData = [
    { quarter: "Q1 FY25-26", target: 100, achieved: 72 },
    { quarter: "Q2 FY25-26", target: 100, achieved: 81 },
    { quarter: "Q3 FY25-26", target: 100, achieved: 88 },
    { quarter: "Q4 FY25-26", target: 100, achieved: 94 },
];

/* ---- Report Download Section ---- */
const reports = [
    {
        type: "pdf",
        title: "QPR Summary Report — Q1 FY 2025-26",
        subtitle: "All Ministries · National Level · PDF",
        icon: FaFilePdf
    },
    {
        type: "xls",
        title: "QPR Summary Report — Q1 FY 2025-26",
        subtitle: "All Ministries · National Level · Excel",
        icon: FaFileExcel
    },
];

export default function Dashboard() {
    return (
        <main className="dashboard">

            <Sidebar />

            <div className="dashboard-content">
                {/* Total Ministries Reporting / Total Departments Reporting /
                    Pending QPR Submissions / Submitted QPRs */}
                <div className="stat-cards">
                    {statCards.map((card) => {
                        const IconComponent = card.icon;
                        return (
                            <div key={card.label} className={`stat-card stat-${card.color}`}>
                                <div className="stat-info">
                                    <p className="stat-label">{card.label}</p>
                                    <p className="stat-value">{card.value}</p>
                                </div>
                                <div className="stat-icon">
                                    <IconComponent />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Row 1: Quarter-wise Submission Status + Ministry-wise Dataset Progress */}
                <div className="dashboard-row">
                    <div className="dashboard-card">
                        <h3 className="card-title">
                            Quarter-wise Submission Status
                        </h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={quarterData} margin={{ top: 20, right: 10, left: 0, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="quarter"
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "Quarter", position: "insideBottom", offset: -5, fontSize: 11, fill: "#6b7280" }}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "No. of QPRs", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280" }}
                                />
                                <Tooltip />
                                <Legend />
                                <Bar
                                    dataKey="submitted"
                                    name="Submitted"
                                    fill="#38bdf8"
                                    radius={[3, 3, 0, 0]}
                                    label={{ position: "top", fontSize: 10 }}
                                />
                                <Bar
                                    dataKey="pending"
                                    name="Pending"
                                    fill="#f97316"
                                    radius={[3, 3, 0, 0]}
                                    label={{ position: "top", fontSize: 10 }}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="dashboard-card">
                        <h3 className="card-title">
                            Ministry-wise Dataset Progress
                        </h3>
                        <div className="progress-list">
                            {ministryProgress.map((item) => (
                                <div key={item.label} className="progress-item">
                                    <p className="progress-label">
                                        {item.label} <span className="progress-value">{item.value}%</span>
                                    </p>
                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${item.value}%`, backgroundColor: item.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Row 2: Department-wise Dataset Progress + Indicator Performance Charts */}
                <div className="dashboard-row">
                    <div className="dashboard-card">
                        <h3 className="card-title">
                            Department-wise Dataset Progress
                        </h3>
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
                        <h3 className="card-title">
                            Indicator Performance Charts
                        </h3>
                        <ResponsiveContainer width="100%" height={280}>
                            <ComposedChart data={indicatorPerformanceData} margin={{ top: 20, right: 10, left: 0, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="quarter"
                                    tick={{ fontSize: 10, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "Quarter", position: "insideBottom", offset: -5, fontSize: 11, fill: "#6b7280" }}
                                />
                                <YAxis
                                    tick={{ fontSize: 10, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    tickFormatter={(v) => `${v}%`}
                                    label={{ value: "Performance Score (%)", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280" }}
                                />
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Legend />
                                <Area
                                    type="monotone"
                                    dataKey="achieved"
                                    name="Achieved (%)"
                                    stroke="#2563eb"
                                    fill="#dbeafe"
                                    strokeWidth={2}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="target"
                                    name="Target (%)"
                                    stroke="#16a34a"
                                    strokeDasharray="4 4"
                                    dot={false}
                                    strokeWidth={2}
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Report Download Section */}
                <div className="dashboard-card report-card">
                    <h3 className="card-title">
                        Report Download
                    </h3>
                    <p className="report-subtitle">Export analytical reports in your preferred format</p>
                    <div className="report-list">
                        {reports.map((report, idx) => {
                            const IconComponent = report.icon;
                            return (
                                <div key={idx} className="report-item">
                                    <span className={`report-icon report-${report.type}`}>
                                        <IconComponent />
                                    </span>
                                    <div className="report-text">
                                        <p className="report-title">{report.title}</p>
                                        <p className="report-sub">{report.subtitle}</p>
                                    </div>
                                    <span className="report-download">
                                        <FaDownload />
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
}