import React from "react";
import SidebarAction from "./SidebarAction";
import SidebarSection from "./SidebarSection";

import Avatar from "../assets/svg/Avatar.svg";
import { Plus, RefreshCw } from "lucide-react";

const Sidebar = () => {
  const accountInfo = [
    {
      title: "Account Name",
      items: [
        {
          text: "Truck Grear",
          icon: <Plus className="w-4 h-4 text-orange-600" />,
        },
      ],
    },
    {
      title: "Email",
      items: [
        { text: "Jillali@Onechanneladmin.Com" },
        { text: "Jillali@Onechanneladmin.Com" },
      ],
    },
    {
      title: "Phone Number",
      items: [{ text: "+1 344 434 4455" }, { text: "+1 344 434 4455" }],
    },
    {
      title: "Contact Owner",
      items: [{ text: "Suchithkumar@Onechanneladmin.Com" }],
    },
    { title: "Company Type", items: [{ text: "Partner" }] },
    { title: "Industry", items: [{ text: "Accounting" }] },
    { title: "Website", items: [{ text: "WWW.TRUCKGEAR.COM" }] },
    { title: "No of Employees", items: [{ text: "10" }] },
    {
      title: "Credit Limit",
      items: [
        { text: "$5000", icon: <Plus className="w-4 h-4 text-orange-600" /> },
      ],
    },
    {
      title: "Available Credit",
      items: [
        {
          text: "$806.71",
          icon: <RefreshCw className="w-4 h-4 text-orange-600" />,
        },
      ],
    },
  ];

  return (
    <div className="w-full max-w-[320px] md:max-w-[360px] lg:max-w-[400px] xl:max-w-[420px] flex flex-col gap-4">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Profile Image */}
          <img
            src={Avatar}
            alt="Profile"
            className="w-12 h-12 rounded-full object-cover"
          />

          {/* Name + BUSINESS badge */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-gray-800">Truck Grear</h2>
              <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                BUSINESS
              </span>
            </div>
            <p className="text-xs text-gray-700">jillali@onechanneladmin.com</p>
          </div>
        </div>

        {/* Status link */}
        <button className="text-orange-600 text-sm hover:text-orange-700">
          Status
        </button>
      </div>

      {/* Actions Card */}
      <div className="bg-white rounded-2xl shadow p-3 flex justify-between border border-gray-200">
        <SidebarAction />
      </div>

      {/* Account Info Sections Card */}
      <div className="bg-white rounded-2xl shadow p-4 flex flex-col gap-4">
        {accountInfo.map((section, idx) => (
          <SidebarSection
            key={idx}
            title={section.title}
            items={section.items}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
