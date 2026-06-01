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
  useUpdateUsersMutation,
  useGetUsersByIdQuery,
} from "@/store/server/usersApi";
import LoadingPage from "@/components/common/LoadingPage";
import { serialize } from "object-to-formdata";

const UpdateUsers = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetUsersByIdQuery(id);

  if (isLoading) return <LoadingPage />;

  return <UpdateForm initialValues={data?.result?.user} />;
};

export default UpdateUsers;

const UpdateForm = ({ initialValues }: { initialValues: any }) => {
  const navigate = useNavigate();

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useUpdateUsersMutation();

  const { values, handleSubmit, handleChange, setFieldValue } = useFormik({
    initialValues,
    onSubmit: async function (values) {
      setErrors({});

      await mutation(serialize(values))
        .unwrap()
        .then((res) => {
          toast.success(res.message || t("success-msg"));
          navigate("/users");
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
          title={t("update-user")}
        />

        <div className="py-6 container">
          <Form
            values={values}
            errors={errors}
            handleChange={handleChange}
            setFieldValue={setFieldValue}
          />
        </div>
      </form>
    </section>
  );
};
