import React from "react";

const SidebarSection = ({ title, items }) => {
  return (
    <div className="mt-6">
      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
        {title}
      </h3>
      <div className="flex flex-col gap-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="text-sm text-gray-700 flex justify-between items-center"
          >
            <span>{item.text}</span>
            {item.icon && <span>{item.icon}</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarSection;
