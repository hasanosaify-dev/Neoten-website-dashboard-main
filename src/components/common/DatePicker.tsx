import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popoverDialog";
import { CalendarIcon } from "lucide-react";
import moment from "moment";

interface DatePickerProps {
  value?: Date;
  onSelect: (date: Date | string) => void;
  className?: string;
}

export function DatePicker({ value, onSelect, className }: DatePickerProps) {
  const [date, setDate] = React.useState<Date | undefined>(value);

  const handleSelect = (date: any) => {
    setDate(date);
    onSelect(moment(date).format("YYYY-MM-DD"));
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start font-normal gap-2 h-12 rounded-lg",
            !date && "text-gray-400",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {date ? moment(date).format("DD-MM-YYYY") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleSelect}
          initialFocus
          yearRange={20}
          fixedWeeks
        />
      </PopoverContent>
    </Popover>
  );
}
