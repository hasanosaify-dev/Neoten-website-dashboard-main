import { FC, useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  LogOutIcon,
  XIcon,
  ChevronRightIcon,
  BadgeHelpIcon,
  SettingsIcon,
  FolderKanbanIcon,
  StarIcon,
  Users2Icon,
  MessageCircleQuestionMarkIcon,
  GalleryHorizontalEndIcon,
  ImagesIcon,
  GalleryHorizontalIcon,
  BriefcaseBusinessIcon,
  FileUserIcon,
} from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

import useLogout from "@/hooks/useLogout";
import Image from "../components/common/Image";

interface RouterInterface {
  title: string;
  icon: JSX.Element;
  path?: string;
  children?: RouterInterface[];
}

const routes: RouterInterface[] = [
  {
    title: "dashboard",
    icon: <Home size={24} />,
    path: "/",
  },
  {
    title: "services",
    icon: <FolderKanbanIcon size={24} />,
    path: "/services",
  },
  {
    title: "gallery-types",
    icon: <GalleryHorizontalEndIcon size={24} />,
    path: "/gallery-types",
  },
  {
    title: "gallery-items",
    icon: <ImagesIcon size={24} />,
    path: "/gallery-items",
  },
  {
    title: "slides",
    icon: <GalleryHorizontalIcon size={24} />,
    path: "/slides",
  },
  {
    title: "vacancies",
    icon: <BriefcaseBusinessIcon size={24} />,
    path: "/vacancies",
  },
  {
    title: "job-applications",
    icon: <FileUserIcon size={24} />,
    path: "/job-applications",
  },
  {
    title: "team",
    icon: <Users2Icon size={24} />,
    path: "/team",
  },
  {
    title: "faqs",
    icon: <BadgeHelpIcon size={24} />,
    path: "/faqs",
  },
  {
    title: "contact-messages",
    icon: <MessageCircleQuestionMarkIcon size={24} />,
    path: "/messages",
  },
  {
    title: "reviews",
    icon: <StarIcon size={24} />,
    path: "/reviews",
  },
  {
    title: "settings",
    icon: <SettingsIcon size={24} />,
    path: "/settings",
  },
];

const SideBar: FC = () => {
  const location = useLocation();
  const menuContainer = useRef<HTMLElement | null>(null);
  const { user } = useSelector((state: RootState) => state.user);
  const { handleLogged } = useLogout();
  const { t } = useTranslation();
  const [activeLevel, setActiveLevel] = useState("");

  const openCloseMenu = useCallback(function (ev: React.MouseEvent) {
    const currentTarget = ev.target as HTMLElement | null;
    if (currentTarget === menuContainer?.current) {
      menuContainer?.current?.classList.add("hidden");
    }
  }, []);

  const closeMenu = useCallback(function () {
    menuContainer?.current?.classList.add("hidden");
  }, []);

  return (
    <aside
      className="w-full xl:max-w-[18rem] shrink-0 bg-gray-800/20 shadow-2xl shadow-gray-600/5 fixed xl:relative z-50 hidden xl:block"
      ref={menuContainer}
      data-type="menu"
      onClick={openCloseMenu}
    >
      <div className="w-full max-w-[18rem] bg-background sticky top-0 min-h-screen max-h-screen flex flex-col border-r rtl:border-r-none rtl:border-l border-border">
        <div className="w-full border-b border-b-border flex items-center justify-between p-4">
          <div className="mx-auto">
            <Link to="/" className="shrink-0">
              <Image
                src={"/logo.svg"}
                alt="website logo"
                className="w-44 h-auto mx-auto object-contain"
                width="128"
                height="63"
              />
            </Link>
          </div>
          <button
            className="shrink-0 text-muted-foreground flex xl:hidden items-center justify-center"
            onClick={closeMenu}
          >
            <XIcon size={18} />
          </button>
        </div>

        <div className="grid overflow-y-auto flex-1 py-4 px-2">
          <nav>
            <ul className="space-y-1">
              {routes.map((route: RouterInterface, index: string | number) => (
                <li key={index}>
                  {route.path ? (
                    <Link
                      to={route.path}
                      className={[
                        "w-full flex items-center gap-3 text-base py-2 px-3 rounded-lg transition duration-300",
                        new RegExp("^" + route.path + "$", "gi").test(
                          location.pathname
                        )
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted",
                      ].join(" ")}
                      title={t(route.title)}
                      aria-label={t(route.title)}
                    >
                      <span className="shrink-0">{route.icon}</span>
                      <span>{t(route.title)}</span>
                    </Link>
                  ) : (
                    <MultiLevelContainer
                      item={route}
                      isActive={activeLevel === route.title}
                      setIsActive={setActiveLevel}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="w-full border-t border-t-border flex items-center justify-between p-4">
          <Link to="/profile" className="shrink-0 inline-flex gap-4">
            <Image
              src={user?.image}
              className="shrink-0 w-10 h-10 rounded-full"
            />
            <div className="flex-1 grid">
              <p className="text-base font-bold tabular-nums">
                {user?.name || "UNKNOWN"}
              </p>
              <p className="text-sm font-medium text-muted-foreground line-clamp-1">
                {user?.email || "UNKNOWN"}
              </p>
            </div>
          </Link>
          <button
            className="shrink-0 text-muted-foreground flex items-center justify-center"
            onClick={handleLogged}
          >
            <LogOutIcon size={24} className="ltr:rotate-180" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;

const MultiLevelContainer = ({
  item,
  isActive,
  setIsActive,
}: {
  item: RouterInterface;
  isActive: boolean;
  setIsActive: Function;
}) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState(0);
  const [subChildrenIsActive, setSubChildrenIsActive] =
    useState<boolean>(false);

  useEffect(() => {
    if (isActive) {
      setMenuHeight(ref.current?.clientHeight || 0);
    } else {
      setMenuHeight(0);
      setSubChildrenIsActive(false);
    }
  }, [isActive, subChildrenIsActive]);

  return (
    <div>
      <button
        className={[
          "w-full flex items-center gap-3 text-base py-2 px-3 rounded-full transition duration-300 ",
          isActive ? "bg-muted text-primary" : "hover:bg-muted",
        ].join(" ")}
        title={t(item.title)}
        aria-label={t(item.title)}
        onClick={() => (isActive ? setIsActive("") : setIsActive(item.title))}
      >
        <span className="shrink-0">{item.icon}</span>

        <span className="flex-1 text-start">{t(item.title)}</span>

        <span className="shrink-0">
          <ChevronRightIcon
            className={`transition duration-150 ${
              isActive ? "rotate-90" : "rotate-0"
            }`}
          />
        </span>
      </button>

      <div
        style={{
          height: menuHeight,
          overflow: "hidden",
          transition: "height 0.3s ease-in-out",
        }}
      >
        <div className="py-2 ps-3 border-s border-gray-300" ref={ref}>
          {item?.children?.map(
            (route: RouterInterface, index: string | number) => (
              <Link
                to={route.path || "#"}
                key={index}
                className={[
                  "w-full flex items-center gap-3 text-base py-2 px-3 rounded-full transition duration-300",
                  new RegExp("^" + route.path + "$", "gi").test(
                    location.pathname
                  )
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted",
                ].join(" ")}
                title={t(route.title)}
                aria-label={t(route.title)}
              >
                <span className="shrink-0">{route.icon}</span>
                <span>{t(route.title)}</span>
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
};
