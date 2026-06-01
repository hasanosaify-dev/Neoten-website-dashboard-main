import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popoverDialog";
import { useRef, useState } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import { t } from "i18next";
import { useTranslation } from "react-i18next";

type TItem = {
  id: string;
  name: string;
  alt_name?: string;
  name_ar?: string;
  name_en?: string;
};

interface SelectMultiProps {
  items: TItem[];
  values: TItem[];
  setValue: (value: TItem[]) => void;
  onSearchChange?: (value: string) => void;
  searchValue?: string;
  disabled?: boolean;
}

const SelectMulti = ({
  items,
  values,
  setValue,
  onSearchChange,
  searchValue,
  disabled,
}: SelectMultiProps) => {
  const [open, setOpen] = useState(false);
  const widthRef = useRef<HTMLButtonElement>(null);
  const { i18n } = useTranslation();

  const [selectedItems, setSelectedItems] = useState<TItem[]>([...values]);

  const handleSelect = (item: TItem) => {
    if (item.id === "all") {
      setSelectedItems([item]);
      setValue(items);
      setOpen(false);
    } else {
      const filteredItems = selectedItems.filter((val) => val.id !== "all");

      const itemIndex = filteredItems.findIndex((val) => val.id === item.id);

      if (itemIndex === -1) {
        setSelectedItems([...filteredItems, item]);
        setValue([...filteredItems, item]);
      } else {
        setSelectedItems(filteredItems.filter((val) => val.id !== item.id));
        setValue(filteredItems.filter((val) => val.id !== item.id));
      }
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between rounded-full h-auto min-h-11"
          ref={widthRef}
          disabled={disabled}
          onClick={() => {
            setOpen(!open);
          }}
        >
          {selectedItems.length > 0 ? (
            <div className="flex gap-2 flex-wrap">
              {selectedItems.map((item) => (
                <span
                  key={item.id}
                  className="px-2 py-1 bg-gray-100 rounded text-sm"
                >
                  <span>
                    {i18n.language === "ar"
                      ? item.alt_name || item.name_ar
                      : item.name || item.name_en}
                  </span>
                </span>
              ))}
            </div>
          ) : (
            <span>{t("select-option")}</span>
          )}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-full p-0 !min-w-[250px]"
        align="start"
        style={{
          width: widthRef?.current?.clientWidth,
        }}
      >
        <Command key={JSON.stringify(items)}>
          <CommandInput
            placeholder="Search option..."
            value={searchValue}
            onValueChange={(e) => {
              if (onSearchChange) onSearchChange(e);
            }}
            autoFocus
          />

          <CommandList>
            <ScrollArea className="max-h-48 overflow-auto">
              <CommandEmpty>{t("no-option-found")}</CommandEmpty>

              <CommandGroup>
                {items.map((option) => (
                  <CommandItem
                    key={option.id}
                    value={option.id}
                    onSelect={() => {
                      handleSelect(option);
                    }}
                  >
                    <CheckIcon
                      className={cn(
                        "mr-2 h-4 w-4",
                        selectedItems?.findIndex(
                          (val) => val.id === option.id
                        ) !== -1
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />

                    {i18n.language === "ar"
                      ? option.alt_name || option.name_ar
                      : option.name || option.name_en}
                  </CommandItem>
                ))}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SelectMulti;
