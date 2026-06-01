import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";

import Form from "./Form";
import { LoaderIcon } from "lucide-react";
import ActionHeader from "@/layouts/ActionHeader";
import {
  useUpdateVacanciesMutation,
  useGetVacanciesByIdQuery,
} from "@/store/server/vacanciesApi";
import LoadingPage from "@/components/common/LoadingPage";

const UpdateVacancies = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetVacanciesByIdQuery(id);

  if (isLoading) return <LoadingPage />;

  return <UpdateForm initialValues={data?.result?.vacancy} />;
};

export default UpdateVacancies;

const UpdateForm = ({ initialValues }: { initialValues: any }) => {
  const navigate = useNavigate();

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useUpdateVacanciesMutation();

  const { values, handleSubmit, handleChange } = useFormik({
    initialValues,
    onSubmit: async function (values) {
      setErrors({});

      await mutation(values)
        .unwrap()
        .then((res) => {
          toast.success(res.message || t("success-msg"));
          navigate("/vacancies");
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
          title={t("update-vacancy")}
        />

        <div className="py-6 container">
          <Form values={values} errors={errors} handleChange={handleChange} />
        </div>
      </form>
    </section>
  );
};
