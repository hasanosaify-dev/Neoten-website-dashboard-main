import { cn } from "@/lib/utils";

const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={cn(
        "w-full !ring-0 !outline-none px-3 h-11 text-sm rounded-lg border border-border bg-background shadow-2xl shadow-gray-800/5 text-foreground",
        className
      )}
      {...props}
    />
  );
};

export default Input;
