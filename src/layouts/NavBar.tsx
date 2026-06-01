import { useSelector } from "react-redux";
import { MenuIcon } from "lucide-react";
import { RootState } from "@/store";

import CurrentPageTitle from "@/components/common/CurrentPageTitle";
import ChangeLanguage from "@/components/common/ChangeLanguage";

export default function Header({ bordered = true }: { bordered?: boolean }) {
  const { token } = useSelector((state: RootState) => state.user);

  function openMenu() {
    const menu = document.querySelector('[data-type="menu"]') as HTMLElement;
    menu.classList.remove("hidden");
  }

  return (
    <header
      className={`h-16 flex items-center justify-between bg-background gap-4 px-6 py-4 sticky top-0 z-40 ${
        bordered ? "border-b border-b-border" : ""
      }`}
    >
      {token && (
        <button
          className="btn-with-icon bg-muted !text-gray-600 !rounded-full !p-2.5 xl:hidden hover:bg-muted/80"
          type="button"
          onClick={openMenu}
        >
          <MenuIcon size={18} />
        </button>
      )}

      <div>
        <div>{token ? <CurrentPageTitle /> : <></>}</div>
      </div>

      <ul className="flex items-center gap-2">
        <li>
          <ChangeLanguage />
        </li>
      </ul>
    </header>
  );
}
