import { cn } from "@/lib/utils";
import React from "react";

interface tabsProps {
  name: string;
  key: string;
  icon?: React.ReactNode;
}

interface customTabProps {
  className?: string;
  tabs?: tabsProps[];
  activeTab?: string;
  onTabChange?: (item: string) => void;
}

const CustomTab = ({
  className,
  tabs,
  activeTab,
  onTabChange,
}: customTabProps) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 flex-nowrap overflow-x-auto",
        className
      )}
    >
      {tabs?.map((item) => (
        <button
          key={item.key}
          onClick={() => onTabChange && onTabChange(item.key)}
          className={cn(
            "flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold",
            {
              "text-gray-700 bg-primary": activeTab === item.key,
              "text-gray-600 bg-gray-200": activeTab !== item.key,
            }
          )}
        >
          {item.icon && item.icon}
          <span>{item.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CustomTab;
