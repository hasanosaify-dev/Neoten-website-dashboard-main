import Form from "./Form";
import { LoaderIcon } from "lucide-react";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAddFAQsMutation } from "@/store/server/faqsApi";

const AddFAQs = () => {
  const [open, setOpen] = useState(false);

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useAddFAQsMutation();

  const { values, handleSubmit, handleChange } = useFormik({
    initialValues: {
      question: {
        ar: undefined,
        en: undefined,
      },
      answer: {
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
          setOpen(false);
        })
        .catch((error) => {
          toast.error(error?.data?.message);
          setErrors(error?.data?.message);
        });
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <span>{t("add-faq")}</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("add-faq")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Form values={values} errors={errors} handleChange={handleChange} />

          <div className="flex gap-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <LoaderIcon className="animate-spin" /> : t("save")}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              {t("cancel")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddFAQs;
