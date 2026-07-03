import React, { useState } from "react";
import Sidebar from "../constants/Sidebar";
import {
  FiSearch,
  FiPlus,
  FiEdit2,
  FiX,
  FiCheck,
  FiAlertCircle
} from "react-icons/fi";
import pencil from "../asesst/pencil.svg";
import { Col, Row } from "react-bootstrap";


const initialIndicators = [
    { id: 1, name: "General Index", code: "General Index", unit: "Index", dataset: "IP", status: "Active" },
    { id: 2, name: "General Index", code: "General Index", unit: "Index", dataset: "IP_ELE", status: "Inactive" },
    { id: 3, name: "General Index", code: "General Index", unit: "Index", dataset: "IP", status: "Active" },
    { id: 4, name: "General Index", code: "General Index", unit: "Index", dataset: "IP", status: "Active" },
    { id: 5, name: "General Index", code: "General Index", unit: "Index", dataset: "IP", status: "Active" },
    { id: 6, name: "General Index", code: "General Index", unit: "Index", dataset: "IP", status: "Active" },
];

const datasets = ["IP", "IP_ELE", "Fiscal Deficit Dataset", "Tax Collection Dataset"];
const categories = ["Economic", "Social", "Health", "Education"];

const emptyForm = {
    id: null,
    name: "",
    code: "",
    unit: "",
    category: "",
    description: "",
    dataset: "",
    status: "Active"
};

export default function IndicatorManagement() {
    const [indicators, setIndicators] = useState(initialIndicators);
    const [search, setSearch] = useState("");
    const [datasetFilter, setDatasetFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [statusMessage, setStatusMessage] = useState(null);

    const filtered = indicators.filter((ind) => {
        const matchesSearch = ind.name.toLowerCase().includes(search.toLowerCase()) ||
                             ind.code.toLowerCase().includes(search.toLowerCase());
        const matchesDataset = datasetFilter ? ind.dataset === datasetFilter : true;
        const matchesStatus = statusFilter ? ind.status === statusFilter : true;
        return matchesSearch && matchesDataset && matchesStatus;
    });

    const openCreateModal = () => {
        setForm(emptyForm);
        setErrors({});
        setShowModal(true);
    };

    const openEditModal = (ind) => {
        setForm(ind);
        setErrors({});
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setForm(emptyForm);
        setErrors({});
    };

    const validateForm = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Indicator name is required.";
        if (!form.code.trim()) newErrors.code = "Indicator code is required.";
        if (!form.unit) newErrors.unit = "Unit is required.";
        if (!form.category) newErrors.category = "Category is required.";
        if (!form.dataset) newErrors.dataset = "Dataset mapping is required.";

        const isDuplicate = indicators.some(
            (ind) => ind.name.toLowerCase() === form.name.trim().toLowerCase() && ind.id !== form.id
        );
        if (isDuplicate) newErrors.name = "An indicator with this name already exists.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validateForm()) return;

        if (form.id) {
            setIndicators((prev) => prev.map((ind) => (ind.id === form.id ? form : ind)));
            setStatusMessage({ type: "success", text: "Indicator updated successfully." });
        } else {
            const newIndicator = { ...form, id: Date.now() };
            setIndicators((prev) => [newIndicator, ...prev]);
            setStatusMessage({ type: "success", text: "Indicator created successfully." });
        }
        closeModal();
    };

    const toggleStatus = (id) => {
        setIndicators((prev) =>
            prev.map((ind) =>
                ind.id === id
                    ? { ...ind, status: ind.status === "Active" ? "Inactive" : "Active" }
                    : ind
            )
        );
        setStatusMessage({ type: "info", text: "Indicator status updated." });
    };

    return (
         <div className="dashboard">
            <Sidebar />
            <div className="ind-content dashboard-content">
                {/* Header Section */}
                <div className="ind-header">
                    <div className="ind-header-left">
                        <h1>Create New Indicator</h1>
                        <p className="ind-subtitle">Create, modify, and manage indicators mapped to datasets</p>
                    </div>
                    <button className="ind-btn-primary" onClick={openCreateModal}>
                        <FiPlus size={18} />
                        <span>Create Indicator</span>
                    </button>
                </div>

                {/* Status Message */}
                {statusMessage && (
                    <div className={`ind-status ind-status-${statusMessage.type}`}>
                        <FiCheck size={18} />
                        <span>{statusMessage.text}</span>
                    </div>
                )}

                {/* Search & Filter Section */}
                <div className="ind-filters-card">
                    <div className="ind-filters-header">
                        <h3>Search & Filter Indicators</h3>
                    </div>
                    <div className="ind-filters-body">
                        <div className="ind-search-wrapper">
                            <FiSearch className="ind-search-icon" />
                            <input
                                type="text"
                                placeholder="Search by name, code, or description..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="ind-search-input"
                            />
                        </div>
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                        <select value={datasetFilter} onChange={(e) => setDatasetFilter(e.target.value)}>
                            <option value="">All Datasets</option>
                            {datasets.map((ds) => (
                                <option key={ds} value={ds}>{ds}</option>
                            ))}
                        </select>
                        <button className="ind-btn-filter" onClick={() => {}}>Submit</button>
                        <button className="ind-btn-filter-reset" onClick={() => {
                            setSearch("");
                            setDatasetFilter("");
                            setStatusFilter("");
                        }}>Reset</button>
                    </div>
                </div>

                {/* Indicator Table */}
                <div className="ind-table-card">
                    <table className="ind-table table table-striped">
                        <thead>
                            <tr>
                                <th className="nameswew">Indicator Name</th>
                                <th>Code</th>
                                <th>Unit</th>
                                <th>Mapped Datasets</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="ind-empty">No indicators found.</td>
                                </tr>
                            ) : (
                                filtered.map((ind) => (
                                    <tr key={ind.id}>
                                        <td className="nameswew">{ind.name}</td>
                                        <td>{ind.code}</td>
                                        <td>{ind.unit}</td>
                                        <td>
                                            <div className="ind-dataset-badge">{ind.dataset}</div>
                                           </td>
                                        <td>
                                            <span className={`ind-badge ind-badge-${ind.status.toLowerCase()}`}>
                                                ● {ind.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="ind-actions">
                                            <div className="ind-action-tooltip">
                                            <button
                                                className="ind-link-btn"
                                                onClick={() => openEditModal(ind)}
                                                title="Edit"
                                            >
                                                <img src={pencil} alt="Edit" className="ind-edit-icon" />
                                            </button>
                                            </div>
                                                     <div className="ind-action-tooltip">
                                            <div
                                                className={`ind-toggle-switch ${ind.status.toLowerCase()}`}
                                                onClick={() => toggleStatus(ind.id)}
                                                title={ind.status === "Active" ? "Deactivate" : "Activate"}
                                            >
                                                <div className="ind-toggle-thumb"></div>
                                            </div>
                                            </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal (unchanged) */}
            {showModal && (
                <div className="ind-modal-overlay" onClick={closeModal}>
                    <div className="ind-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="ind-modal-header">
                            <h2>{form.id ? "Modify Indicator" : "Create New Indicator"}</h2>
                            <button className="ind-modal-close" onClick={closeModal}>
                                <FiX size={16} />
                            </button>
                        </div>
                        <div className="ind-modal-body">
                            <Row>
                                <Col lg={6}>
                            <div className="ind-field">
                                <label>Indicator Name <span className="ind-required">*</span></label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className={errors.name ? "has-error" : ""}
                                    placeholder="Enter indicator name"
                                />
                                {errors.name && <span className="ind-error-text">{errors.name}</span>}
                            </div>
                            </Col>
                                <Col lg={6}>
                            <div className="ind-field">
                                <label>Indicator Code <span className="ind-required">*</span></label>
                                <input
                                    type="text"
                                    value={form.code}
                                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                                    className={errors.code ? "has-error" : ""}
                                    placeholder="Enter indicator code"
                                />
                                {errors.code && <span className="ind-error-text">{errors.code}</span>}
                            </div>
                            </Col>
                                <Col lg={6}>
                            <div className="ind-field">
                                <label>Unit <span className="ind-required">*</span></label>
                                <select
                                    value={form.unit}
                                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                                    className={errors.unit ? "has-error" : ""}
                                >
                                    <option value="">Select Unit</option>
                                    <option value="Index">Index</option>
                                    <option value="%">%</option>
                                    <option value="₹ Crore">₹ Crore</option>
                                    <option value="Number">Number</option>
                                    <option value="Ratio">Ratio</option>
                                </select>
                                {errors.unit && <span className="ind-error-text">{errors.unit}</span>}
                            </div>
                            </Col>
                                <Col lg={6}>
                            <div className="ind-field">
                                <label>Category <span className="ind-required">*</span></label>
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className={errors.category ? "has-error" : ""}
                                >
                                    <option value="">Select Category</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                                {errors.category && <span className="ind-error-text">{errors.category}</span>}
                            </div>
                            </Col>
                                <Col lg={12}>
                            <div className="ind-field">
                                <label>Description</label>
                                <textarea
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    placeholder="Enter description (optional)"
                                    rows="3"
                                />
                            </div>
                            </Col>
                                <Col lg={6}>
    <div className="ind-field">
        <label>Status</label>
        <div className="ind-status-radio">
            {/* Active Radio Option */}
            <label className="ind-radio-option">
                <input
                    type="radio"
                    value="Active"
                    checked={form.status === "Active"}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                />
                <span className="ind-radio-label">
                    <span className={`ind-radio-dot ${form.status === "Active" ? "active" : ""}`}></span>
                    Active
                </span>
            </label>

            {/* Inactive Radio Option */}
            <label className="ind-radio-option">
                <input
                    type="radio"
                    value="Inactive"
                    checked={form.status === "Inactive"}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                />
                <span className="ind-radio-label">
                    <span className={`ind-radio-dot ${form.status === "Inactive" ? "active" : ""}`}></span>
                    Inactive
                </span>
            </label>
        </div>
    </div>
</Col>
                              <Col lg={6}>
                            <div className="ind-field">
                                <label>Map to Datasets <span className="ind-required">*</span></label>
                                <select
                                    value={form.dataset}
                                    onChange={(e) => setForm({ ...form, dataset: e.target.value })}
                                    className={errors.dataset ? "has-error" : ""}
                                >
                                    <option value="">Select Dataset</option>
                                    {datasets.map((ds) => (
                                        <option key={ds} value={ds}>{ds}</option>
                                    ))}
                                </select>
                                {errors.dataset && <span className="ind-error-text">{errors.dataset}</span>}
                            </div>
                            </Col>
                            </Row>
                        </div>
                        <div className="ind-modal-footer">
                            <button className="ind-btn-primary" onClick={handleSave}>
                                {form.id ? "Save Changes" : "Submit"}
                            </button>
                            <button className="ind-btn-secondary" onClick={closeModal}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}