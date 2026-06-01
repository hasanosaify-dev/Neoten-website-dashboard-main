import { FC, useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import SideBar from "@/layouts/SideBar";
import NavBar from "@/layouts/NavBar";
import useAuth from "@/hooks/useAuth";
import LoadingComponent from "@/components/common/LoadingComponent";

const MainLayout: FC = (): JSX.Element => {
  const isLoading = useAuth();

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const fullScreen = useMemo(() => {
    const names = [
      "/users/+",
      "/projects/+",
      "/reviews/+",
      "/team/+",
      "/services/+",
      "/settings",
      "/slides/+",
      "/vacancies/+",
    ];

    const regex = new RegExp("^(" + names.join("|") + ")", "gm");

    if (pathname.endsWith("/")) {
      const newPathname = pathname.slice(0, -1);

      navigate(newPathname, { replace: true });
    }

    return regex.test(pathname);
  }, [pathname]);

  if (isLoading) return <LoadingComponent />;

  return (
    <div className="flex min-h-screen bg-background" data-type="body">
      {!fullScreen ? (
        <>
          <SideBar />

          <main
            className="flex-1 shrink-0 self-stretch min-h-screen flex flex-col"
            data-type="content"
          >
            <NavBar />

            <div className="flex-1">
              <Outlet />
            </div>
          </main>
        </>
      ) : (
        <div className="flex-1 w-full bg-muted/50">
          <Outlet />
        </div>
      )}
    </div>
  );
};

export default MainLayout;
