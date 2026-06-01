import { RootState } from "@/store";
import { useSelector } from "react-redux";

export default function usePermissions() {
  const { user } = useSelector((state: RootState) => state.user);



  const checkPermissions = (permission?: string) =>
    user?.permissions?.includes(permission) ||
    !permission ||
    user?.profile?.id === 1;

  return checkPermissions;
}
