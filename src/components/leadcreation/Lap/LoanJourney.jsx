// LoanJourney.jsx  ← FULL UPDATED FILE (Replace your existing one)
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import Lead from "./create/index";                    
import ApplicantForm from "./create/applicant/index";   
import IncomeDetailsForm from "./create/income/index";
import PropertyForm from "./create/property";
import ReferenceForm from "./create/refrence";

// Import Context
import { LoanProvider, useLoanContext } from "../../../contexts/LoanContext";

const LoanJourneyContent = () => {
  const { getVisibleTabs, canNavigateTo } = useLoanContext();
  const [activeTab, setActiveTab] = useState(0);

  const visibleTabList = getVisibleTabs();

  const handleTabClick = (index) => {
    if (canNavigateTo(index)) {
      setActiveTab(index);
    } else {
      alert("❌ Please complete all previous sections before proceeding.");
    }
  };

  // Smart Next: Skip "Bureau" if it's under development
  const getNextIndex = (currentIndex) => {
    let nextIndex = currentIndex + 1;

    // Skip Bureau tab (index 2 in original list)
    while (nextIndex < visibleTabList.length && visibleTabList[nextIndex] === "Bureau") {
      nextIndex++;
    }

    return nextIndex < visibleTabList.length ? nextIndex : currentIndex;
  };

  const getPrevIndex = (currentIndex) => {
    let prevIndex = currentIndex - 1;
    while (prevIndex >= 0 && visibleTabList[prevIndex] === "Bureau") {
      prevIndex--;
    }
    return prevIndex >= 0 ? prevIndex : currentIndex;
  };

  const renderTabContent = () => {
    const currentTabName = visibleTabList[activeTab];

    switch (currentTabName) {
      case "Creation":
        return <Lead onNext={() => setActiveTab(getNextIndex(activeTab))} />;

      case "Applicant":
        return (
          <ApplicantForm
            onNext={() => setActiveTab(getNextIndex(activeTab))}
            onPrev={() => setActiveTab(getPrevIndex(activeTab))}
          />
        );

      case "Bureau":
        return (
          <div className="text-center py-5">
            <h5 className="fw-semibold">Bureau Check</h5>
            <p className="text-muted">This section is under development.</p>
          </div>
        );

      case "Income":
        return (
          <IncomeDetailsForm
            onNext={() => setActiveTab(getNextIndex(activeTab))}
            onPrev={() => setActiveTab(getPrevIndex(activeTab))}
          />
        );

      case "Property":
        return (
          <PropertyForm
            onNext={() => setActiveTab(getNextIndex(activeTab))}
            onPrev={() => setActiveTab(getPrevIndex(activeTab))}
          />
        );

      case "Reference":
        return (
          <ReferenceForm
            onNext={() => setActiveTab(getNextIndex(activeTab))}
            onPrev={() => setActiveTab(getPrevIndex(activeTab))}
          />
        );

      default:
        return (
          <div className="text-center py-5">
            <h5 className="fw-semibold">Coming Soon</h5>
            <p className="text-muted">This tab is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      {/* Header */}
      <div className="d-flex justify-content-between mb-3">
        <h4 className="fw-semibold text-secondary">Loan Journey</h4>
        <div className="text-primary small">
          Dashboard &gt; Loan Journey
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4">
        {/* Dynamic Tabs */}
        <div className="loan-tabs d-flex">
          {visibleTabList.map((tab, i) => (
            <div
              key={i}
              className={`tab-item ${i === activeTab ? "active" : ""}`}
              onClick={() => handleTabClick(i)}
              style={{
                cursor: canNavigateTo(i) ? "pointer" : "not-allowed",
                opacity: canNavigateTo(i) ? 1 : 0.5,
              }}
            >
              <div className="tab-icon">📄</div>
              {tab}
            </div>
          ))}
        </div>

        <div className="card-body px-4 py-4">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

// Main Export
const LoanJourney = () => {
  return (
    <LoanProvider>
      <LoanJourneyContent />
    </LoanProvider>
  );
};

export default LoanJourney;