import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "../ui/button";

const ChangeLanguage = () => {
  const activeLang = localStorage.getItem("@lang") || "ar";

  const { t } = useTranslation();
  const languages = ["ar", "en"];

  const onlanguagechange = (lang: string) => {
    if (lang === activeLang) {
      return;
    }

    localStorage.setItem("@lang", lang);
    window.location.reload();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle Language</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-32 bg-background">
        {languages.map((lang: string, index: number) => (
          <DropdownMenuCheckboxItem
            checked={activeLang === lang}
            onCheckedChange={() => onlanguagechange(lang)}
            key={index}
            className="cursor-pointer"
          >
            <span className="font-semibold">
              {t("langs." + lang)}
            </span>
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChangeLanguage;
