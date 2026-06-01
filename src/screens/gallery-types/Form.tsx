import { t } from "i18next";
import { Input } from "@/components/ui/input";

const Form = ({
  handleChange,
  values,
  errors,
}: {
  handleChange: any;
  values: any;
  errors: any;
}) => {
  return (
    <div className="space-y-4">
      <div className="form-group">
        <label className="form-label">
          {t("name")} | {t("ar")}
        </label>
        <Input
          type="text"
          placeholder="..."
          name="name.ar"
          value={values.name.ar}
          onChange={handleChange}
          required
        />
        {errors?.["name.ar"] && (
          <span className="form-error">{errors?.["name.ar"]}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          {t("name")} | {t("en")}
        </label>
        <Input
          type="text"
          placeholder="..."
          name="name.en"
          value={values.name.en}
          onChange={handleChange}
          required
        />
        {errors?.["name.en"] && (
          <span className="form-error">{errors?.["name.en"]}</span>
        )}
      </div>
    </div>
  );
};

export default Form;
