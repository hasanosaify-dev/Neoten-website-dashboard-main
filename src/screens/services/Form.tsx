import { t } from "i18next";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
          <h3 className="text-lg font-semibold">{t("service-images")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
          <div className="form-group">
            <label className="form-label">{t("image")}</label>

            <InputImage
              className="max-w-96 w-full"
              name="image"
              defValue={values.image}
              onChange={(value) => setFieldValue("image", value)}
            />

            {errors?.["image"] && (
              <span className="form-error">{errors?.["image"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">{t("banner")}</label>

            <InputImage
              className="max-w-96 w-full"
              name="banner"
              defValue={values.banner}
              onChange={(value) => setFieldValue("banner", value)}
            />

            {errors?.["banner"] && (
              <span className="form-error">{errors?.["banner"]}</span>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center gap-4 p-5 border-b">
          <h3 className="text-lg font-semibold">{t("service-info")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5">
          <div className="form-group">
            <label className="form-label">
              {t("title")} | {t("ar")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="title.ar"
              value={values.title.ar}
              onChange={handleChange}
              required
            />
            {errors?.["title.ar"] && (
              <span className="form-error">{errors?.["title.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("title")} | {t("en")}
            </label>
            <Input
              type="text"
              placeholder="..."
              name="title.en"
              value={values.title.en}
              onChange={handleChange}
              required
            />
            {errors?.["title.en"] && (
              <span className="form-error">{errors?.["title.en"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("content")} | {t("ar")}
            </label>
            <Textarea
              placeholder="..."
              name="content.ar"
              value={values.content.ar}
              onChange={handleChange}
              required
            />
            {errors?.["content.ar"] && (
              <span className="form-error">{errors?.["content.ar"]}</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">
              {t("content")} | {t("en")}
            </label>
            <Textarea
              placeholder="..."
              name="content.en"
              value={values.content.en}
              onChange={handleChange}
              required
            />
            {errors?.["content.en"] && (
              <span className="form-error">{errors?.["content.en"]}</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Form;
