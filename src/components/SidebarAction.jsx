import React from "react";
import { Mail, Phone, MessageSquare, Calendar } from "lucide-react";

const SidebarAction = () => {
  const actions = [
    { icon: <Mail className="w-5 h-5" />, label: "Email" },
    { icon: <Phone className="w-5 h-5" />, label: "Call" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "Message" },
    { icon: <Calendar className="w-5 h-5" />, label: "Calendar" },
  ];

  return (
    <div className="flex justify-between w-full">
      {actions.map((action, i) => (
        <button
          key={i}
          className={`flex flex-col items-center py-2 flex-1 ${
            i !== actions.length - 1 ? "border-r border-gray-200" : ""
          }`}
        >
          {action.icon}
          <span className="text-xs mt-1">{action.label}</span>
        </button>
      ))}
    </div>
  );
};

export default SidebarAction;
