import { t } from "i18next";
import InputImage from "@/components/common/input/InputImage";
import SelectGalleryTypes from "@/components/select/SelectGalleryTypes";

const Form = ({
  setFieldValue,
  values,
  errors,
}: {
  setFieldValue: any;
  values: any;
  errors: any;
}) => {
  return (
    <div className="space-y-4">
      <div className="form-group">
        <label className="form-label">{t("image")}</label>

        <InputImage
          className="max-w-64 w-full"
          name="file"
          defValue={values.file}
          onChange={(value) => setFieldValue("file", value)}
        />

        {errors?.["file"] && (
          <span className="form-error">{errors?.["file"]}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">{t("type")}</label>
        <SelectGalleryTypes
          value={values.gallery_type_id}
          onChange={(value: any) => setFieldValue("gallery_type_id", value)}
        />
        {errors?.["gallery_type_id"] && (
          <span className="form-error">{errors?.["gallery_type_id"]}</span>
        )}
      </div>
    </div>
  );
};

export default Form;
