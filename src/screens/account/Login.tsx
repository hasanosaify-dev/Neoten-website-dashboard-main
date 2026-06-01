import { useLoginMutation } from "@/store/server/authApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { authenticationRoutes } from "@/helper/routes";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { Link, RouteObject, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { PasswordInput } from "@/components/common/input/PasswordInput";

const LoginPage = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [loginAction] = useLoginMutation();

  const { values, errors, isSubmitting, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },

      onSubmit: async (values) => {
        await loginAction(values)
          .unwrap()
          .then((payload) => {
            localStorage.setItem("@token", payload?.result?.access_token);

            if (
              authenticationRoutes.some((route: RouteObject) =>
                [route.path].includes(pathname)
              )
            ) {
              window.location.replace("/");
            } else {
              window.location.reload();
            }
          })
          .catch((error) => {
            toast.error(error?.data?.message);
            console.log(error);
          });
      },
    });

  return (
    <div>
      <h1 className="font-bold mb-4 text-center text-xl">{t("sign-in")}</h1>

      <form className="w-full space-y-4" onSubmit={handleSubmit}>
        <div className="form-group">
          <p className="form-label">{t("email")}</p>
          <Input
            type="email"
            name="email"
            id="email"
            placeholder="example@example.com"
            value={values.email}
            onChange={handleChange}
            required
          />
          <p className="form-error">{errors?.["email"]}</p>
        </div>

        <div className="form-group">
          <div className="flex items-center justify-between gap-3">
            <p className="form-label">{t("password")}</p>

            <Link
              className="text-sm text-muted-foreground hover:underline"
              to="/forgot-password"
            >
              {t("forgot-password")}
            </Link>
          </div>

          <PasswordInput
            name="password"
            id="password"
            value={values.password}
            onChange={handleChange}
            required
          />

          <p className="form-error">{errors?.["password"]}</p>
        </div>

        <Button size={"lg"} type="submit" disabled={isSubmitting}>
          <span>{t("sign-in")}</span>
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;
