import { t } from "i18next";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import InputImage from "@/components/common/input/InputImage";

const Form = ({
  handleChange,
  setFieldValue,
  values,
  errors,
}: {
  handleChange: any;
  setFieldValue: any;
  values: any;
  errors: any;
}) => {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center gap-4 p-5 border-b">
          <h3 className="text-lg font-semibold">{t("member-info")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
          <div className="form-group col-span-full">
            <label className="form-label">{t("photo")}</label>

            <InputImage
              name="photo"
              defValue={values.photo}
              onChange={(val) => setFieldValue("photo", val)}
            />

            {errors?.["photo"] && (
              <span className="form-error">{errors?.["photo"]}</span>
            )}
          </div>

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

          <div className="form-group">
            <label className="form-label">
              {t("job-title")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="position.ar"
              value={values.position.ar}
              onChange={handleChange}
              required
            />
            {errors?.["position.ar"] && (
              <span className="form-error">{errors?.["position.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("job-title")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="position.en"
              value={values.position.en}
              onChange={handleChange}
              required
            />
            {errors?.["position.en"] && (
              <span className="form-error">{errors?.["position.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("about-member")} | {t("ar")}
            </label>
            <Textarea
              placeholder="..."
              name="about.ar"
              value={values.about.ar}
              onChange={handleChange}
              required
            />
            {errors?.["about.ar"] && (
              <span className="form-error">{errors?.["about.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("about-member")} | {t("en")}
            </label>
            <Textarea
              placeholder="..."
              name="about.en"
              value={values.about.en}
              onChange={handleChange}
              required
            />
            {errors?.["about.en"] && (
              <span className="form-error">{errors?.["about.en"]}</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Form;
