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
import { useAddGalleryItemsMutation } from "@/store/server/galleryItemsApi";
import { serialize } from "object-to-formdata";

const AddGalleryItems = () => {
  const [open, setOpen] = useState(false);

  const { t } = useTranslation();
  const [errors, setErrors] = useState<any>({});
  const [mutation, { isLoading }] = useAddGalleryItemsMutation();

  const { values, handleSubmit, setFieldValue } = useFormik({
    initialValues: {
      file: undefined,
      gallery_type_id: undefined,
    },
    onSubmit: async function (values) {
      setErrors({});

      await mutation(serialize(values))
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
          <span>{t("add-gallery-item")}</span>
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("add-gallery-item")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Form values={values} errors={errors} setFieldValue={setFieldValue} />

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

export default AddGalleryItems;
