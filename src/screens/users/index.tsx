import SearchInput from "@/components/common/input/SearchInput";
import EmptyTable from "@/components/common/EmptyTable";
import DateFormate from "@/components/common/DateFormate";
import PagePagination from "@/components/common/Pagination";
import Image from "@/components/common/Image";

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
import { useSearchParams } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { t } from "i18next";
import {
  useDeleteUsersMutation,
  useGetUsersQuery,
  useUpdateUserStatusMutation,
} from "@/store/server/usersApi";
import ChangeStatus from "@/components/common/ChangeStatus";
import { useState } from "react";
import { LoaderIcon } from "lucide-react";
import { toast } from "react-toastify";
import DeleteModal from "@/components/common/DeleteModal";
import { Textarea } from "@/components/ui/textarea";
import Status from "@/components/common/Status";

const UsersPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetUsersQuery({
    params: params.toString() || "page=1",
  });

  const [deleteUser] = useDeleteUsersMutation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        {/* <Link to="/users/add" className="flex items-center gap-2">
          <Button>{t("add-user")}</Button>
        </Link> */}
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>{t("image")}</TableHead>
              <TableHead>{t("passport")}</TableHead>
              <TableHead>{t("name")}</TableHead>
              <TableHead>{t("email")}</TableHead>
              <TableHead>{t("phone")}</TableHead>
              <TableHead>{t("nationality")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("activation")}</TableHead>
              <TableHead>{t("last_login")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.users?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.users?.data?.map((item: any) => (
                <TableRow key={item?.id}>
                  <TableCell>#{item?.id}</TableCell>
                  <TableCell>
                    <a
                      href={item?.photo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={item?.photo}
                        alt={item?.name}
                        className="w-12 h-12 rounded-full"
                      />
                    </a>
                  </TableCell>

                  <TableCell>
                    <a
                      href={item?.passport}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={item?.passport}
                        alt={item?.name}
                        className="w-12 h-12 rounded-full"
                      />
                    </a>
                  </TableCell>

                  <TableCell>
                    <span>{item?.name}</span>
                  </TableCell>

                  <TableCell>{item?.email || "-"}</TableCell>
                  <TableCell>
                    <span dir="ltr">{item?.phone || "-"}</span>
                  </TableCell>

                  <TableCell>{item?.nationality || "-"}</TableCell>

                  <TableCell>
                    <Status
                      status={item?.status}
                      tooltip={item?.rejection_reason}
                    />
                  </TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/users/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.last_login_at} />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    {item?.status === "pending" ? (
                      <div className="flex items-center gap-2">
                        <Approved id={item?.id} />

                        <Reject id={item?.id} />
                      </div>
                    ) : (
                      <DeleteModal
                        mutationFunction={() => deleteUser(item?.id)}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.users?.pagination} />
    </div>
  );
};

export default UsersPage;

const Approved = ({ id }: { id: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [updateStatus, { isLoading }] = useUpdateUserStatusMutation();

  const handleSubmit = async () => {
    await updateStatus({ id, status: "approved" })
      .unwrap()
      .then((payload: any) => {
        toast.success(payload?.message || "Proses done successfully");
        setIsOpen(false);
      })
      .catch((error: any) => toast.error(error.data.message));
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button>{t("approve")}</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("approve-title")}</AlertDialogTitle>

          <AlertDialogDescription>{t("approve-desc")}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
          <Button type="button" onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? <LoaderIcon className="animate-spin" /> : t("confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

const Reject = ({ id }: { id: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [rejection_reason, setRejectionReason] = useState("");
  const [updateStatus, { isLoading }] = useUpdateUserStatusMutation();

  const handleSubmit = async () => {
    await updateStatus({ id, status: "rejected", rejection_reason })
      .unwrap()
      .then((payload: any) => {
        toast.success(payload?.message || "Proses done successfully");
        setIsOpen(false);
      })
      .catch((error: any) => toast.error(error.data.message));
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button variant={"outline"}>{t("reject")}</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("reject-title")}</AlertDialogTitle>

          <AlertDialogDescription>{t("reject-desc")}</AlertDialogDescription>
        </AlertDialogHeader>

        <div className="form-group">
          <label className="form-label">{t("rejection_reason")}</label>

          <Textarea
            placeholder="..."
            name="rejection_reason"
            value={rejection_reason}
            onChange={(e) => setRejectionReason(e.target.value)}
            required
          />
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
          <Button
            type="button"
            variant={"destructive"}
            onClick={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? <LoaderIcon className="animate-spin" /> : t("confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
