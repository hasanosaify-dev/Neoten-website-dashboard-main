import { Link, useSearchParams } from "react-router-dom";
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
import { Button } from "@/components/ui/button";
import SearchInput from "@/components/common/input/SearchInput";
import {
  useDeleteReviewsMutation,
  useGetReviewsQuery,
} from "@/store/server/reviewsApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";

const ReviewsPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetReviewsQuery({
    params: params.toString() || "page=1",
  });

  const [deleteReview] = useDeleteReviewsMutation();

  const {
    i18n: { language },
  } = useTranslation();
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <Link to="/reviews/add" className="flex items-center gap-2">
          <Button>{t("add-review")}</Button>
        </Link>
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("name")}</TableHead>
              <TableHead>{t("role")}</TableHead>
              <TableHead>{t("location")}</TableHead>
              <TableHead>{t("rating")}</TableHead>
              <TableHead>{t("review")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.reviews?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.reviews?.data?.map((item: any, index: number) => (
                <TableRow key={index}>
                  <TableCell>{item?.name?.[language || "ar"] || "-"}</TableCell>
                  <TableCell>{item?.role?.[language || "ar"] || "-"}</TableCell>
                  <TableCell>
                    {item?.location?.[language || "ar"] || "-"}
                  </TableCell>

                  <TableCell>{item?.rating || 0}</TableCell>

                  <TableCell>
                    <p className="text-muted-foreground max-w-72 whitespace-normal">
                      {item?.review?.[language || "ar"]}
                    </p>
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link to={`/reviews/${item?.id}`}>
                        <Button variant={"muted"}>{t("edit")}</Button>
                      </Link>

                      <DeleteModal
                        mutationFunction={() => deleteReview(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.reviews?.pagination} />
    </div>
  );
};

export default ReviewsPage;
