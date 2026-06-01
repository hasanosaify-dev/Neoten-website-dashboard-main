import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import SARIcon from "../SARIcon";

const PriceInput = ({
  value,
  max = 999999,
  onChange,
  className = "",
  ...props
}: {
  value: any;
  max?: number;
  className?: string;
  onChange?: (val: string) => void;
}) => {
  return (
    <div className="relative">
      <div className="w-14 h-10 absolute top-1/2 -translate-y-1/2 end-0 flex items-center justify-center text-muted-foreground">
        <SARIcon width={16} height={16} />
      </div>

      <Input
        type="text"
        className={cn("pe-14", className)}
        value={value}
        placeholder="0.00"
        onChange={(e) => {
          if (!isNaN(Number(e.target.value)) && e.target.value.length <= max) {
            onChange && onChange(e.target.value);
          }
        }}
        onFocus={(e) => e.target.select()}
        {...props}
      />
    </div>
  );
};

export default PriceInput;
