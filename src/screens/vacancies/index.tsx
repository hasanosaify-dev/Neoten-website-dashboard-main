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
  useDeleteVacanciesMutation,
  useGetVacanciesQuery,
} from "@/store/server/vacanciesApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import ChangeStatus from "@/components/common/ChangeStatus";

const VacanciesPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetVacanciesQuery({
    params: params.toString() || "page=1",
  });

  const [deleteVacancy] = useDeleteVacanciesMutation();

  const {
    i18n: { language },
  } = useTranslation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <Link to="/vacancies/add" className="flex items-center gap-2">
          <Button>{t("add-vacancy")}</Button>
        </Link>
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("title")}</TableHead>
              <TableHead>{t("job_type")}</TableHead>
              <TableHead>{t("content")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.vacancies?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.vacancies?.data?.map((item: any, index: number) => (
                <TableRow key={index}>
                  <TableCell>
                    {item?.title?.[language || "ar"] || "-"}
                  </TableCell>

                  <TableCell>{item?.job_type || "-"}</TableCell>

                  <TableCell>
                    <p className="text-muted-foreground max-w-72 whitespace-normal">
                      {item?.content?.[language || "ar"]}
                    </p>
                  </TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/vacancies/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Link to={`/vacancies/${item?.id}`}>
                        <Button variant={"muted"}>{t("edit")}</Button>
                      </Link>

                      <DeleteModal
                        mutationFunction={() => deleteVacancy(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.vacancies?.pagination} />
    </div>
  );
};

export default VacanciesPage;
