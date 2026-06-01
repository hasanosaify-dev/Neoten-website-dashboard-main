import { t } from "i18next";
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="form-group">
        <label className="form-label">
          {t("question")} | {t("ar")}
        </label>
        <Input
          type="text"
          placeholder="..."
          name="question.ar"
          value={values.question.ar}
          onChange={handleChange}
          required
        />
        {errors?.["question.ar"] && (
          <span className="form-error">{errors?.["question.ar"]}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          {t("question")} | {t("en")}
        </label>
        <Input
          type="text"
          placeholder="..."
          name="question.en"
          value={values.question.en}
          onChange={handleChange}
          required
        />
        {errors?.["question.en"] && (
          <span className="form-error">{errors?.["question.en"]}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          {t("answer")} | {t("ar")}
        </label>
        <Textarea
          placeholder="..."
          name="answer.ar"
          value={values.answer.ar}
          onChange={handleChange}
          required
        />
        {errors?.["answer.ar"] && (
          <span className="form-error">{errors?.["answer.ar"]}</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">
          {t("answer")} | {t("en")}
        </label>
        <Textarea
          placeholder="..."
          name="answer.en"
          value={values.answer.en}
          onChange={handleChange}
          required
        />
        {errors?.["answer.en"] && (
          <span className="form-error">{errors?.["answer.en"]}</span>
        )}
      </div>
    </div>
  );
};

export default Form;
