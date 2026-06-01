import { useTranslation } from "react-i18next";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

type Status =
  | "created"
  | "new"
  | "completed"
  | "cancelled"
  | "closed"
  | "paid"
  | "not-paid"
  | "hold"
  | "pending"
  | "rejected"
  | "approved"
  | "reviewing"
  | "accepted"
  | "processing"
  | "partial_completed"
  | "delivered"
  | "arrived";
export default function Status({
  status,
  tooltip,
}: {
  status: Status;
  tooltip?: string;
}) {
  const { t } = useTranslation();
  const classes: Record<Status, string> = {
    created: "bg-sky-50 text-sky-600",
    new: "bg-sky-50 text-sky-600",
    completed: "bg-green-50 text-green-600",
    cancelled: "bg-red-50 text-red-600",
    closed: "bg-red-50 text-red-600",
    paid: "bg-teal-50 text-teal-600",
    "not-paid": "bg-yellow-50 text-yellow-600",
    hold: "bg-gray-50 text-gray-600",
    pending: "bg-gray-50 text-gray-600",
    rejected: "bg-red-50 text-red-600",
    approved: "bg-blue-50 text-blue-600",
    reviewing: "bg-yellow-50 text-yellow-600",
    accepted: "bg-blue-50 text-blue-600",
    processing: "bg-orange-50 text-orange-600",
    partial_completed: "bg-orange-50 text-orange-600",
    delivered: "bg-red-50 text-red-600",
    arrived: "bg-blue-50 text-blue-600",
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger className={tooltip ? "cursor-help" : "cursor-default"}>
          <p
            className={`py-1.5 px-4 rounded-full text-sm w-fit text-center ${classes[status]}`}
          >
            {t(`statuses.${status}`)}
          </p>
        </TooltipTrigger>

        {tooltip && (
          <TooltipContent>
            <p>{tooltip || t(`statuses.${status}`)}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
