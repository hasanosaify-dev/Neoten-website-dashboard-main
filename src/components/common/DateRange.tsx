import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, XIcon } from "lucide-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

interface DateRangeProps {
  value: { from: Date | undefined; to: Date | undefined };
  onSelect: (date: any) => void;
  className?: string;
  minDate?: Date;
  disabled?: boolean;
}

export default function DateRange({
  value,
  onSelect,
  className,
  minDate,
  disabled,
}: DateRangeProps) {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = React.useState(false);
  const [date, setDate] = React.useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: value?.from,
    to: value?.to || value?.from,
  });

  const handleSelect = (date: any) => {
    setDate(date);
    onSelect({ from: date.from, to: date.to || date.from });
  };

  const handleClear = () => {
    setDate({ from: undefined, to: undefined });
    onSelect({ from: undefined, to: undefined });
  };

  return (
    <div className="flex">
      <Popover onOpenChange={(open) => setIsOpen(open)} open={isOpen}>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            size={"sm"}
            className={cn(
              "w-[300px] justify-start font-normal gap-2 h-12 rounded-e-none",
              !date && "text-gray-400",
              className
            )}
            onClick={() => setIsOpen(true)}
            type="button"
            disabled={disabled}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date && date.from ? (
              <div className="flex gap-1">
                <span className="text-gray-500">
                  {date.from ? moment(value.from).format("YYYY/MM/DD") : ""}
                </span>

                <span className="font-semibold">{t("to")}</span>

                <span className="text-gray-500">
                  {date.to || value.from
                    ? moment(value.to || value.from).format("YYYY/MM/DD")
                    : ""}
                </span>
              </div>
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={date}
            onSelect={handleSelect}
            initialFocus
            fromDate={minDate ? minDate : undefined}
          />
        </PopoverContent>
      </Popover>
      <Button
        variant={"outline"}
        size={"sm"}
        className="w-12 h-12 border-s-0 rounded-s-none"
        onClick={handleClear}
        type="button"
      >
        <XIcon className="h-6 w-6" />
      </Button>
    </div>
  );
}
