import NotFound from "./screens/NotFound";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import { authenticationRoutes, mainRoutes } from "./helper/routes";
import AppWrapper from "./layouts/AppWrapper";

const App = () => {
  // const checkPermission = usePermissions();

  // const filteredMainRoutes = mainRoutes.map((route) =>
  //   checkPermission(route.permission)
  //     ? route
  //     : {
  //         ...route,
  //         element: <OutPermission />,
  //       }
  // );

  const router = createBrowserRouter([
    { path: "*", element: <NotFound /> },
    {
      path: "/",
      element: (
        <AppWrapper>
          <MainLayout />
        </AppWrapper>
      ),
      children: [...mainRoutes],
    },
    {
      path: "/",
      element: (
        <AppWrapper>
          <AuthLayout />
        </AppWrapper>
      ),
      children: [...authenticationRoutes],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
