// property/index.jsx   ← FULL FIXED & UPDATED FILE
import React, { useState, useRef, useEffect } from "react";
import "./PropertyForm.css";

// ── Import LoanContext
import { useLoanContext } from "../../../../../contexts/LoanContext";

const COLLATERAL_USAGE = ["Open Land", "Residential", "Commercial", "Industrial", "Agricultural"];
const COLLATERAL_TYPE = ["Row House", "Flat/Apartment", "Plot", "Shop", "Office", "Bungalow"];
const CATEGORIZATION = ["Commercial", "Residential", "Industrial", "Agricultural"];
const COLLATERAL_STATUS = ["Ready to Move", "Under Construction", "Resale", "New Launch"];
const OWNERSHIP_OPTS = ["Single", "Joint", "Company"];
const PROPERTY_TYPE = ["Equitable", "Registered", "Leasehold", "Freehold"];
const OCCUPANCY_STATUS = ["Vacant", "Self-Occupied", "Rented", "Partially Occupied"];

const DISTRICTS = ["Ghaziabad", "Noida", "Lucknow", "Agra", "Kanpur", "Meerut", "Varanasi"];

const CITIES_BY_DISTRICT = {
    Ghaziabad: ["Makanpur", "Govindpuram", "Indirapuram", "Vasundhara", "Modinagar"],
    Noida: ["Sector 62", "Sector 18", "Greater Noida"],
    Lucknow: ["Hazratganj", "Gomti Nagar", "Aliganj"],
    Agra: ["Taj Ganj", "Sikandra", "Dayal Bagh"],
    Kanpur: ["Armapur", "Kidwai Nagar"],
    Meerut: ["Lal Kurti", "Shastri Nagar"],
    Varanasi: ["Lanka", "Sigra", "Assi"],
};

const OWNER_SUGGESTIONS = ["Tarun", "Ramesh", "Suresh", "Priya", "Anita", "Vikram"];

export default function PropertyForm({ onNext, onPrev }) {
    const { journeyData, updateSection, markSectionComplete } = useLoanContext();
    const fileInputRef = useRef(null);

    // Initial form state
    const [form, setForm] = useState({
        owners: ["Tarun"],
        ownerInput: "",
        collateralUsage: "Open Land",
        collateralType: "Row House",
        categorization: "Commercial",
        collateralStatus: "Ready to Move",
        propertyOwnership: "Single",
        propertyType: "Equitable",
        occupancyStatus: "Vacant",
        propertyAddress: "",
        landmark: "",
        pincode: "",
        district: "Ghaziabad",
        city: "Makanpur",
        state: "Uttar Pradesh",
        propertyPaperFile: null,
    });

    // Load saved data from context
    useEffect(() => {
        if (journeyData.property && Object.keys(journeyData.property).length > 0) {
            setForm(prev => ({
                ...prev,
                ...journeyData.property,
                // File cannot be saved in localStorage, so we keep it only in local state
                propertyPaperFile: prev.propertyPaperFile || null,
            }));
        }
    }, [journeyData.property]);

    const set = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    /* Tag input handlers */
    const handleOwnerKeyDown = (e) => {
        if ((e.key === "Enter" || e.key === ",") && form.ownerInput.trim()) {
            e.preventDefault();
            const newOwner = form.ownerInput.trim();
            if (!form.owners.includes(newOwner)) {
                set("owners", [...form.owners, newOwner]);
            }
            set("ownerInput", "");
        } else if (e.key === "Backspace" && !form.ownerInput && form.owners.length > 0) {
            set("owners", form.owners.slice(0, -1));
        }
    };

    const removeOwner = (name) => {
        set("owners", form.owners.filter(o => o !== name));
    };

    /* District → City auto update */
    const handleDistrictChange = (val) => {
        const cities = CITIES_BY_DISTRICT[val] || [];
        setForm(prev => ({
            ...prev,
            district: val,
            city: cities[0] || "",
        }));
    };

    /* File handlers */
    const handleFileChange = (e) => {
        set("propertyPaperFile", e.target.files[0] || null);
    };

    const handleView = () => {
        if (!form.propertyPaperFile) return alert("No file selected.");
        window.open(URL.createObjectURL(form.propertyPaperFile), "_blank");
    };

    const handleDownload = () => {
        if (!form.propertyPaperFile) return alert("No file selected.");
        const a = document.createElement("a");
        a.href = URL.createObjectURL(form.propertyPaperFile);
        a.download = form.propertyPaperFile.name;
        a.click();
    };

    // ── Save & Next
    const handleSaveNext = () => {
        const errors = [];

        if (form.owners.length === 0) errors.push("Property Owner (at least one)");
        if (!form.collateralUsage) errors.push("Collateral Usage");
        if (!form.collateralType) errors.push("Collateral Type");
        if (!form.categorization) errors.push("Property Categorization");
        if (!form.collateralStatus) errors.push("Collateral Status");
        if (!form.propertyOwnership) errors.push("Property ownership");
        if (!form.propertyType) errors.push("Property Type");
        if (!form.occupancyStatus) errors.push("Occupancy Status");
        if (!form.propertyAddress?.trim()) errors.push("Property Address");
        if (!form.landmark?.trim()) errors.push("Landmark");
        if (!form.pincode?.trim()) errors.push("Pincode");
        if (!form.district) errors.push("District");
        if (!form.city) errors.push("City");
        if (!form.propertyPaperFile) errors.push("Property Paper");

        if (form.pincode && !/^\d{6}$/.test(form.pincode)) {
            errors.push("Pincode (must be exactly 6 digits)");
        }

        if (errors.length > 0) {
            alert(`Please fill all required fields correctly:\n\n• ${errors.join("\n• ")}`);
            return;
        }

        // Save to context (exclude File object)
        const dataToSave = { ...form };
        delete dataToSave.propertyPaperFile; // File cannot be stored in localStorage

        updateSection("property", dataToSave);
        markSectionComplete("property");

        if (onNext) onNext();
    };

    return (
        <div className="page-wrapper">
            <div className="form-card">

                {/* Row 1 */}
                <div className="form-row form-row-4">
                    <div className="field-group">
                        <label className="field-label">Property Owner</label>
                        <div className="tag-input-wrapper">
                            {form.owners.map(o => (
                                <span key={o} className="tag-chip">
                                    <button className="tag-remove" onClick={() => removeOwner(o)}>×</button>
                                    {o}
                                </span>
                            ))}
                            <input
                                className="tag-text-input"
                                type="text"
                                value={form.ownerInput}
                                placeholder={form.owners.length ? "" : "Add owner…"}
                                onChange={e => set("ownerInput", e.target.value)}
                                onKeyDown={handleOwnerKeyDown}
                                list="owner-suggestions"
                            />
                            <datalist id="owner-suggestions">
                                {OWNER_SUGGESTIONS.map(s => <option key={s} value={s} />)}
                            </datalist>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Collateral Usage<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.collateralUsage} onChange={e => set("collateralUsage", e.target.value)}>
                                {COLLATERAL_USAGE.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Collateral Type<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.collateralType} onChange={e => set("collateralType", e.target.value)}>
                                {COLLATERAL_TYPE.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Property Categorization<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.categorization} onChange={e => set("categorization", e.target.value)}>
                                {CATEGORIZATION.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Row 2 */}
                <div className="form-row form-row-4">
                    <div className="field-group">
                        <label className="field-label">Collateral Status<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.collateralStatus} onChange={e => set("collateralStatus", e.target.value)}>
                                {COLLATERAL_STATUS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Property ownership<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.propertyOwnership} onChange={e => set("propertyOwnership", e.target.value)}>
                                {OWNERSHIP_OPTS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Property Type<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.propertyType} onChange={e => set("propertyType", e.target.value)}>
                                {PROPERTY_TYPE.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">Occupancy Status<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.occupancyStatus} onChange={e => set("occupancyStatus", e.target.value)}>
                                {OCCUPANCY_STATUS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Row 3 */}
                <div className="form-row form-row-4">
                    <div className="field-group">
                        <label className="field-label">Property Address<span className="required-star">*</span></label>
                        <input className="field-input" type="text" value={form.propertyAddress} onChange={e => set("propertyAddress", e.target.value)} placeholder="Enter property address" />
                    </div>

                    <div className="field-group">
                        <label className="field-label">Landmark<span className="required-star">*</span></label>
                        <input className="field-input" type="text" value={form.landmark} onChange={e => set("landmark", e.target.value)} placeholder="Enter landmark" />
                    </div>

                    <div className="field-group">
                        <label className="field-label">Pincode<span className="required-star">*</span></label>
                        <input className="field-input" type="text" value={form.pincode} onChange={e => set("pincode", e.target.value)} placeholder="Enter pincode" maxLength={6} />
                    </div>

                    <div className="field-group">
                        <label className="field-label">District<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.district} onChange={e => handleDistrictChange(e.target.value)}>
                                {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Row 4 */}
                <div className="form-row form-row-4">
                    <div className="field-group">
                        <label className="field-label">City<span className="required-star">*</span></label>
                        <div className="select-wrapper">
                            <select className="field-select" value={form.city} onChange={e => set("city", e.target.value)}>
                                {(CITIES_BY_DISTRICT[form.district] || []).map(c => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="field-group">
                        <label className="field-label">State</label>
                        <input className="field-input" type="text" value={form.state} onChange={e => set("state", e.target.value)} />
                    </div>

                    <div className="field-group" style={{ gridColumn: "span 2" }}>
                        <label className="field-label">Property Paper<span className="required-star">*</span></label>
                        <div className="file-upload-wrapper" onClick={() => fileInputRef.current.click()}>
                            <button className="file-choose-btn" type="button">Choose File</button>
                            <span className="file-name-display">
                                {form.propertyPaperFile ? form.propertyPaperFile.name : "No file chosen"}
                            </span>
                            <input 
                                ref={fileInputRef} 
                                className="file-input-hidden" 
                                type="file" 
                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" 
                                onChange={handleFileChange} 
                            />
                        </div>
                        <div className="file-actions">
                            <button className="btn-view" onClick={handleView}>View</button>
                            <button className="btn-download" onClick={handleDownload}>Download</button>
                        </div>
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="form-footer" style={{ justifyContent: "space-between", marginTop: "32px" }}>
                    <button 
                        className="btn btn-outline-secondary px-4" 
                        onClick={onPrev}
                    >
                        ← Back
                    </button>

                    <button className="btn-save" onClick={handleSaveNext}>
                        Save &amp; Next →
                    </button>
                </div>

            </div>
        </div>
    );
}