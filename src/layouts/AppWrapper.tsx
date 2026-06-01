import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../i18n";
import useAuth from "@/hooks/useAuth";
import LoadingComponent from "@/components/common/LoadingComponent";

const AppWrapper = ({ children }: { children: React.ReactNode }) => {
  const isLoading = useAuth();
  const { i18n } = useTranslation();

  useEffect(() => {
    document
      .querySelector("html")
      ?.setAttribute("dir", i18n.language === "ar" ? "rtl" : "ltr");
    document.querySelector("html")?.setAttribute("lang", i18n.language);
  }, [i18n]);

  if (isLoading) return <LoadingComponent />;

  return children;
};

export default AppWrapper;
