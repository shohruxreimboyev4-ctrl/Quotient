import React, { useState } from "react";
import { FiChevronRight } from "react-icons/fi";

const BreadCrumb = () => {
  const [activeTab, setActiveTab] = useState("Day");

  const breadcrumbs = [
    { label: "CRM", path: "/crm" },
    { label: "Account", path: "/account" },
    { label: "Account Details", path: "/account-details" },
  ];

  const tabs = ["Day", "Week", "Year"];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="mx-auto px-4 sm:px-6" style={{ maxWidth: "1440px" }}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-3 gap-3">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center gap-2">
                <button
                  className={`hover:text-purple-600 transition-colors ${
                    index === breadcrumbs.length - 1
                      ? "font-semibold text-gray-900"
                      : "text-gray-500"
                  }`}
                >
                  {crumb.label}
                </button>

                {index < breadcrumbs.length - 1 && (
                  <FiChevronRight size={14} className="text-gray-400" />
                )}
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreadCrumb;
