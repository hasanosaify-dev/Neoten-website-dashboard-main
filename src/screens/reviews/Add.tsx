import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

import Form from "./Form";
import { LoaderIcon } from "lucide-react";
import ActionHeader from "@/layouts/ActionHeader";
import { useAddReviewsMutation } from "@/store/server/reviewsApi";

const AddReviews = () => {
  const navigate = useNavigate();

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useAddReviewsMutation();

  const { values, handleSubmit, handleChange } = useFormik({
    initialValues: {
      rating: undefined,

      name: {
        ar: undefined,
        en: undefined,
      },

      role: {
        ar: undefined,
        en: undefined,
      },

      location: {
        ar: undefined,
        en: undefined,
      },

      review: {
        ar: undefined,
        en: undefined,
      },
    },
    onSubmit: async function (values) {
      setErrors({});

      await mutation(values)
        .unwrap()
        .then((res) => {
          toast.success(res.message || t("success-msg"));
          navigate("/reviews");
        })
        .catch((error) => {
          toast.error(error?.data?.message);
          setErrors(error?.data?.message);
        });
    },
  });

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <ActionHeader
          action={
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <LoaderIcon className="animate-spin" width={20} />
              ) : (
                <span>{t("submit")}</span>
              )}
            </Button>
          }
          title={t("add-review")}
        />

        <div className="py-6 container">
          <Form values={values} errors={errors} handleChange={handleChange} />
        </div>
      </form>
    </section>
  );
};

export default AddReviews;
