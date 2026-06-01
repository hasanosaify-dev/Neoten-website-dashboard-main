"use client";

import countries from "@/data/countries.json";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

const SelectTimezone = ({
  className,
  onChange,
  value,
}: {
  className?: string;
  onChange: (value: string | undefined) => void;
  value: number | string | undefined;
}) => {
  const [open, setOpen] = useState(false);

  const allTimezones = countries.map((item) => item.timezones).flat();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn(
            "justify-between w-full h-12 rounded-lg",
            !value && "text-muted-foreground",
            className
          )}
        >
          {value
            ? allTimezones.find((item) => item?.zoneName == value)?.zoneName
            : "Select item..."}
          <div className="flex items-center gap-2 ms-auto">
            {value ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(undefined);
                }}
                className="text-muted-foreground hover:text-destructive"
              >
                <XIcon className="h-4 w-4" />
              </button>
            ) : (
              <ChevronsUpDownIcon className="h-4 w-4 shrink-0 opacity-50" />
            )}
          </div>
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search item..." />

          <CommandList>
            <CommandEmpty>No item found.</CommandEmpty>
            <CommandGroup>
              {allTimezones?.map((item) => (
                <CommandItem
                  value={item?.zoneName}
                  key={item?.zoneName}
                  onSelect={() => {
                    onChange(item?.zoneName);
                    setOpen(false);
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      item?.zoneName === value ? "opacity-100" : "opacity-0"
                    )}
                  />

                  <span>{item?.zoneName}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SelectTimezone;

export interface Country {
  id: number;
  name: string;
  iso3: string;
  iso2: string;
  numeric_code: string;
  phone_code: string;
  capital: string;
  currency: string;
  currency_name: string;
  currency_symbol: string;
  tld: string;
  native: string;
  region: string;
  region_id: string;
  subregion: string;
  subregion_id: string | null;
  nationality: string;
  timezones: Timezone[];
  translations: Translations;
  latitude: string;
  longitude: string;
  emoji: string;
  emojiU: string;
}

export interface Timezone {
  zoneName: string;
  gmtOffset: number;
  gmtOffsetName: string;
  abbreviation: string;
  tzName: string;
}

export interface Translations {
  [key: string]: string;
}
