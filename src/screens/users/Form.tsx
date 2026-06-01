import { Card } from "@/components/ui/card";
import { t } from "i18next";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/common/DatePicker";
import { PasswordInput } from "@/components/common/input/PasswordInput";
import { PhoneInput } from "@/components/ui/phone-input";
import SelectCountry from "@/components/select/SelectCountry";
import InputImage from "@/components/common/input/InputImage";

const Form = ({
  setFieldValue,
  handleChange,
  values,
  errors,
}: {
  setFieldValue: any;
  handleChange: any;
  values: any;
  errors: any;
}) => {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center gap-4 p-5 border-b">
          <h3 className="text-lg font-semibold">{t("user-info")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
          <div className="form-group col-span-full">
            <InputImage
              className="max-w-64"
              name="profile_image"
              defValue={values.profile_image}
              onChange={(value) => setFieldValue("profile_image", value)}
            />

            {errors?.["profile_image"] && (
              <span className="form-error">{errors?.["profile_image"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("first_name")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="first_name.ar"
              value={values.first_name.ar}
              onChange={handleChange}
              required
            />
            {errors?.["first_name.ar"] && (
              <span className="form-error">{errors?.["first_name.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("first_name")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="first_name.en"
              value={values.first_name.en}
              onChange={handleChange}
              required
            />
            {errors?.["first_name.en"] && (
              <span className="form-error">{errors?.["first_name.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("last_name")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="last_name.ar"
              value={values.last_name.ar}
              onChange={handleChange}
              required
            />
            {errors?.["last_name.ar"] && (
              <span className="form-error">{errors?.["last_name.ar"]}</span>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">
              {t("last_name")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="last_name.en"
              value={values.last_name.en}
              onChange={handleChange}
              required
            />
            {errors?.["last_name.en"] && (
              <span className="form-error">{errors?.["last_name.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("email")}</label>
            <Input
              type="email"
              placeholder="..."
              name="email"
              value={values.email}
              onChange={handleChange}
              required
            />
            {errors?.["email"] && (
              <span className="form-error">{errors?.["email"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("password")}</label>
            <PasswordInput
              name="password"
              value={values.password}
              onChange={handleChange}
            />
            {errors?.["password"] && (
              <span className="form-error">{errors?.["password"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("phone")}</label>
            <PhoneInput
              name="phone"
              value={values.phone}
              onChange={(value) => {
                setFieldValue("phone", value);
              }}
              required
            />
            {errors?.["phone"] && (
              <span className="form-error">{errors?.["phone"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("country")}</label>
            <SelectCountry
              value={values.country}
              onChange={(value) => {
                setFieldValue("country", value?.name);
                setFieldValue("country_code", value?.phone_code);
              }}
            />
            {errors?.["country"] && (
              <span className="form-error">{errors?.["country"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("birthdate")}</label>
            <DatePicker
              value={values.date_of_birth}
              onSelect={(date) => setFieldValue("date_of_birth", date)}
            />
            {errors?.["date_of_birth"] && (
              <span className="form-error">{errors?.["date_of_birth"]}</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Form;
