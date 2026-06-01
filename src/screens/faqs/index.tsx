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
import { useDeleteFAQsMutation, useGetFAQsQuery } from "@/store/server/faqsApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import AddFAQs from "./Add";
import UpdateFAQs from "./Update";
import ChangeStatus from "@/components/common/ChangeStatus";

const FAQsPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const {
    i18n: { language },
  } = useTranslation();

  const { data, isLoading, isFetching } = useGetFAQsQuery({
    params: params.toString() || "page=1",
  });

  const [deleteFAQs] = useDeleteFAQsMutation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <AddFAQs />
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>{t("question")}</TableHead>
              <TableHead>{t("answer")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.faqs?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.faqs?.data?.map((item: any) => (
                <TableRow key={item?.id}>
                  <TableCell>#{item?.id}</TableCell>

                  <TableCell>{item?.question?.[language || "ar"]}</TableCell>

                  <TableCell>
                    <p className="text-muted-foreground max-w-72 whitespace-normal">
                      {item?.answer?.[language || "ar"]}
                    </p>
                  </TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/faqs/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UpdateFAQs initialValues={item} />

                      <DeleteModal
                        mutationFunction={() => deleteFAQs(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.faqs?.pagination} />
    </div>
  );
};

export default FAQsPage;
