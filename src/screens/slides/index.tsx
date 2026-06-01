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
  useDeleteSlidesMutation,
  useGetSlidesQuery,
} from "@/store/server/slidesApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import Image from "@/components/common/Image";
import ChangeStatus from "@/components/common/ChangeStatus";

const SlidesPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetSlidesQuery({
    params: params.toString() || "page=1",
  });

  const [deleteSlide] = useDeleteSlidesMutation();

  const {
    i18n: { language },
  } = useTranslation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <Link to="/slides/add" className="flex items-center gap-2">
          <Button>{t("add-slide")}</Button>
        </Link>
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("image")}</TableHead>
              <TableHead>{t("title")}</TableHead>
              <TableHead>{t("subtitle")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.slides?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.slides?.data?.map((item: any, index: number) => (
                <TableRow key={index}>
                  <TableCell>
                    <Image
                      src={item?.image}
                      alt={item?.title?.en}
                      className="w-12 h-12 rounded-md object-cover"
                    />
                  </TableCell>

                  <TableCell>
                    {item?.title?.[language || "ar"] || "-"}
                  </TableCell>

                  <TableCell>
                    <p className="text-muted-foreground max-w-72 whitespace-normal">
                      {item?.subtitle?.[language || "ar"]}
                    </p>
                  </TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/slides/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link to={`/slides/${item?.id}`}>
                        <Button variant={"muted"}>{t("edit")}</Button>
                      </Link>

                      <DeleteModal
                        mutationFunction={() => deleteSlide(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.slides?.pagination} />
    </div>
  );
};

export default SlidesPage;
