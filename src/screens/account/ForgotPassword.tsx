
import {
  useResetPasswordMutation,
  useResetPasswordOtpMutation,
} from "@/store/server/authApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [step, setStep] = useState<"email" | "otp" | "reset">("email");

  const [resetAction] = useResetPasswordMutation();
  const [otpAction] = useResetPasswordOtpMutation();

  const { values, isSubmitting, handleChange, handleSubmit, setFieldValue } =
    useFormik({
      initialValues: {
        email_mobile: "",
        code: undefined,
      },

      onSubmit: async (values) => {
        if (step === "email") {
          await resetAction(values)
            .unwrap()
            .then((payload) => {
              setStep("otp");
              toast.success(payload?.message);
            })
            .catch((error) => {
              toast.error(error?.data?.message);
              setErrors(error?.data?.message);
            });
        } else if (step === "otp") {
          await otpAction(values)
            .unwrap()
            .then((payload) => {
              toast.success(payload?.message);
              setStep("reset");
            })
            .catch((error) => {
              toast.error(error?.data?.message);
              setErrors(error?.data?.message);
            });
        }
      },
    });

  return (
    <div className="space-y-4">
      <div className="text-center space-y-1.5">
        <h1 className="font-bold text-xl">{t("forgot-password")}</h1>

        {step === "otp" ? (
          <p
            className="text-gray-500 text-center mb-4"
            dangerouslySetInnerHTML={{
              __html: t("verify-content").replace(
                "_email_",
                () =>
                  `<span class="text-black font-bold">${values.email_mobile}</span>`
              ),
            }}
          ></p>
        ) : (
          <p className="font-normal text-sm text-muted-foreground">
            {t("forgot-password-desc")}
          </p>
        )}
      </div>

      <form className="w-full space-y-4" onSubmit={handleSubmit}>
        {step === "email" ? (
          <div className="form-group">
            <p className="form-label">{t("email")}</p>
            <Input
              type="email"
              name="email_mobile"
              id="email_mobile"
              placeholder="example@example.com"
              value={values.email_mobile}
              onChange={handleChange}
              required
            />
            <p className="form-error">{errors?.["email_mobile"]}</p>
          </div>
        ) : (
          <div className="space-y-1.5">
            <div className="form-group">
              <Input
                type="tel"
                name="code"
                id="code"
                placeholder="XXXXXX"
                autoComplete="off"
                autoCapitalize="false"
                value={values.code}
                disabled={isSubmitting}
                max={6}
                maxLength={6}
                min={6}
                minLength={6}
                required
                onChange={(e) => {
                  setFieldValue("code", e.target.value);

                  if (e.target.value.length === 6) {
                    handleSubmit();
                  }
                }}
              />

              <p className="form-error">
                {errors?.["code"] || typeof errors === "string" ? errors : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep("email")}
              className="text-sm text-muted-foreground hover:underline"
            >
              {t("edit-email")}
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <Button size={"lg"} type="submit" disabled={isSubmitting}>
            <span>{t("verify")}</span>
          </Button>

          <Link to="/login">
            <Button size={"lg"} variant={"outline"} type="button">
              <span>{t("back-to-login")}</span>
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
