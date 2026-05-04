// income/index.jsx   ← FULL FIXED CODE (replace your entire file with this)
import React, { useState, useEffect } from "react";
import "./index.css";

import { useLoanContext } from "../../../../../contexts/LoanContext";

/* ─── Static data ─────────────────────────────────── */
const SALARY_METHODS = ["Bank Transfer", "Cash", "Cheque", "Online Transfer"];
const EPF_OPTIONS = ["Yes", "No"];

const DISTRICTS = [
    "Ghaziabad", "Noida", "Lucknow", "Agra",
    "Kanpur", "Meerut", "Varanasi", "Mathura",
];

const CITIES_BY_DISTRICT = {
    Ghaziabad: ["Govindpuram", "Indirapuram", "Vasundhara", "Rajnagar", "Modinagar"],
    Noida: ["Sector 62", "Sector 18", "Greater Noida", "Sector 137"],
    Lucknow: ["Hazratganj", "Gomti Nagar", "Aliganj", "Indira Nagar"],
    Agra: ["Taj Ganj", "Sikandra", "Dayal Bagh"],
    Kanpur: ["Armapur", "Kidwai Nagar", "Govind Nagar"],
    Meerut: ["Lal Kurti", "Shastri Nagar", "Saket"],
    Varanasi: ["Lanka", "Sigra", "Assi"],
    Mathura: ["Vrindavan", "Govardhan"],
};

/* ─── Validation rules ─────────────────────────────── */
const validators = {
    companyName: v => !v?.trim() ? "Company name is required." : "",
    designation: v => !v?.trim() ? "Designation is required." : "",
    salaryCreditMethod: v => !v ? "Please select a salary credit method." : "",
    monthlySalary: v => {
        if (!v) return "Monthly salary is required.";
        if (isNaN(v) || Number(v) <= 0) return "Enter a valid salary amount.";
        return "";
    },
    officialEmail: v => {
        if (!v?.trim()) return "Official email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address.";
        return "";
    },
    totalWorkCompany: v => {
        if (!v) return "Total work experience is required.";
        if (isNaN(v) || Number(v) < 0) return "Enter a valid number of companies.";
        return "";
    },
    epfDeducted: v => !v ? "Please select EPF deduction status." : "",
    address: v => !v?.trim() ? "Address is required." : "",
    landmark: v => !v?.trim() ? "Landmark is required." : "",
    pincode: v => {
        if (!v) return "Pincode is required.";
        if (!/^\d{6}$/.test(v)) return "Pincode must be 6 digits.";
        return "";
    },
    district: v => !v ? "Please select a district." : "",
    city: v => !v ? "Please select a city." : "",
    workingMonths: v => {
        if (!v) return "Working duration is required.";
        if (isNaN(v) || Number(v) < 0) return "Enter a valid number of months.";
        return "";
    },
};

/* ─── Helpers ─────────────────────────────────────── */
const emptyWork = () => ({
    companyName: "", designation: "", salaryCreditMethod: "",
    monthlySalary: "", officialEmail: "", totalWorkCompany: "", epfDeducted: "",
});

const emptyOffice = () => ({
    address: "", landmark: "", pincode: "",
    district: "Ghaziabad", city: "Govindpuram",
    state: "Uttar Pradesh", workingMonths: "",
});

const touchAll = (fields, obj) =>
    fields.reduce((acc, f) => ({ ...acc, [f]: true }), {});

const validateAll = (fields, values) =>
    fields.reduce((acc, f) => {
        const err = validators[f]?.(values[f]) || "";
        return { ...acc, [f]: err };
    }, {});

/* ─── EmailIcon ─────────────────────────────────────── */
const EmailIcon = () => (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
        <rect width="18" height="14" rx="2" fill="#1a7c4f" />
        <path d="M1 2L9 8L17 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

/* ─── Field component ──────────────────────────────── */
const Field = ({ label, required, error, touched, children }) => (
    <div className="field-group">
        <label className="field-label">
            {label}{required && <span className="required-star">*</span>}
        </label>
        {children}
        {touched && error && <span className="error-msg">⚠ {error}</span>}
    </div>
);

/* ═══════════════════════════════════════════════════════ */
export default function IncomeDetailsForm({ onNext, onPrev }) {
    const { journeyData, updateSection, markSectionComplete } = useLoanContext();

    const allApplicants = journeyData.applicants || [];
    const [activeTab, setActiveTab] = useState(0);

    // Income data for ALL applicants
    const [incomeData, setIncomeData] = useState([]);

    // Initialize income records for every applicant
    useEffect(() => {
        if (allApplicants.length === 0) return;

        let current = Array.isArray(journeyData.income) ? [...journeyData.income] : [];

        while (current.length < allApplicants.length) {
            current.push({ work: emptyWork(), office: emptyOffice() });
        }
        current = current.slice(0, allApplicants.length);

        setIncomeData(current);
        if (JSON.stringify(current) !== JSON.stringify(journeyData.income)) {
            updateSection("income", current);
        }
    }, [allApplicants.length, journeyData.income]);

    // Current record for the active tab
  const [work, setWork] = useState(emptyWork());
const [office, setOffice] = useState(emptyOffice());

    // Sync local state when activeTab or incomeData changes
    useEffect(() => {
        const record = incomeData[activeTab];
        if (record) {
            setWork(record.work || emptyWork());
            setOffice(record.office || emptyOffice());
        }
    }, [activeTab, incomeData]);

    const isIncomeConsidered = allApplicants[activeTab]?.incomeConsidered === "Yes";

    const WORK_FIELDS = ["companyName", "designation", "salaryCreditMethod", "monthlySalary", "officialEmail", "totalWorkCompany", "epfDeducted"];
    const OFFICE_FIELDS = ["address", "landmark", "pincode", "district", "city", "workingMonths"];

    const [workErr, setWorkErr] = useState({});
    const [workTouch, setWorkTouch] = useState({});
    const [officeErr, setOfficeErr] = useState({});
    const [officeTouch, setOfficeTouch] = useState({});

    /* ── Work handlers (FIXED for typing) ── */
    const handleWork = (field, value) => {
        setWork(prev => {
            const updated = { ...prev, [field]: value };
            if (workTouch[field]) {
                setWorkErr(e => ({ ...e, [field]: validators[field]?.(value) || "" }));
            }
            return updated;
        });
    };

    const blurWork = (field) => {
        setWorkTouch(t => ({ ...t, [field]: true }));
        setWorkErr(e => ({ ...e, [field]: validators[field]?.(work[field]) || "" }));
    };

    const saveWork = () => {
        const touched = touchAll(WORK_FIELDS, work);
        const errors = validateAll(WORK_FIELDS, work);
        setWorkTouch(touched);
        setWorkErr(errors);

        // Save to context
        const newIncomeData = [...incomeData];
        newIncomeData[activeTab] = { work, office };
        setIncomeData(newIncomeData);
        updateSection("income", newIncomeData);

        if (Object.values(errors).every(e => !e)) alert("✅ Work Details saved!");
    };

    /* ── Office handlers (FIXED for typing) ── */
    const handleOffice = (field, value) => {
        setOffice(prev => {
            let updated = { ...prev, [field]: value };
            if (field === "district") {
                const cities = CITIES_BY_DISTRICT[value] || [];
                updated = { ...updated, city: cities[0] || "", state: "Uttar Pradesh" };
            }
            if (officeTouch[field]) {
                setOfficeErr(e => ({ ...e, [field]: validators[field]?.(value) || "" }));
            }
            return updated;
        });
    };

    const blurOffice = (field) => {
        setOfficeTouch(t => ({ ...t, [field]: true }));
        setOfficeErr(e => ({ ...e, [field]: validators[field]?.(office[field]) || "" }));
    };

    const saveOffice = () => {
        const touched = touchAll(OFFICE_FIELDS, office);
        const errors = validateAll(OFFICE_FIELDS, office);
        setOfficeTouch(touched);
        setOfficeErr(errors);

        // Save to context
        const newIncomeData = [...incomeData];
        newIncomeData[activeTab] = { work, office };
        setIncomeData(newIncomeData);
        updateSection("income", newIncomeData);

        if (Object.values(errors).every(e => !e)) alert("✅ Office Address saved!");
    };

    const handleSaveNext = () => {
        saveWork();
        saveOffice();

        const wErr = validateAll(WORK_FIELDS, work);
        const oErr = validateAll(OFFICE_FIELDS, office);
        const allOk = [...Object.values(wErr), ...Object.values(oErr)].every(e => !e);

        if (allOk || !isIncomeConsidered) {
            markSectionComplete("income");
            if (onNext) onNext();
        }
    };

    // Dynamic tabs for ALL applicants
    const tabs = allApplicants.map((app, idx) =>
        idx === 0 ? "Applicant" : `${idx}. Co-Applicant`
    );

    const wE = (f) => workTouch[f] ? workErr[f] || "" : "";
    const oE = (f) => officeTouch[f] ? officeErr[f] || "" : "";

    return (
        <div className="page-wrapper">

            {/* ── Main Tabs (now dynamic for all applicants) ── */}
            <div className="main-tabs">
                {tabs.map((t, i) => (
                    <div
                        key={i}
                        className={`main-tab ${activeTab === i ? "active" : ""}`}
                        onClick={() => {
                            saveWork();
                            saveOffice();
                            setActiveTab(i);
                        }}
                    >
                        {t}
                    </div>
                ))}
            </div>

            {/* ── Content ── */}
            <div className="content-area">

                <div className="form-card">
                    <div className="card-title">Income Details – {tabs[activeTab] || "Applicant"}</div>

                    {!isIncomeConsidered ? (
                        <div className="text-center py-5">
                            <h4 className="text-danger fw-semibold">Income Not Considered</h4>
                            <p className="text-muted">
                                This applicant has selected "Is Income Considered = No".<br />
                                No income details are required.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* ── Card 1: Work Details ── */}
                            <div className="form-card">
                                <div className="card-title">Work Details</div>

                                {/* Row 1 */}
                                <div className="form-row cols-4">
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Company Name" required error={wE("companyName")} touched={workTouch.companyName}>
                                            <input
                                                className={`field-input ${wE("companyName") ? "error" : ""}`}
                                                value={work.companyName}
                                                placeholder="e.g. TCS, Infosys"
                                                onChange={e => handleWork("companyName", e.target.value)}
                                                onBlur={() => blurWork("companyName")}
                                            />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Designation" required error={wE("designation")} touched={workTouch.designation}>
                                            <input className={`field-input ${wE("designation") ? "error" : ""}`}
                                                value={work.designation}
                                                placeholder="e.g. Sales Manager"
                                                onChange={e => handleWork("designation", e.target.value)}
                                                onBlur={() => blurWork("designation")} />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Salary Credit Method" required error={wE("salaryCreditMethod")} touched={workTouch.salaryCreditMethod}>
                                            <div className="select-wrapper">
                                                <select className={`field-select ${wE("salaryCreditMethod") ? "error" : ""}`}
                                                    value={work.salaryCreditMethod}
                                                    onChange={e => handleWork("salaryCreditMethod", e.target.value)}
                                                    onBlur={() => blurWork("salaryCreditMethod")}>
                                                    <option value="">Select method</option>
                                                    {SALARY_METHODS.map(m => <option key={m}>{m}</option>)}
                                                </select>
                                            </div>
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Monthly Salary" required error={wE("monthlySalary")} touched={workTouch.monthlySalary}>
                                            <input className={`field-input ${wE("monthlySalary") ? "error" : ""}`}
                                                type="number" min="0"
                                                value={work.monthlySalary}
                                                placeholder="e.g. 50000.00"
                                                onChange={e => handleWork("monthlySalary", e.target.value)}
                                                onBlur={() => blurWork("monthlySalary")} />
                                        </Field>
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div className="form-row cols-3">
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Official Email ID" required error={wE("officialEmail")} touched={workTouch.officialEmail}>
                                            <div className="input-icon-wrapper">
                                                <input className={`field-input ${wE("officialEmail") ? "error" : ""}`}
                                                    type="email"
                                                    value={work.officialEmail}
                                                    placeholder="name@company.com"
                                                    onChange={e => handleWork("officialEmail", e.target.value)}
                                                    onBlur={() => blurWork("officialEmail")} />
                                                <span className="input-icon"><EmailIcon /></span>
                                            </div>
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Total Work Company" required error={wE("totalWorkCompany")} touched={workTouch.totalWorkCompany}>
                                            <input className={`field-input ${wE("totalWorkCompany") ? "error" : ""}`}
                                                type="number" min="0"
                                                value={work.totalWorkCompany}
                                                placeholder="e.g. 3"
                                                onChange={e => handleWork("totalWorkCompany", e.target.value)}
                                                onBlur={() => blurWork("totalWorkCompany")} />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="EPF Deducted in Salary?" required error={wE("epfDeducted")} touched={workTouch.epfDeducted}>
                                            <div className="select-wrapper">
                                                <select className={`field-select ${wE("epfDeducted") ? "error" : ""}`}
                                                    value={work.epfDeducted}
                                                    onChange={e => handleWork("epfDeducted", e.target.value)}
                                                    onBlur={() => blurWork("epfDeducted")}>
                                                    <option value="">Select</option>
                                                    {EPF_OPTIONS.map(o => <option key={o}>{o}</option>)}
                                                </select>
                                            </div>
                                        </Field>
                                    </div>
                                </div>

                                <div className="card-footer">
                                    <button className="btn-save" onClick={saveWork}>Save</button>
                                </div>
                            </div>

                            {/* ── Card 2: Office Address ── */}
                            <div className="form-card">
                                <div className="card-title">Office Address</div>

                                {/* Row 1 */}
                                <div className="form-row cols-4">
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Address" required error={oE("address")} touched={officeTouch.address}>
                                            <input className={`field-input ${oE("address") ? "error" : ""}`}
                                                value={office.address}
                                                placeholder="Building, Street, Area"
                                                onChange={e => handleOffice("address", e.target.value)}
                                                onBlur={() => blurOffice("address")} />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Landmark" required error={oE("landmark")} touched={officeTouch.landmark}>
                                            <input className={`field-input ${oE("landmark") ? "error" : ""}`}
                                                value={office.landmark}
                                                placeholder="Near metro / mall etc."
                                                onChange={e => handleOffice("landmark", e.target.value)}
                                                onBlur={() => blurOffice("landmark")} />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Pincode" required error={oE("pincode")} touched={officeTouch.pincode}>
                                            <input className={`field-input ${oE("pincode") ? "error" : ""}`}
                                                value={office.pincode}
                                                placeholder="6-digit pincode"
                                                maxLength={6}
                                                onChange={e => handleOffice("pincode", e.target.value.replace(/\D/, ""))}
                                                onBlur={() => blurOffice("pincode")} />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="District" required error={oE("district")} touched={officeTouch.district}>
                                            <div className="select-wrapper">
                                                <select className={`field-select ${oE("district") ? "error" : ""}`}
                                                    value={office.district}
                                                    onChange={e => handleOffice("district", e.target.value)}
                                                    onBlur={() => blurOffice("district")}>
                                                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                                                </select>
                                            </div>
                                        </Field>
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div className="form-row cols-3">
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="City" required error={oE("city")} touched={officeTouch.city}>
                                            <div className="select-wrapper">
                                                <select className={`field-select ${oE("city") ? "error" : ""}`}
                                                    value={office.city}
                                                    onChange={e => handleOffice("city", e.target.value)}
                                                    onBlur={() => blurOffice("city")}>
                                                    {(CITIES_BY_DISTRICT[office.district] || []).map(c => (
                                                        <option key={c}>{c}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="State" required>
                                            <input className="field-input" type="text"
                                                value={office.state} readOnly />
                                        </Field>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                        <Field label="Working (In Months)" required error={oE("workingMonths")} touched={officeTouch.workingMonths}>
                                            <input className={`field-input ${oE("workingMonths") ? "error" : ""}`}
                                                type="number" min="0"
                                                value={office.workingMonths}
                                                placeholder="e.g. 24"
                                                onChange={e => handleOffice("workingMonths", e.target.value)}
                                                onBlur={() => blurOffice("workingMonths")} />
                                        </Field>
                                    </div>
                                </div>

                                <div className="card-footer">
                                    <button className="btn-save" onClick={saveOffice}>Save</button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* ── Bottom Nav ── */}
            <div className="bottom-nav">
                <button className="btn-back" onClick={onPrev}>
                    ← Back
                </button>
                <button className="btn-save-next" onClick={handleSaveNext}>
                    Save &amp; Next →
                </button>
            </div>
        </div>
    );
}