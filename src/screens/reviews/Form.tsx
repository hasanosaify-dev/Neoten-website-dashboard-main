import { t } from "i18next";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center gap-4 p-5 border-b">
          <h3 className="text-lg font-semibold">{t("review-info")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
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
              {t("role")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="role.ar"
              value={values.role.ar}
              onChange={handleChange}
              required
            />
            {errors?.["role.ar"] && (
              <span className="form-error">{errors?.["role.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("role")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="role.en"
              value={values.role.en}
              onChange={handleChange}
              required
            />
            {errors?.["role.en"] && (
              <span className="form-error">{errors?.["role.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("location")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="location.ar"
              value={values.location.ar}
              onChange={handleChange}
              required
            />
            {errors?.["location.ar"] && (
              <span className="form-error">{errors?.["location.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("location")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="location.en"
              value={values.location.en}
              onChange={handleChange}
              required
            />
            {errors?.["location.en"] && (
              <span className="form-error">{errors?.["location.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("review")} | {t("ar")}
            </label>
            <Textarea
              placeholder="..."
              name="review.ar"
              value={values.review.ar}
              onChange={handleChange}
              required
            />
            {errors?.["review.ar"] && (
              <span className="form-error">{errors?.["review.ar"]}</span>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">
              {t("review")} | {t("en")}
            </label>
            <Textarea
              placeholder="..."
              name="review.en"
              value={values.review.en}
              onChange={handleChange}
              required
            />
            {errors?.["review.en"] && (
              <span className="form-error">{errors?.["review.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("rating")}</label>
            <Input
              type="number"
              placeholder="..."
              name="rating"
              value={values.rating}
              onChange={handleChange}
              required
              min={1}
              max={5}
              step={0.1}
            />
            {errors?.["rating"] && (
              <span className="form-error">{errors?.["rating"]}</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Form;
