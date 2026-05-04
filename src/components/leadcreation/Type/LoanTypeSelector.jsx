import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./loanTypeSelector.css";

const LoanTypeSelector = () => {
  const navigate = useNavigate();

  const loanTypes = [
    {
      id: "home-loan",
      title: "Home Loan",
      description: "Buy your dream home",
      disabled: false,
    },
    {
      id: "lap",
      title: "LAP",
      description: "Use your property for LAP",
      disabled: false,
    },
    {
      id: "business-loan",
      title: "Business Loan",
      description: "Grow your business",
      disabled: false,
    },
    {
      id: "personal-loan",
      title: "Personal Loan",
      description: "Personal needs",
      disabled: true,
    },
  ];

  const handleSelect = (loan) => {
    if (loan.disabled) {
      alert("🚧 This loan type is coming soon!");
      return;
    }

    navigate("/lead/create/journey", {
      state: { selectedLoanType: loan.title },
    });
  };

  return (
    <div className="container-fluid py-5 bg-light min-vh-100">
      
      {/* Header */}
      <div className="d-flex justify-content-between mb-4">
        <h4 className="fw-semibold text-secondary">Select Loan Type</h4>
        <div className="text-primary small">
          Dashboard &gt; Lead &gt; Select Loan Type
        </div>
      </div>

      <div className="row justify-content-center g-4">
        {loanTypes.map((loan) => (
          <div key={loan.id} className="col-lg-3 col-md-6 col-sm-12">

            <div
              className={`premium-card ${loan.disabled ? "disabled" : ""}`}
              onClick={() => handleSelect(loan)}
            >

              {/* SVG Icon (same feel as screenshot) */}
              <div className="icon-wrapper">
                <svg
                  width="50"
                  height="50"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="#2563eb" strokeWidth="2"/>
                  <path d="M7 7h2M11 7h2M15 7h2M7 11h2M11 11h2M15 11h2M7 15h2M11 15h2M15 15h2" stroke="#2563eb" strokeWidth="2"/>
                </svg>
              </div>

              <h5>{loan.title}</h5>
              <p>{loan.description}</p>

              {!loan.disabled ? (
                <button className="select-btn">Select</button>
              ) : (
                <span className="coming-soon">Coming Soon</span>
              )}

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default LoanTypeSelector;