// refrence/index.jsx   ← FULLY FIXED & STABLE VERSION
import React, { useState, useEffect } from "react";
import "./ReferenceForm.css";

// ── Import LoanContext
import { useLoanContext } from "../../../../../contexts/LoanContext";   // Adjust path if needed

const DISTRICTS = [
  "Ghaziabad", "Noida", "Lucknow", "Agra", "Kanpur",
  "Varanasi", "Prayagraj", "Meerut", "Aligarh", "Mathura",
];

const CITIES_BY_DISTRICT = {
  Ghaziabad: ["Govindpuram", "Indirapuram", "Vasundhara", "Rajnagar", "Modinagar"],
  Noida: ["Sector 62", "Sector 18", "Greater Noida", "Sector 137"],
  Lucknow: ["Hazratganj", "Gomti Nagar", "Aliganj", "Indira Nagar"],
  Agra: ["Taj Ganj", "Sikandra", "Dayal Bagh"],
  Kanpur: ["Armapur", "Kidwai Nagar", "Govind Nagar"],
  Varanasi: ["Lanka", "Sigra", "Assi"],
  Prayagraj: ["Civil Lines", "Phaphamau", "Naini"],
  Meerut: ["Lal Kurti", "Shastri Nagar", "Saket"],
  Aligarh: ["Ramghat Road", "Civil Lines"],
  Mathura: ["Vrindavan", "Govardhan"],
};

const STATE_BY_DISTRICT = {
  Ghaziabad: "Uttar Pradesh",
  Noida: "Uttar Pradesh",
  Lucknow: "Uttar Pradesh",
  Agra: "Uttar Pradesh",
  Kanpur: "Uttar Pradesh",
  Varanasi: "Uttar Pradesh",
  Prayagraj: "Uttar Pradesh",
  Meerut: "Uttar Pradesh",
  Aligarh: "Uttar Pradesh",
  Mathura: "Uttar Pradesh",
};

const emptyRef = () => ({
  fullName: "",
  contactNumber: "",
  email: "",
  gender: "",
  relationship: "",
  address: "",
  pincode: "",
  district: "Ghaziabad",
  city: "Govindpuram",
  state: "Uttar Pradesh",
});

export default function ReferenceForm({ onNext, onPrev }) {
  const { journeyData, updateSection, markSectionComplete } = useLoanContext();

  // Always ensure refs is an array
  const [refs, setRefs] = useState([emptyRef(), emptyRef()]);
  const [activeTab, setActiveTab] = useState(0);

  // Load saved data from context safely
  useEffect(() => {
    if (Array.isArray(journeyData.reference) && journeyData.reference.length > 0) {
      setRefs(journeyData.reference);
    }
  }, [journeyData.reference]);

  const current = refs[activeTab] || emptyRef();

  const handleChange = (field, value) => {
    setRefs((prev) => {
      const updated = [...prev];
      const ref = { ...updated[activeTab], [field]: value };

      if (field === "district") {
        const cities = CITIES_BY_DISTRICT[value] || [];
        ref.city = cities[0] || "";
        ref.state = STATE_BY_DISTRICT[value] || "";
      }

      updated[activeTab] = ref;
      return updated;
    });
  };

  const handleAddReference = () => {
    const newRef = emptyRef();
    setRefs((prev) => {
      const updated = [...prev, newRef];
      updateSection("reference", updated);
      return updated;
    });
    setActiveTab(refs.length); // switch to newly added tab
  };

  const handleDeleteReference = (index, e) => {
    e.stopPropagation();
    if (refs.length === 1) return; // keep at least one

    setRefs((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      updateSection("reference", updated);
      return updated;
    });

    setActiveTab((prev) => (prev >= refs.length - 1 ? refs.length - 2 : prev));
  };

  const handleSave = () => {
    updateSection("reference", refs);
    alert(`Reference ${activeTab + 1} saved!`);
  };

  const handleSaveNext = () => {
    updateSection("reference", refs);
    markSectionComplete("reference");
    alert("✅ All references saved — moving to next step!");
    if (onNext) onNext();
  };

  const handleBack = () => {
    if (onPrev) onPrev();
  };

  return (
    <div className="page-wrapper">
      {/* Top Bar */}
      <div className="top-bar">
        <button className="btn-add-reference" onClick={handleAddReference}>
          + Add Reference
        </button>
      </div>

      {/* Card */}
      <div className="form-card">
        {/* Tabs */}
        <div className="ref-tabs">
          {refs.map((_, i) => (
            <div
              key={i}
              className={`tab-item ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {i + 1}. Reference
              {refs.length > 1 && (
                <button
                  className="tab-delete-btn"
                  title="Delete this reference"
                  onClick={(e) => handleDeleteReference(i, e)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Section Title */}
        <div className="section-title">{activeTab + 1} Reference Details</div>

        {/* Row 1 */}
        <div className="form-row">
          <div className="field-group">
            <label className="field-label">
              Full Name<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="text"
              value={current.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter full name"
            />
          </div>

          <div className="field-group">
            <label className="field-label">
              Contact Number<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="tel"
              value={current.contactNumber}
              onChange={(e) => handleChange("contactNumber", e.target.value)}
              placeholder="Enter contact number"
            />
          </div>

          <div className="field-group">
            <label className="field-label">
              Email Address<span className="required-star">*</span>
            </label>
            <div className="input-icon-wrapper">
              <input
                className="field-input has-icon"
                type="email"
                value={current.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="Enter email address"
              />
              <span className="input-icon">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                  <rect width="18" height="14" rx="2" fill="#1a7c4f" />
                  <path d="M1 1.5L9 8L17 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">
              Gender<span className="required-star">*</span>
            </label>
            <div className="select-wrapper">
              <select
                className="field-select"
                value={current.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="form-row">
          <div className="field-group">
            <label className="field-label">
              Relationship<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="text"
              value={current.relationship}
              onChange={(e) => handleChange("relationship", e.target.value)}
              placeholder="Enter relationship"
            />
          </div>

          <div className="field-group">
            <label className="field-label">
              Address<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="text"
              value={current.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder="Enter address"
            />
          </div>

          <div className="field-group">
            <label className="field-label">
              Pincode<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="text"
              value={current.pincode}
              onChange={(e) => handleChange("pincode", e.target.value)}
              placeholder="Enter pincode"
              maxLength={6}
            />
          </div>

          <div className="field-group">
            <label className="field-label">
              District<span className="required-star">*</span>
            </label>
            <div className="select-wrapper">
              <select
                className="field-select"
                value={current.district}
                onChange={(e) => handleChange("district", e.target.value)}
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="form-row form-row-2">
          <div className="field-group">
            <label className="field-label">
              City<span className="required-star">*</span>
            </label>
            <div className="select-wrapper">
              <select
                className="field-select"
                value={current.city}
                onChange={(e) => handleChange("city", e.target.value)}
              >
                {(CITIES_BY_DISTRICT[current.district] || []).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">
              State<span className="required-star">*</span>
            </label>
            <input
              className="field-input"
              type="text"
              value={current.state}
              onChange={(e) => handleChange("state", e.target.value)}
              placeholder="Enter state"
            />
          </div>
        </div>

        {/* Card Footer - Save */}
        <div className="card-footer">
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <button className="btn-back" onClick={handleBack}>
          ← Back
        </button>
        <button className="btn-save-next" onClick={handleSaveNext}>
          Save &amp; Next →
        </button>
      </div>
    </div>
  );
}