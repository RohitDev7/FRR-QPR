import React, { useState, useRef, useMemo, useEffect } from "react";
import Sidebar from "../constants/Sidebar";
import upload_icon from "../asesst/upload.svg"

/* ---- Master data (would come from Data Modeling APIs: FR-DM-01/02/03) ---- */
const financialYears = ["2023-24", "2024-25", "2025-26"];
const quarters = ["Q1", "Q2", "Q3", "Q4"];

const ministries = ["Ministry of Finance", "Ministry of Health", "Ministry of Education"];

const departmentsByMinistry = {
    "Ministry of Finance": ["Department of Economic Affairs", "Department of Revenue"],
    "Ministry of Health": ["Department of Health & Family Welfare"],
    "Ministry of Education": ["Department of School Education", "Department of Higher Education"],
};

/* Dataset master mapped to Department — FR-DM-02 */
const datasetsByDepartment = {
    "Department of Economic Affairs": ["Index of Industrial Production (IIP)", "Fiscal Deficit Dataset"],
    "Department of Revenue": ["Tax Collection Dataset"],
    "Department of Health & Family Welfare": ["Health Statistics Dataset"],
    "Department of School Education": ["Enrolment Ratio Dataset"],
    "Department of Higher Education": ["Higher Education Statistics Dataset"],
};

/* Indicator master mapped to Dataset — FR-DM-05 */
const indicatorsByDataset = {
    "Index of Industrial Production (IIP)": [
        { name: "General Index (IIP)", unit: "Index" },
        { name: "Mining Sector Index", unit: "Index" },
        { name: "Manufacturing Sector Index", unit: "Index" },
        { name: "Electricity Sector Index", unit: "Index" },
    ],
    "Fiscal Deficit Dataset": [
        { name: "Fiscal Deficit (% of GDP)", unit: "%" },
        { name: "Revenue Deficit (% of GDP)", unit: "%" },
    ],
    "Tax Collection Dataset": [
        { name: "Direct Tax Collection", unit: "₹ Crore" },
        { name: "Indirect Tax Collection", unit: "₹ Crore" },
    ],
    "Health Statistics Dataset": [
        { name: "Institutional Deliveries", unit: "%" },
        { name: "Immunization Coverage", unit: "%" },
    ],
    "Enrolment Ratio Dataset": [
        { name: "Gross Enrolment Ratio", unit: "%" },
        { name: "Dropout Rate", unit: "%" },
    ],
    "Higher Education Statistics Dataset": [
        { name: "Gross Enrolment Ratio (Higher Ed.)", unit: "%" },
    ],
};

/* Deadlines per quarter — FR-DA-04 */
const quarterDeadlines = {
    Q1: "31 Jul",
    Q2: "31 Oct",
    Q3: "31 Jan",
    Q4: "30 Apr",
};

/* Logged-in user context — FR-DA-09 (would come from auth session) */
const currentUser = { name: "Rohit Sharma", role: "Nodal Officer" };

export default function QPRDataEntry() {
    const [financialYear, setFinancialYear] = useState("");
    const [quarter, setQuarter] = useState("");
    const [ministry, setMinistry] = useState("");
    const [department, setDepartment] = useState("");
    const [dataset, setDataset] = useState("");
    const [indicatorRows, setIndicatorRows] = useState([]);
    const [entryMode, setEntryMode] = useState("manual"); // "manual" | "bulk"
    const [uploadedFile, setUploadedFile] = useState(null);
    const [errors, setErrors] = useState({});
    const [statusMessage, setStatusMessage] = useState(null);
    const [duplicateWarning, setDuplicateWarning] = useState(false);
    const fileInputRef = useRef(null);

    /* Reset dependent dropdowns when a parent selection changes */
    const availableDepartments = ministry ? departmentsByMinistry[ministry] || [] : [];
    const availableDatasets = department ? datasetsByDepartment[department] || [] : [];

    useEffect(() => {
        setDepartment("");
        setDataset("");
    }, [ministry]);

    useEffect(() => {
        setDataset("");
    }, [department]);

    /* Load indicators dynamically for the selected dataset — FR-DM-05 */
    useEffect(() => {
        if (dataset && indicatorsByDataset[dataset]) {
            setIndicatorRows(
                indicatorsByDataset[dataset].map((ind, idx) => ({
                    id: idx + 1,
                    name: ind.name,
                    unit: ind.unit,
                    value: "",
                    remarks: "",
                }))
            );
        } else {
            setIndicatorRows([]);
        }
    }, [dataset]);

    /* Fake duplicate-submission check — FR-DT-02 */
    useEffect(() => {
        if (financialYear && quarter && dataset) {
            const alreadySubmitted = financialYear === "2025-26" && quarter === "Q1" &&
                dataset === "Index of Industrial Production (IIP)";
            setDuplicateWarning(alreadySubmitted);
        } else {
            setDuplicateWarning(false);
        }
    }, [financialYear, quarter, dataset]);

    const deadline = quarter ? quarterDeadlines[quarter] : null;

    const handleIndicatorChange = (id, field, val) => {
        setIndicatorRows((prev) =>
            prev.map((row) => (row.id === id ? { ...row, [field]: val } : row))
        );
    };

    const handleFileSelect = (file) => {
        if (!file) return;
        const isValidType = /\.(xlsx|xls)$/i.test(file.name);
        const isValidSize = file.size <= 5 * 1024 * 1024;

        if (!isValidType) {
            setErrors((prev) => ({ ...prev, file: "Only Excel files (.xlsx, .xls) are allowed." }));
            return;
        }
        if (!isValidSize) {
            setErrors((prev) => ({ ...prev, file: "File size must not exceed 5MB." }));
            return;
        }
        setErrors((prev) => ({ ...prev, file: null }));
        setUploadedFile(file);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        handleFileSelect(e.dataTransfer.files?.[0]);
    };

    const validate = () => {
        const newErrors = {};
        if (!financialYear) newErrors.financialYear = "Financial Year is required.";
        if (!quarter) newErrors.quarter = "Quarter is required.";
        if (!ministry) newErrors.ministry = "Ministry is required.";
        if (!department) newErrors.department = "Department is required.";
        if (!dataset) newErrors.dataset = "Dataset selection is required.";

        if (entryMode === "manual") {
            if (indicatorRows.length === 0) {
                newErrors.indicators = "Select a dataset to load its indicators.";
            } else {
                const hasEmptyValue = indicatorRows.some((row) => row.value.trim() === "");
                if (hasEmptyValue) newErrors.indicators = "Please enter a value for every indicator.";
            }
        } else {
            if (!uploadedFile) newErrors.file = "Please upload an Excel file before submitting.";
        }

        setErrors((prev) => ({ ...prev, ...newErrors }));
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        setStatusMessage(null);
        if (duplicateWarning) {
            setStatusMessage({ type: "error", text: "A submission already exists for this Financial Year, Quarter, and Dataset." });
            return;
        }
        if (!validate()) {
            setStatusMessage({ type: "error", text: "Please fix the errors below before submitting." });
            return;
        }
        setStatusMessage({
            type: "success",
            text: `QPR data submitted successfully by ${currentUser.name} on ${new Date().toLocaleDateString("en-IN")}.`,
        });
    };

    const handleSaveDraft = () => {
        setStatusMessage({ type: "info", text: "Draft saved successfully. You can resume later." });
    };

    return (
               <main className="dashboard">
            <Sidebar />

            <div className="qpr-entry-content dashboard-content">
                <div className="qpr-entry-header">
                    <h1>QPR Data Entry Form</h1>
                    <p>Submit Quarterly Progress Report data for your Ministry/Department</p>
                </div>

                {/* Submission deadline / reminder banner — FR-DA-04, FR-DA-05 */}
                {deadline && (
                    <div className="qpr-deadline-banner">
                        Submission deadline for <strong>{quarter} {financialYear || ""}</strong>: <strong>{deadline}</strong>. Please submit before the due date to avoid penalty flags.
                    </div>
                )}

                <div className="qpr-entry-card">
                    {statusMessage && (
                        <div className={`qpr-status qpr-status-${statusMessage.type}`}>
                            {statusMessage.text}
                        </div>
                    )}

                    {duplicateWarning && (
                        <div className="qpr-status qpr-status-error">
                            A submission already exists for this Financial Year, Quarter, and Dataset combination.
                        </div>
                    )}

                    {/* Selection fields */}
                    <div className="qpr-form-grid">
                        <div className="qpr-field">
                            <label>Financial Year</label>
                            <select
                                value={financialYear}
                                onChange={(e) => setFinancialYear(e.target.value)}
                                className={errors.financialYear ? "has-error" : ""}
                            >
                                <option value="">Select Financial Year</option>
                                {financialYears.map((fy) => (
                                    <option key={fy} value={fy}>{fy}</option>
                                ))}
                            </select>
                            {errors.financialYear && <span className="qpr-error-text">{errors.financialYear}</span>}
                        </div>

                        <div className="qpr-field">
                            <label>Quarter</label>
                            <select
                                value={quarter}
                                onChange={(e) => setQuarter(e.target.value)}
                                className={errors.quarter ? "has-error" : ""}
                            >
                                <option value="">Select Quarter</option>
                                {quarters.map((q) => (
                                    <option key={q} value={q}>{q}</option>
                                ))}
                            </select>
                            {errors.quarter && <span className="qpr-error-text">{errors.quarter}</span>}
                        </div>

                        <div className="qpr-field">
                            <label>Ministry</label>
                            <select
                                value={ministry}
                                onChange={(e) => setMinistry(e.target.value)}
                                className={errors.ministry ? "has-error" : ""}
                            >
                                <option value="">Select Ministry</option>
                                {ministries.map((m) => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                            {errors.ministry && <span className="qpr-error-text">{errors.ministry}</span>}
                        </div>

                        <div className="qpr-field">
                            <label>Department</label>
                            <select
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                disabled={!ministry}
                                className={errors.department ? "has-error" : ""}
                            >
                                <option value="">{ministry ? "Select Department" : "Select Ministry first"}</option>
                                {availableDepartments.map((d) => (
                                    <option key={d} value={d}>{d}</option>
                                ))}
                            </select>
                            {errors.department && <span className="qpr-error-text">{errors.department}</span>}
                        </div>

                        <div className="qpr-field">
                            <label>Dataset Selection</label>
                            <select
                                value={dataset}
                                onChange={(e) => setDataset(e.target.value)}
                                disabled={!department}
                                className={errors.dataset ? "has-error" : ""}
                            >
                                <option value="">{department ? "Select Dataset" : "Select Department first"}</option>
                                {availableDatasets.map((ds) => (
                                    <option key={ds} value={ds}>{ds}</option>
                                ))}
                            </select>
                            {errors.dataset && <span className="qpr-error-text">{errors.dataset}</span>}
                        </div>
                    </div>

                    {/* Auto-captured metadata — FR-DA-09 */}
                    <div className="qpr-meta-strip">
                        <div><span>Submitted By</span><strong>{currentUser.name} ({currentUser.role})</strong></div>
                        <div><span>Submission Date</span><strong>{new Date().toLocaleDateString("en-IN")}</strong></div>
                    </div>

                    {/* Entry mode tabs — FR-DA-07: manual entry and bulk upload */}
                    <div className="qpr-tabs">
                        <button
                            className={`qpr-tab ${entryMode === "manual" ? "active" : ""}`}
                            onClick={() => setEntryMode("manual")}
                        >
                            Manual Entry
                        </button>
                        <button
                            className={`qpr-tab ${entryMode === "bulk" ? "active" : ""}`}
                            onClick={() => setEntryMode("bulk")}
                        >
                            Bulk Upload (Excel)
                        </button>
                    </div>

                    {/* Indicator Entry Section */}
                    {entryMode === "manual" && (
                        <div className="qpr-indicator-section">
                            {indicatorRows.length === 0 ? (
                                <p className="qpr-hint-text">Select a Dataset above to load its indicators.</p>
                            ) : (
                                <table className="qpr-indicator-table">
                                    <thead>
                                        <tr>
                                            <th>Indicator</th>
                                            <th>Unit</th>
                                            <th>Value</th>
                                            <th>Remarks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {indicatorRows.map((row) => (
                                            <tr key={row.id}>
                                                <td>
                                                    <div className="qpr-indicator-name">{row.name}</div>
                                                </td>
                                                <td>{row.unit}</td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        placeholder="Enter value"
                                                        value={row.value}
                                                        onChange={(e) =>
                                                            handleIndicatorChange(row.id, "value", e.target.value)
                                                        }
                                                    />
                                                </td>
                                                <td>
                                                    <input
                                                        type="text"
                                                        placeholder="Optional Remarks"
                                                        value={row.remarks}
                                                        onChange={(e) =>
                                                            handleIndicatorChange(row.id, "remarks", e.target.value)
                                                        }
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                            {errors.indicators && <span className="qpr-error-text">{errors.indicators}</span>}
                        </div>
                    )}

                    {/* Upload Excel Template — FR-DA-07 bulk upload */}
                    {entryMode === "bulk" && (
                        <div className="qpr-upload-section">
                            <label className="qpr-upload-title">Upload Excel Template</label>
                            <div
                                className="qpr-upload-box"
                                onClick={() => fileInputRef.current.click()}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={handleDrop}
                            >
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept=".xlsx,.xls"
                                    hidden
                                    onChange={(e) => handleFileSelect(e.target.files?.[0])}
                                />
                                <div className="qpr-upload-icon"> 
                                    <img src={upload_icon} alt="Upload Icon" />
                                </div>
                                <p>
                                    <strong>Click to upload</strong> or drag and drop
                                </p>
                                <p className="qpr-upload-hint">Excel files only (.xlsx, .xls) | Max. 5MB</p>
                                {uploadedFile && (
                                    <p className="qpr-upload-filename">{uploadedFile.name}</p>
                                )}
                            </div>
                            <a className="qpr-template-link" href="#" onClick={(e) => e.preventDefault()}>
                                Download blank Excel template
                            </a>
                            {errors.file && <span className="qpr-error-text">{errors.file}</span>}
                        </div>
                    )}

                    {/* Actions */}
                    <div className="qpr-actions">
                        <button className="qpr-btn-submit" onClick={handleSubmit}>
                            Submit
                        </button>
                        <button className="qpr-btn-draft" onClick={handleSaveDraft}>
                            Save Draft
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}