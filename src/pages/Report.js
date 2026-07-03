import React, { useState } from "react";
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
    AreaChart,
    Area,
    CartesianGrid,
} from "recharts";
import {
    FiFileText,
    FiFile,
    FiChevronRight,
    FiBarChart2,
    FiPieChart,
    FiTrendingUp,
    FiLayers,
        FiDownload,  // Add this for download icon
    FiPrinter,   // Add this for print icon
} from "react-icons/fi";
import Sidebar from "../constants/Sidebar";


/* ---- Filter master data ---- */
const financialYears = ["2023-24", "2024-25", "2025-26"];
const quarters = ["Q1", "Q2", "Q3", "Q4"];
const ministries = ["Ministry of Finance", "Ministry of Health", "Ministry of Education", "Ministry of Agriculture", "Ministry of Commerce"];
const datasets = ["IIP", "IIP_ELE", "Fiscal Deficit Dataset", "Health Statistics Dataset"];
const statuses = ["On Track", "Moderate", "Needs Attention", "At Risk"];

/* ---- Report view tabs — FR-ETL-11 to FR-ETL-14 ---- */
const reportTabs = [
    { key: "ministry", label: "Ministry-wise Reports", icon: <FiBarChart2 /> },
    { key: "department", label: "Department-wise Reports", icon: <FiLayers /> },
    { key: "product", label: "Product-wise Reports", icon: <FiPieChart /> },
    { key: "aggregate", label: "Aggregate Reports", icon: <FiTrendingUp /> },
];

/* ---- Submission Status by Ministry (bar) — X: Ministry, Y: Submission Rate (%) ---- */
const submissionData = [
    { name: "Finance", submissionRate: 94 },
    { name: "Agriculture", submissionRate: 78 },
    { name: "Health", submissionRate: 62 },
    { name: "Education", submissionRate: 41 },
    { name: "Commerce", submissionRate: 71 },
];

/* ---- Department-wise Progress (pie) — FR-DM-01 Master Repository of Departments ---- */
const departmentPieData = [
    { name: "Dept of Revenue", value: 24.9, color: "#2563eb" },
    { name: "Dept of Economic Affairs", value: 31.1, color: "#16a34a" },
    { name: "Dept of Agriculture", value: 7.3, color: "#d97706" },
    { name: "Dept of Health", value: 24.3, color: "#dc2626" },
    { name: "Dept of Education", value: 12.4, color: "#7c3aed" },
];

/* ---- Product-wise Performance (bar) — X: Dataset, Y: Performance Score (%) — FR-DM-02 Dataset Repository ---- */
const productData = [
    { name: "IIP", performanceScore: 92 },
    { name: "IIP_ELE", performanceScore: 85 },
    { name: "Fiscal Deficit", performanceScore: 76 },
    { name: "Health Statistics", performanceScore: 63 },
];

/* ---- Quarterly Trend (area) — X: Quarter, Y: National Completion (%) — FR-ETL-07 historical records ---- */
const trendData = [
    { quarter: "Q2 FY24-25", completion: 66.3, submitted: 270, pending: 55 },
    { quarter: "Q3 FY24-25", completion: 72.0, submitted: 298, pending: 41 },
    { quarter: "Q4 FY24-25", completion: 78.8, submitted: 312, pending: 28 },
    { quarter: "Q1 FY25-26", completion: 82.2, submitted: 176, pending: 38 },
];

/* ---- Ministry summary table + nested department drill-down
       (taken from the uploaded reports_analytics HTML dataset) — FR-ETL-05, FR-ETL-16 ---- */
const ministryTable = [
    {
        id: "01", ministry: "Ministry of Finance", datasets: 48, submitted: 45, pending: 3, completion: 94, status: "On Track",
        depts: [
            { name: "Department of Revenue", submitted: 18, pending: 1, pct: 95 },
            { name: "Department of Economic Affairs", submitted: 13, pending: 1, pct: 93 },
            { name: "Department of Financial Services", submitted: 8, pending: 1, pct: 89 },
            { name: "Department of Expenditure", submitted: 4, pending: 2, pct: 67 },
        ],
    },
    {
        id: "02", ministry: "Ministry of Agriculture", datasets: 62, submitted: 48, pending: 14, completion: 78, status: "Moderate",
        depts: [
            { name: "Department of Agriculture & Farmers Welfare", submitted: 31, pending: 6, pct: 84 },
            { name: "Department of Agricultural Research", submitted: 17, pending: 8, pct: 68 },
        ],
    },
    {
        id: "03", ministry: "Ministry of Health", datasets: 55, submitted: 34, pending: 21, completion: 62, status: "Needs Attention",
        depts: [
            { name: "Department of Health & Family Welfare", submitted: 22, pending: 11, pct: 67 },
            { name: "Department of Health Research", submitted: 12, pending: 10, pct: 55 },
        ],
    },
    {
        id: "04", ministry: "Ministry of Education", datasets: 38, submitted: 16, pending: 22, completion: 41, status: "At Risk",
        depts: [
            { name: "Department of School Education & Literacy", submitted: 10, pending: 14, pct: 42 },
            { name: "Department of Higher Education", submitted: 6, pending: 8, pct: 43 },
        ],
    },
    {
        id: "05", ministry: "Ministry of Commerce", datasets: 41, submitted: 29, pending: 12, completion: 71, status: "Moderate",
        depts: [
            { name: "Department of Commerce", submitted: 19, pending: 7, pct: 73 },
            { name: "Department for Promotion of Industry & Internal Trade", submitted: 10, pending: 5, pct: 67 },
        ],
    },
];

const statusClassMap = {
    "On Track": "ontrack",
    "Moderate": "moderate",
    "Needs Attention": "needsattention",
    "At Risk": "atrisk",
};

const deptStatusClass = (pct) => (pct >= 85 ? "ontrack" : pct >= 60 ? "moderate" : "atrisk");

export default function ReportsAnalytics() {
    const [activeTab, setActiveTab] = useState("ministry");
    const [financialYear, setFinancialYear] = useState("");
    const [quarter, setQuarter] = useState("Q2");
    const [ministry, setMinistry] = useState("");
    const [dataset, setDataset] = useState("");
    const [status, setStatus] = useState("");
    const [drillDownRow, setDrillDownRow] = useState(null);

    const filteredTable = ministryTable.filter((row) => {
        const matchesMinistry = ministry ? row.ministry === ministry : true;
        const matchesStatus = status ? row.status === status : true;
        return matchesMinistry && matchesStatus;
    });

    const handleExportPDF = (row) => {
        // FR-ETL-09: generate analytical report in PDF format
        console.log("Exporting PDF for", row ? row.ministry : "full report");
    };

    const handleExportExcel = (row) => {
        // FR-ETL-10: generate analytical report in Excel format
        console.log("Exporting Excel for", row ? row.ministry : "full report");
    };

    const handleDrillDown = (row) => {
        // FR-ETL-16: drill-down from Ministry level to Department level datasets
        setDrillDownRow(drillDownRow === row.id ? null : row.id);
    };

    return (
         <main className="dashboard">
            <Sidebar />

            <div className="rpt-content dashboard-content">
                {/* Header */}
                <div className="rpt-header">
                    <div>
                        <h1>
                            Reports &amp; Analytics{" "}
                            <span className="rpt-header-tag">
                                ({quarter || "Q_"} · FY {financialYear || "2025-26"})
                            </span>
                        </h1>
                        <p>Generate and analyze QPR reports with visualizations and drill-down capabilities as per FR-ETL-15</p>
                    </div>
                    <div className="rpt-export-buttons">
                        <button className="rpt-export-btn pdf" onClick={() => handleExportPDF(null)}>
                            <FiFileText /> Export PDF
                        </button>
                        <button className="rpt-export-btn xls" onClick={() => handleExportExcel(null)}>
                            <FiFile /> Export Excel
                        </button>
                    </div>
                </div>

                {/* Report Filters */}
                <div className="rpt-filter-card">
                    <h3>Report Filters</h3>
                    <div className="rpt-filter-row">
                        <select value={financialYear} onChange={(e) => setFinancialYear(e.target.value)}>
                            <option value="">Financial Year — FR-DM-06</option>
                            {financialYears.map((fy) => <option key={fy} value={fy}>{fy}</option>)}
                        </select>
                        <select value={quarter} onChange={(e) => setQuarter(e.target.value)}>
                            <option value="">Quarter — FR-DM-06</option>
                            {quarters.map((q) => <option key={q} value={q}>{q}</option>)}
                        </select>
                        <select value={ministry} onChange={(e) => setMinistry(e.target.value)}>
                            <option value="">Ministry — FR-DM-01</option>
                            {ministries.map((m) => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <select value={dataset} onChange={(e) => setDataset(e.target.value)}>
                            <option value="">Dataset — FR-DM-02</option>
                            {datasets.map((ds) => <option key={ds} value={ds}>{ds}</option>)}
                        </select>
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Status</option>
                            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                {/* Report type tabs — Ministry-wise / Department-wise / Product-wise / Aggregate */}
                <div className="rpt-tabs">
                    {reportTabs.map((tab) => (
                        <button
                            key={tab.key}
                            className={`rpt-tab ${activeTab === tab.key ? "active" : ""}`}
                            onClick={() => setActiveTab(tab.key)}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Dashboard Visualizations — FR-ETL-15 */}
                <div className="rpt-grid">
                    <div className="rpt-card">
                        <h3>Ministry-wise Submission Status</h3>
                        <ResponsiveContainer width="100%" height={270}>
                            <BarChart data={submissionData} margin={{ top: 20, right: 10, left: 0, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "Ministry", position: "insideBottom", offset: -5, fontSize: 11, fill: "#6b7280" }}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    tickFormatter={(v) => `${v}%`}
                                    label={{ value: "Dataset Submission Rate (%)", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280" }}
                                />
                                <Tooltip formatter={(v) => [`${v}%`, "Submission Rate"]} />
                                <Bar dataKey="submissionRate" name="Submission Rate" fill="#38bdf8" radius={[3, 3, 0, 0]} label={{ position: "top", fontSize: 10, formatter: (v) => `${v}%` }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="rpt-card">
                        <h3>Department-wise Dataset Progress</h3>
                        <ResponsiveContainer width="100%" height={270}>
                            <PieChart>
                                <Pie data={departmentPieData} dataKey="value" nameKey="name" cx="40%" cy="50%" outerRadius={90} label={({ value }) => `${value}%`}>
                                    {departmentPieData.map((entry) => (
                                        <Cell key={entry.name} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Legend layout="vertical" verticalAlign="middle" align="right" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="rpt-card">
                        <h3>Product-wise (Dataset) Performance</h3>
                        <ResponsiveContainer width="100%" height={270}>
                            <BarChart data={productData} margin={{ top: 20, right: 10, left: 0, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "Dataset / Product", position: "insideBottom", offset: -5, fontSize: 11, fill: "#6b7280" }}
                                />
                                <YAxis
                                    tick={{ fontSize: 11, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    tickFormatter={(v) => `${v}%`}
                                    label={{ value: "Indicator Performance Score (%)", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280" }}
                                />
                                <Tooltip formatter={(v) => [`${v}%`, "Performance Score"]} />
                                <Bar dataKey="performanceScore" name="Performance Score" fill="#38bdf8" radius={[3, 3, 0, 0]} label={{ position: "top", fontSize: 10, formatter: (v) => `${v}%` }} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="rpt-card">
                        <h3>Quarterly Trend</h3>
                        <ResponsiveContainer width="100%" height={270}>
                            <AreaChart data={trendData} margin={{ top: 20, right: 10, left: 0, bottom: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="quarter"
                                    tick={{ fontSize: 10, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    label={{ value: "Quarter (FY)", position: "insideBottom", offset: -5, fontSize: 11, fill: "#6b7280" }}
                                />
                                <YAxis
                                    tick={{ fontSize: 10, fill: "#6b7280" }}
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[0, 100]}
                                    tickFormatter={(v) => `${v}%`}
                                    label={{ value: "National Aggregate Completion (%)", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6b7280" }}
                                />
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Legend />
                                <Area type="monotone" dataKey="completion" name="National Completion (%)" stroke="#2563eb" fill="#bfdbfe" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Ministry-wise summary + Export + Drill-down — FR-ETL-16 */}
                <div className="rpt-table-card">
                    <table className="rpt-table table table-striped">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Ministry — FR-DM-01</th>
                                <th>Datasets — FR-DM-02</th>
                                <th>Submitted — FR-DA-01</th>
                                <th>Pending — FR-DA-04</th>
                                <th>Completion %</th>
                                <th>Status — FR-DA-08</th>
                                <th>Export (FR-ETL-09/10)</th>
                                <th>Drill-down (FR-ETL-16)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTable.map((row) => (
                                <React.Fragment key={row.id}>
                                    <tr className={drillDownRow === row.id ? "rpt-row-drilled" : ""}>
                                        <td className="rpt-muted">{row.id}</td>
                                        <td className="rpt-strong">{row.ministry}</td>
                                        <td>{row.datasets}</td>
                                        <td className="rpt-green">{row.submitted}</td>
                                        <td className="rpt-orange">{row.pending}</td>
                                        <td>
                                            <div className="rpt-completion">
                                                <div className="rpt-progress-track">
                                                    <div className="rpt-progress-fill" style={{ width: `${row.completion}%` }} />
                                                </div>
                                                <span>{row.completion}%</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`rpt-status-badge ${statusClassMap[row.status]}`}>
                                                {row.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td>
    <div className="rpt-export-cell">
        <button className="rpt-mini-btn pdf" onClick={() => handleExportPDF(row)}>
            <FiFileText size={14} /> PDF
        </button>
        <button className="rpt-mini-btn xls" onClick={() => handleExportExcel(row)}>
            <FiFile size={14} /> XLS
        </button>
    </div>
</td>
                                        <td>
                                            <button className="rpt-drilldown-btn" onClick={() => handleDrillDown(row)}>
                                                {drillDownRow === row.id ? "Collapse" : "Drill down"} <FiChevronRight className={drillDownRow === row.id ? "rpt-chevron-open" : ""} />
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Department-level breakdown table — FR-ETL-16 drill-down */}
                                    {drillDownRow === row.id && (
                                        <tr className="rpt-drilldown-row">
                                            <td colSpan={9}>
                                                <div className="rpt-drill-inner">
                                                    <div className="rpt-drill-title">
                                                        Department-level dataset breakdown — {row.ministry} (FR-ETL-16)
                                                    </div>
                                                    <table className="rpt-drill-table">
                                                        <thead>
                                                            <tr>
                                                                <th>Department — FR-DM-01</th>
                                                                <th>Datasets Submitted — FR-DA-01</th>
                                                                <th>Datasets Pending — FR-DA-04</th>
                                                                <th>Completion %</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {row.depts.map((d) => (
                                                                <tr key={d.name}>
                                                                    <td>{d.name}</td>
                                                                    <td className="rpt-drill-num">{d.submitted} submitted</td>
                                                                    <td className="rpt-drill-num">{d.pending} pending</td>
                                                                    <td>
                                                                        <div className="rpt-completion">
                                                                            <div className="rpt-progress-track">
                                                                                <div
                                                                                    className={`rpt-progress-fill ${deptStatusClass(d.pct)}`}
                                                                                    style={{ width: `${d.pct}%` }}
                                                                                />
                                                                            </div>
                                                                            <span>{d.pct}%</span>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                    <div className="rpt-table-footer">
                        <span>Showing {filteredTable.length} ministries · sorted by completion rate (FR-ETL-05)</span>
                        <span>Historical quarterly records retained for trend comparison (FR-ETL-07)</span>
                    </div>
                </div>
            </div>
        </main>
    );
}