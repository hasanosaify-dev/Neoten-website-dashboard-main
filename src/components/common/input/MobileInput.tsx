import Cleave from "cleave.js/react";
import "cleave.js/dist/addons/cleave-phone.sa";
import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function MobileInput(
  props: InputHTMLAttributes<HTMLInputElement>
) {

  return (
    <Cleave
      options={{
        phone: true,
        phoneRegionCode: "sa",
      }}
      dir="ltr"
      placeholder="05 000 0000"
      {...props}
      className={cn(
        "flex h-11 w-full text-left rounded-lg border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-ring  disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        props.className
      )}
    />
  );
}
