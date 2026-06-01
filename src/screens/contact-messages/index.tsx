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
import EmptyTable from "@/components/common/EmptyTable";
import DateFormate from "@/components/common/DateFormate";
import PagePagination from "@/components/common/Pagination";
import SearchInput from "@/components/common/input/SearchInput";
import {
  useDeleteContactMessagesMutation,
  useGetContactMessagesQuery,
  useReadContactMessagesMutation,
} from "@/store/server/contactMessagesApi";
import DeleteModal from "@/components/common/DeleteModal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ReviewsPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetContactMessagesQuery({
    params: params.toString() || "page=1",
  });

  const [deleteReview] = useDeleteContactMessagesMutation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("name")}</TableHead>
              <TableHead>{t("email")}</TableHead>
              <TableHead>{t("phone")}</TableHead>
              <TableHead>{t("topic")}</TableHead>
              <TableHead>{t("message")}</TableHead>
              <TableHead>{t("date")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.contact_messages?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.contact_messages?.data?.map(
                (item: any, index: number) => (
                  <TableRow
                    key={index}
                    className={cn(!item.read_at && "bg-muted/25")}
                  >
                    <TableCell>{item?.name || "-"}</TableCell>
                    <TableCell>{item?.email || "-"}</TableCell>
                    <TableCell>{item?.phone || "-"}</TableCell>
                    <TableCell>{item?.topic || "-"}</TableCell>
                    <TableCell>
                      <p className="text-muted-foreground w-72 whitespace-normal">
                        {item?.message || "-"}
                      </p>
                    </TableCell>

                    <TableCell>
                      <DateFormate date={item?.created_at} hasTime />
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        {!item?.read_at && <MakeAsRead id={item?.id} />}

                        <DeleteModal
                          mutationFunction={() => deleteReview(item?.id)}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              )
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.contact_messages?.pagination} />
    </div>
  );
};

export default ReviewsPage;

const MakeAsRead = ({ id }: { id: number }) => {
  const [readMessage, { isLoading }] = useReadContactMessagesMutation();

  return (
    <Button
      disabled={isLoading}
      onClick={() => readMessage(id)}
      variant={"muted"}
    >
      {t("mark-as-read")}
    </Button>
  );
};
