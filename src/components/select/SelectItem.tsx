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
} from "@/components/ui/popoverDialog";
import { CheckIcon, ChevronsUpDownIcon, LoaderIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type SelectItemProps = {
  items: any[];
  value: number | string | undefined;
  setValue: (value: number | string | undefined) => void;
  isLoading?: boolean;
  className?: string;
  clearable?: boolean;
};

const SelectItem = ({
  items,
  value,
  setValue,
  isLoading,
  className,
  clearable = true,
}: SelectItemProps) => {
  const [open, setOpen] = useState(false);
  const {
    t,
    i18n: { language },
  } = useTranslation();

  const filteredItems = items.map((item) => ({
    ...item,
    name:
      typeof item?.name === "string"
        ? item?.name
        : item?.name?.[language || "ar"],
  }));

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
          disabled={!items.length}
        >
          <span>
            {value
              ? filteredItems.find((item) => item.id == value)?.name
              : t("select-item")}
          </span>

          <span className="flex items-center gap-2 ms-auto">
            {isLoading ? (
              <LoaderIcon className="h-4 w-4 shrink-0 animate-spin" />
            ) : value && clearable ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setValue("");
                }}
                className="text-muted-foreground hover:text-destructive"
              >
                <XIcon className="h-4 w-4" />
              </button>
            ) : (
              <ChevronsUpDownIcon className="h-4 w-4 shrink-0 opacity-50" />
            )}
          </span>
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder={t("search-for-items")} />

          <CommandList>
            <CommandEmpty>No item found.</CommandEmpty>
            <CommandGroup>
              {filteredItems?.map((item) => (
                <CommandItem
                  value={item.name}
                  key={item.id}
                  onSelect={() => {
                    setValue(item.id);
                    setOpen(false);
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      item.id === value ? "opacity-100" : "opacity-0"
                    )}
                  />

                  {item.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SelectItem;
