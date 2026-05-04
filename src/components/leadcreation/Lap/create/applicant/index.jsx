// applicant/index.jsx   ← FULL UPDATED FILE (with all your new business rules applied)
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { useLoanContext } from "../../../../../contexts/LoanContext";

const ApplicantForm = ({ onNext, onPrev }) => {
  const { journeyData, updateApplicants, markSectionComplete } = useLoanContext();

  const [activeTab, setActiveTab] = useState(0);
  const [applicants, setApplicants] = useState(journeyData.applicants || []);
  const [formData, setFormData] = useState({});

  // ── Sync data from context + pre-fill from Lead
  useEffect(() => {
    if (journeyData.applicants && journeyData.applicants.length > 0) {
      setApplicants(journeyData.applicants);
      const current = journeyData.applicants[activeTab];
      if (current) setFormData(current);
    } else {
      const lead = journeyData.lead || {};
      const defaultApplicant = {
        id: 1,
        label: "Applicant",
        fullName: "",
        contactNumber: lead.mobile || "",
        email: lead.email || "",
        aadhaar: "",
        pan: "",
        dob: "",
        age: "",
        nationality: "Indian",
        religion: "",
        caste: "",
        bureauDeviation: "",
        incomeConsidered: "",
        applyingAs: "",
        entityType: "",
        employmentType: "",
        proposedPropertyOwner: "",
        qualification: "",
        gender: "",
        fatherName: "",
        motherName: "",
        maritalStatus: "",
        spouseName: "",
        lsi: "",
        premiseOwnership: "",
        livingMonths: "",
        familyMembers: "",
        earningMembers: "",
        dependents: "",
        propertyOwner: "",
        relationship: "",
        currentAddress: "",
        currentLandmark: "",
        pincode: "",
        district: "",
        city: "",
        state: "",
        stayingYears: "",
        sameAsCurrent: false,
        permanentAddress: "",
        permanentLandmark: "",
        permanentPincode: "",
        permanentDistrict: "",
        permanentCity: "",
        permanentState: "",
        permanentStayingYears: "",
      };
      const initial = [defaultApplicant];
      setApplicants(initial);
      updateApplicants(initial);
      setFormData(defaultApplicant);
    }
  }, [journeyData.applicants, journeyData.lead, activeTab]);

  // Update main applicant if Lead data changes
  useEffect(() => {
    if (applicants.length > 0 && journeyData.lead) {
      const lead = journeyData.lead;
      const updated = applicants.map((app, idx) => {
        if (idx === 0) {
          return {
            ...app,
            contactNumber: lead.mobile || app.contactNumber,
            email: lead.email || app.email,
          };
        }
        return app;
      });
      if (JSON.stringify(updated) !== JSON.stringify(applicants)) {
        setApplicants(updated);
        updateApplicants(updated);
      }
    }
  }, [journeyData.lead]);

  // ── NEW: Business Rule Validation
  const validateConditions = () => {
    const hasCoApplicant = applicants.length >= 2;
    const hasFemale = applicants.some((app) => app.gender === "Female");
    const hasIncomeYes = applicants.some((app) => app.incomeConsidered === "Yes");

    return {
      hasCoApplicant,
      hasFemale,
      hasIncomeYes,
      isValid: hasCoApplicant && hasFemale && hasIncomeYes,
    };
  };

  const validation = validateConditions();

  // ── Handle input change (same as before)
  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    let updatedValue = type === "checkbox" ? checked : value;

    if (
      name.includes("Name") ||
      name === "fullName" ||
      name === "relationship" ||
      name.includes("City") ||
      name.includes("District") ||
      name.includes("State")
    ) {
      updatedValue = value.replace(/[^A-Za-z\s]/g, "");
    }
    if (name === "aadhaar") updatedValue = value.replace(/\D/g, "").slice(0, 12);
    if (name === "pan")
      updatedValue = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
    if (name.toLowerCase().includes("pincode"))
      updatedValue = value.replace(/\D/g, "").slice(0, 6);

    if (name === "dob") {
      const birthDate = new Date(value);
      const today = new Date();
      let years = today.getFullYear() - birthDate.getFullYear();
      let months = today.getMonth() - birthDate.getMonth();
      let days = today.getDate() - birthDate.getDate();
      if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }
      const newData = { ...formData, dob: value, age: `${years} Years ${months} Months ${days} Days` };
      setFormData(newData);
      const updatedApplicants = applicants.map((app, i) =>
        i === activeTab ? { ...app, ...newData } : app
      );
      updateApplicants(updatedApplicants);
      return;
    }

    const newData = { ...formData, [name]: updatedValue };
    setFormData(newData);
    const updatedApplicants = applicants.map((app, i) =>
      i === activeTab ? { ...app, ...newData } : app
    );
    updateApplicants(updatedApplicants);
  };

  const addApplicant = () => {
    const confirmed = window.confirm("Do you want to add a new Co-Applicant?");
    if (!confirmed) return;
    const newApplicant = {
      id: Date.now(),
      label: `${applicants.length}. Co-Applicant`,
      fullName: "",
      contactNumber: "",
      email: "",
      aadhaar: "",
      pan: "",
      dob: "",
      age: "",
      nationality: "Indian",
      religion: "",
      caste: "",
      bureauDeviation: "",
      incomeConsidered: "",
      applyingAs: "",
      entityType: "",
      employmentType: "",
      proposedPropertyOwner: "",
      qualification: "",
      gender: "",
      fatherName: "",
      motherName: "",
      maritalStatus: "",
      spouseName: "",
      lsi: "",
      premiseOwnership: "",
      livingMonths: "",
      familyMembers: "",
      earningMembers: "",
      dependents: "",
      propertyOwner: "",
      relationship: "",
      currentAddress: "",
      currentLandmark: "",
      pincode: "",
      district: "",
      city: "",
      state: "",
      stayingYears: "",
      sameAsCurrent: false,
      permanentAddress: "",
      permanentLandmark: "",
      permanentPincode: "",
      permanentDistrict: "",
      permanentCity: "",
      permanentState: "",
      permanentStayingYears: "",
    };
    const updated = [...applicants, newApplicant];
    setApplicants(updated);
    updateApplicants(updated);
    setActiveTab(updated.length - 1);
  };

  const removeApplicant = (index) => {
    if (index === 0) return;
    const confirmed = window.confirm("Are you sure you want to delete this Co-Applicant?");
    if (!confirmed) return;
    const updated = applicants.filter((_, i) => i !== index);
    const relabeled = updated.map((item, idx) => ({
      ...item,
      label: idx === 0 ? "Applicant" : `${idx}. Co-Applicant`,
    }));
    setApplicants(relabeled);
    updateApplicants(relabeled);
    if (activeTab >= relabeled.length) setActiveTab(relabeled.length - 1);
  };

  const renderInput = (label, name, type = "text", required = false, readOnly = false, placeholder = "") => (
    <div className="col-lg-3 col-md-4 col-sm-6">
      <label className="form-label small text-secondary fw-semibold d-block text-start">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <input
        type={type}
        name={name}
        readOnly={readOnly}
        value={formData[name] || ""}
        onChange={handleInput}
        className="form-control p-2"
        placeholder={placeholder || `Enter ${label}`}
      />
    </div>
  );

  const renderSelect = (label, name, options, required = false) => (
    <div className="col-lg-3 col-md-4 col-sm-6">
      <label className="form-label small text-secondary fw-semibold d-block text-start">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      <select name={name} value={formData[name] || ""} onChange={handleInput} className="form-select">
        <option value="">Select {label}</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  // ── Save & Next (only allowed when ALL conditions are met)
  const handleSaveNext = () => {
    if (!validation.isValid) return; // extra safety

    const updated = applicants.map((app, i) => (i === activeTab ? { ...app, ...formData } : app));
    updateApplicants(updated);
    markSectionComplete("applicant");
    if (onNext) onNext();
  };

  return (
    <>
      <style>{`
        .form-control{font-size:15px;padding:8px;padding-left:1.3vw;font-weight:400;color:#a0a0a0;margin-bottom:.7vh;box-shadow:none;}
        .form-select{font-size:15px;padding:8px;padding-left:1.3vw;font-weight:400;color:#a0a0a0;margin-bottom:.7vh;box-shadow:none;}
        .form-control::placeholder{color:#a0a0a0;opacity:1;font-size:13px;}
        .form-control[readonly]{background-color:#f3f4f6!important;color:#6c757d!important;border:1px solid #dcdfe4;cursor:not-allowed;opacity:1;}
      `}</style>

      <div className="container-fluid py-4">
        <div className="card border-0 shadow rounded-4">
          <div className="card-body">
            {/* Header */}
            <div className="d-flex justify-content-end align-items-center flex-wrap gap-3 mb-4">
              <button type="button" className="btn btn-primary" onClick={addApplicant}>
                + Add Co-Applicant
              </button>
            </div>

            {/* Applicant Tabs */}
            <div className="d-flex flex-wrap border-bottom mb-4">
              {applicants.map((app, index) => (
                <div
                  key={app.id}
                  className={`d-flex align-items-center px-3 py-2 border-bottom border-3 ${
                    activeTab === index ? "border-primary text-dark fw-semibold" : "border-transparent text-secondary"
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveTab(index)}
                >
                  {app.label}
                  {index !== 0 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-danger ms-2 py-0 px-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeApplicant(index);
                      }}
                    >
                      🗑
                    </button>
                  )}
                </div>
              ))}
            </div>

            <h5 className="fw mb-0 text-start mb-4 fs-6">
              {activeTab === 0 ? "Applicant Details" : `${activeTab}. Co-Applicant Details`}
            </h5>

            <form className="row g-3">
              {renderInput("Full Name", "fullName", "text", true)}
              {renderInput("Contact Number", "contactNumber", "number", false, activeTab === 0)}
              {renderInput("Email Address", "email", "email", false, activeTab === 0)}
              {renderInput("Aadhaar Card Number", "aadhaar", "number", true)}
              {renderInput("PAN Number", "pan", "text", true)}
              {renderInput("Date of Birth", "dob", "date", true)}
              {renderInput("Age", "age", "text", false, true)}

              {renderSelect("Nationality", "nationality", ["Indian"], true)}
              {renderSelect("Religion", "religion", ["Hinduism", "Islam", "Sikhism", "Buddhism", "Jainism", "Christianity"], true)}
              {renderSelect("Caste", "caste", ["General", "OBC", "SC", "CT"], true)}
              {renderSelect("Bureau Deviation", "bureauDeviation", ["Yes", "No"], true)}
              {renderSelect("Is Income Considered", "incomeConsidered", ["Yes", "No"], true)}
              {renderSelect("Applying As", "applyingAs", ["Business", "Individual"], true)}

              {formData.applyingAs === "Business" &&
                renderSelect("Entity Type", "entityType", [
                  "Sole Proprietor",
                  "Partnership",
                  "Private Limited",
                  "Public Limited",
                  "Limited Liability Partnership",
                  "One Person Company",
                ])}
              {formData.applyingAs === "Individual" &&
                renderSelect("Employment Type", "employmentType", [
                  "Salaried",
                  "Self Employed Professional",
                  "Self Employed Non-Professional",
                  "House Wife",
                  "Pension/Retried",
                  "Other",
                ])}

              {renderSelect("Proposed Property Owner", "proposedPropertyOwner", ["Yes", "No"], true)}
              {renderSelect("Qualification", "qualification", ["10th", "12th", "Graduation", "Post Graduation"], true)}
              {renderSelect("Gender", "gender", ["Male", "Female", "Other"], true)}

              {renderInput("Father Full Name", "fatherName", "text", true)}
              {renderInput("Mother Full Name", "motherName", "text", true)}
              {renderSelect("Marital Status", "maritalStatus", ["Single", "Married", "Divorced", "Widowed", "Separated"], true)}
              {formData.maritalStatus === "Married" && renderInput("Spouse Full Name", "spouseName")}

              {renderSelect("Living Standard Indicators (LSI)", "lsi", ["Yes", "No"], true)}
              {renderSelect("Premise Ownership", "premiseOwnership", ["Owned", "Rented", "Leased", "Company Provided", "Other"], true)}

              {renderInput("Living In Residence (Months)", "livingMonths", "number", true)}
              {renderInput("Numbers Of Family Members", "familyMembers", "number", true)}
              {renderInput("Numbers Of Earning Members", "earningMembers", "number", true)}
              {renderInput("Numbers Of Dependents", "dependents", "number", true)}

              {renderSelect("Property Owner", "propertyOwner", ["Yes", "No"], true)}
              {renderInput("Relationship", "relationship", "text", true)}

              <hr className="my-4" />
              <h5 className="fw text-start fs-6">Current Address</h5>
              {renderInput("Address", "currentAddress", "text", true)}
              {renderInput("Landmark", "currentLandmark", "text", true)}
              {renderInput("Pincode", "pincode", "number", true)}
              {renderInput("District", "district", "text", true)}
              {renderInput("City", "city", "text", true)}
              {renderInput("State", "state", "text", true)}
              {renderInput("Staying (Years)", "stayingYears", "number", true)}

              <div className="col-12 d-flex justify-content-end">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    name="sameAsCurrent"
                    checked={formData.sameAsCurrent || false}
                    onChange={handleInput}
                  />
                  <label className="form-check-label fw-semibold fs-6" style={{ color: "#6c757d", fontSize: ".8rem", fontWeight: 500 }}>
                    Same As Current Address
                  </label>
                </div>
              </div>

              {!formData.sameAsCurrent && (
                <>
                  <h5 className="fw mt-3 text-start fs-6">Permanent Address</h5>
                  {renderInput("Address", "permanentAddress", "text", true)}
                  {renderInput("Landmark", "permanentLandmark", "text", true)}
                  {renderInput("Pincode", "permanentPincode", "number", true)}
                  {renderInput("District", "permanentDistrict", "text", true)}
                  {renderInput("City", "permanentCity", "text", true)}
                  {renderInput("State", "permanentState", "text", true)}
                  {renderInput("Staying (Years)", "permanentStayingYears", "number", true)}
                </>
              )}

              {/* ── NEW: Validation Messages + Disabled Button ── */}
              <div className="col-12 mt-4">
                {!validation.isValid && (
                  <div className="alert alert-danger">
                    <strong>Before proceeding, please fix the following:</strong>
                    <ul className="mb-0">
                      {!validation.hasCoApplicant && <li>• At least <strong>one Co-Applicant</strong> is required</li>}
                      {!validation.hasFemale && <li>• At least <strong>one Female</strong> applicant is required</li>}
                      {!validation.hasIncomeYes && <li>• At least <strong>one applicant</strong> must have "Income Considered = Yes"</li>}
                    </ul>
                  </div>
                )}
              </div>

              <div className="col-12 d-flex justify-content-between mt-3 border-top pt-4">
                <button type="button" className="btn btn-outline-secondary px-4" onClick={onPrev}>
                  ← Back
                </button>

                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={handleSaveNext}
                  disabled={!validation.isValid}
                >
                  Save &amp; Next →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ApplicantForm;