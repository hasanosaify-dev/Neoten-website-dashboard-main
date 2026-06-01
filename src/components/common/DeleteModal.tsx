import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "react-toastify";
import { LoaderIcon, Trash2Icon } from "lucide-react";
import { t } from "i18next";
import { TypedMutationTrigger } from "@reduxjs/toolkit/query/react";

export function DeleteModal({
  className = "",
  isIcon = false,
  mutationFunction,
  hasDesc = true,
  size = "default",
}: {
  className?: string;
  isIcon?: boolean;
  mutationFunction: TypedMutationTrigger<any, any, any>;
  hasDesc?: boolean;
  size?: "default" | "sm" | "lg" | "icon";
}) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleDelete = async () => {
    setIsLoading(true);
    await mutationFunction({} as any)
      .unwrap()
      .then((payload: any) => {
        toast.success(payload?.message || "Proses done successfully");
        setIsOpen(false);
      })
      .catch((error: any) => toast.error(error.data.message));

    setIsLoading(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button variant={"destructive"} className={className} size={size}>
          {isIcon ? <Trash2Icon /> : t("delete")}
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("are-you-sure")}</AlertDialogTitle>

          {hasDesc && (
            <AlertDialogDescription>{t("delete-desc")}</AlertDialogDescription>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
          <Button
            type="button"
            variant={"destructive"}
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? <LoaderIcon className="animate-spin" /> : t("confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteModal;
