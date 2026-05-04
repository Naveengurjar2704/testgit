// create/index.jsx   ← FULL UPDATED FILE (Creation / Lead tab)
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

// ── NEW: Import LoanContext
import { useLoanContext } from "../../../../contexts/LoanContext";   // ← Adjust path if needed

const Lead = ({ onNext }) => {
  const { journeyData, updateSection, markSectionComplete } = useLoanContext();

  // Local state initialized from saved context data
  const [customerType, setCustomerType] = useState(journeyData.lead?.customerType || "");
  const [subLoanType, setSubLoanType] = useState(journeyData.lead?.subLoanType || "");
  const [sourceBy, setSourceBy] = useState(journeyData.lead?.sourceBy || "");
  const [email, setEmail] = useState(journeyData.lead?.email || "");
  const [mobile, setMobile] = useState(journeyData.lead?.mobile || "");
  const [loanAmount, setLoanAmount] = useState(journeyData.lead?.loanAmount || "");
  const [loanTenure, setLoanTenure] = useState(journeyData.lead?.loanTenure || "");
  const [affordableEMI, setAffordableEMI] = useState(journeyData.lead?.affordableEMI || "");

  // Sync with context if data changes from other tabs or page refresh
  useEffect(() => {
    if (journeyData.lead) {
      setCustomerType(journeyData.lead.customerType || "");
      setSubLoanType(journeyData.lead.subLoanType || "");
      setSourceBy(journeyData.lead.sourceBy || "");
      setEmail(journeyData.lead.email || "");
      setMobile(journeyData.lead.mobile || "");
      setLoanAmount(journeyData.lead.loanAmount || "");
      setLoanTenure(journeyData.lead.loanTenure || "");
      setAffordableEMI(journeyData.lead.affordableEMI || "");
    }
  }, [journeyData.lead]);

  // Check if ALL required fields are filled
  const isFormValid =
    customerType !== "" &&
    subLoanType !== "" &&
    email !== "" &&
    loanAmount !== "" &&
    loanTenure !== "" &&
    affordableEMI !== "";

  const handleNext = () => {
    if (isFormValid) {
      // ✅ Save all data to context (our mock backend)
      const leadData = {
        customerType,
        subLoanType,
        sourceBy,
        email,
        mobile,
        loanAmount,
        loanTenure,
        affordableEMI,
        loanType: "Loan Against Property", // kept as before
      };

      updateSection("lead", leadData);           // Save data
      markSectionComplete("lead");               // Mark section as done

      // Move to next tab (handled by LoanJourney)
      if (onNext) onNext();
    }
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body px-4 py-4">
          <form className="row g-4">

            {/* Loan Type */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Loan Type</label>
              <input
                type="text"
                className="form-control custom-input"
                value="Loan Against Property"
                readOnly
              />
            </div>

            {/* Customer Type */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Customer Type <span className="text-danger">*</span>
              </label>
              <select
                className="form-select custom-input"
                value={customerType}
                onChange={(e) => {
                  setCustomerType(e.target.value);
                  setSubLoanType(""); // Reset sub loan type
                }}
              >
                <option value="">Select Customer Type</option>
                <option value="New">New</option>
                <option value="Existing">Existing</option>
              </select>
            </div>

            {/* Sub Loan Type (Dynamic) */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Sub Loan Type <span className="text-danger">*</span>
              </label>
              <select
                className="form-select custom-input"
                value={subLoanType}
                onChange={(e) => setSubLoanType(e.target.value)}
                disabled={!customerType}
              >
                <option value="">Select Sub Loan Type</option>
                {customerType === "New" && <option value="New">New</option>}
                {customerType === "Existing" && (
                  <>
                    <option value="Balance Transfer">Balance Transfer</option>
                    <option value="Top Up">Top Up</option>
                  </>
                )}
              </select>
            </div>

            {/* Source By */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Source By</label>
              <input
                type="text"
                className="form-control custom-input"
                placeholder="Enter Source By"
                value={sourceBy}
                onChange={(e) => setSourceBy(e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                className="form-control custom-input"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Mobile */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">Mobile</label>
              <input
                type="number"
                className="form-control custom-input"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>

            {/* Loan Amount */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Loan Amount <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                className="form-control custom-input"
                placeholder="Enter the loan amount"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
              />
            </div>

            {/* Loan Tenure */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Loan Tenure (In Months) <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                className="form-control custom-input"
                placeholder="Enter the loan tenure"
                value={loanTenure}
                onChange={(e) => setLoanTenure(e.target.value)}
              />
            </div>

            {/* Affordable EMI */}
            <div className="col-lg-3 col-md-6">
              <label className="form-label">
                Affordable EMI <span className="text-danger">*</span>
              </label>
              <input
                type="number"
                className="form-control custom-input"
                placeholder="Enter Affordable EMI"
                value={affordableEMI}
                onChange={(e) => setAffordableEMI(e.target.value)}
              />
            </div>

            {/* Button */}
            <div className="col-12 text-end mt-3">
              <button
                type="button"
                className="btn next-btn"
                onClick={handleNext}
                disabled={!isFormValid}
              >
                Next →
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Lead;