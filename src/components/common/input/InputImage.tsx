import { useState } from "react";
import { cn } from "@/lib/utils";
import { CameraIcon } from "lucide-react";

const InputImage = ({
  defValue,
  className,
  onChange,
  iconClass,
  required = false,
  disabled = false,
  hasBg = true,
  acceptVideo,
  name,
}: {
  defValue?: string;
  className?: string;
  onChange?: (img: File) => void;
  iconClass?: string;
  required?: boolean;
  disabled?: boolean;
  hasBg?: boolean;
  acceptVideo?: boolean;
  name: string;
}) => {
  const [img, setImg] = useState<File | null>(null);

  const handelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetFile = e.target.files?.[0];
    if (targetFile) {
      setImg(targetFile);
    }

    onChange && onChange(targetFile as File);
  };

  return (
    <label
      htmlFor={name}
      className={cn(
        "relative z-10 flex items-center justify-center w-full max-w-64 aspect-[5/4] bg-gray-200 rounded-lg cursor-pointer overflow-hidden",
        className
      )}
    >
      <input
        type="file"
        onChange={handelChange}
        accept={`image/* ${acceptVideo ? "video/*" : ""}`}
        className="hidden"
        name={name}
        id={name}
        required={required}
        disabled={disabled}
      />

      {img?.type.startsWith("video") ? (
        <video
          src={URL.createObjectURL(img)}
          className="w-full h-full rounded-lg object-contain"
        />
      ) : /\.(mp4|webm|ogg|MOV|mov|mkv)$/i.test(defValue || "") ? (
        <video
          src={defValue}
          className="w-full h-full rounded-lg object-contain"
          autoPlay
        />
      ) : (
        <img
          src={
            img && hasBg
              ? URL.createObjectURL(img)
              : defValue || "/images/placeholder.jpg"
          }
          alt="image"
          className={cn(
            "w-full h-full rounded-lg object-contain",
            !(img || defValue) ? "object-cover" : ""
          )}
          onError={(e) => {
            e.currentTarget.src = "/images/placeholder.png";
            e.currentTarget.onerror = null;
          }}
          loading="lazy"
        />
      )}

      <div
        className={`absolute pointer-events-none top-0 left-0 w-full h-full bg-black bg-opacity-20 rounded-lg flex items-center justify-center
        ${(img || defValue) && hasBg ? "opacity-0" : "opacity-100"}`}
      >
        <CameraIcon className={cn("w-12 h-12 text-white", iconClass)} />
      </div>
    </label>
  );
};

export default InputImage;
