// contexts/LoanContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const STORAGE_KEY = "loanApplicationData_v1"; // versioned so we can change structure later

const LoanContext = createContext();

export const useLoanContext = () => {
  const context = useContext(LoanContext);
  if (!context) {
    throw new Error("useLoanContext must be used within LoanProvider");
  }
  return context;
};

export const LoanProvider = ({ children }) => {
  // ── Main journey data (this is our "mock backend")
  const [journeyData, setJourneyData] = useState({
    lead: {},                    // Creation / Lead form data
    applicants: [],              // Array of applicants (main + co-applicants)
    bureau: {},                  // Bureau check data (future)
    income: {},                  // Income details (can be per applicant later)
    property: {},                // Property details
    reference: {},               // Reference details
    banking: {},                 // Banking details (future)
    documents: {},               // Documents (future)
    submit: {}                   // Final submit data
  });

  // ── Track which sections are fully completed
  const [completedSections, setCompletedSections] = useState({
    lead: false,
    applicant: false,
    bureau: false,
    income: false,
    property: false,
    reference: false,
    banking: false,
    documents: false,
    submit: false
  });

  // Load saved data from localStorage when app starts
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        setJourneyData(parsed.journeyData || journeyData);
        setCompletedSections(parsed.completedSections || completedSections);
      }
    } catch (error) {
      console.error("Failed to load loan data from localStorage:", error);
    }
  }, []);

  // Auto-save to localStorage whenever data or completion status changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          journeyData,
          completedSections,
        })
      );
    } catch (error) {
      console.error("Failed to save loan data to localStorage:", error);
    }
  }, [journeyData, completedSections]);

  // ── Update any section (lead, applicants, income, etc.)
  const updateSection = (sectionName, newData) => {
    setJourneyData((prev) => ({
      ...prev,
      [sectionName]: {
        ...prev[sectionName],
        ...newData,
      },
    }));
  };

  // Special handler for applicants (because we have multiple)
  const updateApplicants = (newApplicantsArray) => {
    setJourneyData((prev) => ({
      ...prev,
      applicants: newApplicantsArray,
    }));
  };

  // Mark a section as completed (used on "Save & Next")
  const markSectionComplete = (sectionName) => {
    setCompletedSections((prev) => ({
      ...prev,
      [sectionName]: true,
    }));
  };

  // Reset a section's completion (if user wants to edit again)
  const resetSectionCompletion = (sectionName) => {
    setCompletedSections((prev) => ({
      ...prev,
      [sectionName]: false,
    }));
  };

  // ── Dynamic visible tabs + business rules / conditions
  const getVisibleTabs = () => {
    const baseTabs = [
      "Creation",
      "Applicant",
      "Bureau",
      "Income",
      "Property",
      "Reference",
      "Banking",
      "Documents",
      "Submit",
    ];

    let visibleTabs = [...baseTabs];

    // ── CONDITION 1: Hide "Income" tab if NO applicant has "incomeConsidered" = "Yes"
    const hasIncomeConsidered = journeyData.applicants?.some(
      (app) => app.incomeConsidered === "Yes" || app.incomeConsidered === true
    );

    if (!hasIncomeConsidered) {
      visibleTabs = visibleTabs.filter((tab) => tab !== "Income");
    }

    // ── You can add more conditions here easily:
    // Example: if (journeyData.lead.loanAmount < 500000) hide "Property" etc.
    // Example: if (journeyData.applicants.length === 0) hide later tabs

    return visibleTabs;
  };

  // ── Check if user is allowed to navigate to a particular tab index
  const canNavigateTo = (targetIndex) => {
    const visibleTabs = getVisibleTabs();
    const targetTabName = visibleTabs[targetIndex];

    // Must complete all previous visible tabs
    for (let i = 0; i < targetIndex; i++) {
      const prevTabName = visibleTabs[i];
      const sectionKey = prevTabName.toLowerCase(); // "Creation" → "creation" (lead)

      // Special mapping for "Creation" → "lead"
      const completionKey =
        sectionKey === "creation" ? "lead" : sectionKey;

      if (!completedSections[completionKey]) {
        return false;
      }
    }

    return true;
  };

  // Clear everything (useful for testing or new application)
  const clearAllData = () => {
    if (window.confirm("Clear all loan data and start fresh?")) {
      localStorage.removeItem(STORAGE_KEY);
      setJourneyData({
        lead: {},
        applicants: [],
        bureau: {},
        income: {},
        property: {},
        reference: {},
        banking: {},
        documents: {},
        submit: {},
      });
      setCompletedSections({
        lead: false,
        applicant: false,
        bureau: false,
        income: false,
        property: false,
        reference: false,
        banking: false,
        documents: false,
        submit: false,
      });
    }
  };

  const value = {
    journeyData,
    completedSections,
    updateSection,
    updateApplicants,
    markSectionComplete,
    resetSectionCompletion,
    getVisibleTabs,
    canNavigateTo,
    clearAllData,
  };

  return (
    <LoanContext.Provider value={value}>{children}</LoanContext.Provider>
  );
};