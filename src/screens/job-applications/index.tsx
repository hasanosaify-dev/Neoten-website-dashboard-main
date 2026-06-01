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
  useDeleteJobApplicationsMutation,
  useGetJobApplicationsQuery,
} from "@/store/server/jobApplicationsApi";
import DeleteModal from "@/components/common/DeleteModal";
import { cn } from "@/lib/utils";

const JobApplications = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetJobApplicationsQuery({
    params: params.toString() || "page=1",
  });

  const [deleteReview] = useDeleteJobApplicationsMutation();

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
            {!data?.result?.job_applications?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.job_applications?.data?.map(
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

      <PagePagination pagination={data?.result?.job_applications?.pagination} />
    </div>
  );
};

export default JobApplications;
