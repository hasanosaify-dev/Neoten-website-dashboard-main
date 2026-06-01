import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

import Form from "./Form";
import { LoaderIcon } from "lucide-react";
import ActionHeader from "@/layouts/ActionHeader";
import { useAddUsersMutation } from "@/store/server/usersApi";
import { serialize } from "object-to-formdata";

const AddUsers = () => {
  const navigate = useNavigate();

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useAddUsersMutation();

  const { values, handleSubmit, handleChange, setFieldValue } = useFormik({
    initialValues: {
      profile_image: undefined,
      email: undefined,
      password: undefined,
      phone: undefined,
      country: undefined,
      country_code: undefined,
      date_of_birth: undefined,

      first_name: {
        ar: undefined,
        en: undefined,
      },
      last_name: {
        ar: undefined,
        en: undefined,
      },
    },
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
          title={t("add-user")}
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

export default AddUsers;
