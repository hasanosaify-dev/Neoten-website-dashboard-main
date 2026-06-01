import { cn } from "@/lib/utils";
import { AllHTMLAttributes } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

function Image({
  src = "/images/placeholder.png",
  className,
  hasPreview = true,
  ...props
}: AllHTMLAttributes<HTMLImageElement> & {
  hasPreview?: boolean;
  src?: string;
}) {
  return (
    <Dialog>
      <DialogTrigger disabled={!hasPreview} className="cursor-pointer">
        <img
          src={src || "/images/placeholder.png"}
          alt="Image"
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.png";
            e.currentTarget.onerror = null;
          }}
          title="Image"
          loading="lazy"
          className={cn("object-cover", className)}
          {...props}
        />
      </DialogTrigger>

      <DialogContent>
        <img
          src={src || "/images/placeholder.png"}
          alt="Image"
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.png";
            e.currentTarget.onerror = null;
          }}
          title="Image"
          loading="lazy"
          className="w-full h-auto max-h-[80vh] object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}

export default Image;
