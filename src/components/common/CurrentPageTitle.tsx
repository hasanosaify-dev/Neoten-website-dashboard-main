import { setPageTitle } from "@/store/reducer/appSlice";
import { RootState } from "@/store";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const pages: Record<string, string> = {
  "/": "dashboard",
  "/users": "users",
  "/slides": "slides",
  "/settings": "settings",
  "/reviews": "reviews",
  "/services": "services",
  "/team": "team-members",
  "/faqs": "faqs",
  "/messages": "contact-messages",
  "/gallery-items": "gallery-items",
  "/gallery-types": "gallery-types",
  "/vacancies": "vacancies",
  "/job-applications": "job-applications",
};

export default function CurrentPageTitle({ title }: { title?: string }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { pageTitle } = useSelector((state: RootState) => state.app);
  const dispatch = useDispatch();

  useEffect(() => {
    const str = pages[pathname] ? t(`${pages[pathname]}`) : pageTitle;

    dispatch(setPageTitle(str));
  }, [pathname, pageTitle]);

  if (!pageTitle && !title) return <></>;

  return <p className="font-semibold truncate">{title || pageTitle}</p>;
}
