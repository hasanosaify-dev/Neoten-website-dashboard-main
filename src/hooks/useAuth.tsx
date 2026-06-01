import { saveUserInfo, storeToken } from "@/store/reducer/auth";
import { useGetUserInfoQuery } from "@/store/server/userApi";
import { authenticationRoutes } from "@/helper/routes";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { RouteObject, useLocation, useNavigate } from "react-router-dom";

function useAuth(): boolean {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const dispatch = useDispatch();

  const stored_token = localStorage.getItem("@token");
  const { data, isError, isLoading, isSuccess } = useGetUserInfoQuery({});

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        saveUserInfo({
          ...data?.result.profile,
        })
      );

      if (
        authenticationRoutes.some((route: RouteObject) =>
          [route.path].includes(pathname)
        )
      ) {
        return navigate("/", {
          replace: true,
        });
      }

      navigate(pathname + search, {
        replace: true,
      });
    } else if (isError) {
      localStorage.removeItem("@token");
      if (
        !authenticationRoutes.some((route: RouteObject) =>
          [route.path].includes(pathname)
        )
      ) {
        navigate("/login", {
          replace: true,
        });
      }
    }

    dispatch(storeToken(stored_token));
  }, [isSuccess, isError, data]);

  return isLoading;
}

export default useAuth;
