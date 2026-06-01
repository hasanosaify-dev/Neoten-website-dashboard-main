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
  useDeleteGalleryTypesMutation,
  useGetGalleryTypesQuery,
} from "@/store/server/galleryTypesApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import AddGalleryTypes from "./Add";
import UpdateGalleryTypes from "./Update";
import ChangeStatus from "@/components/common/ChangeStatus";

const GalleryTypesPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const {
    i18n: { language },
  } = useTranslation();

  const { data, isLoading, isFetching } = useGetGalleryTypesQuery({
    params: params.toString() || "page=1",
  });

  const [deleteGalleryTypes] = useDeleteGalleryTypesMutation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <AddGalleryTypes />
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>{t("name")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.gallery_types?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.gallery_types?.data?.map((item: any) => (
                <TableRow key={item?.id}>
                  <TableCell>#{item?.id}</TableCell>

                  <TableCell>{item?.name?.[language || "ar"]}</TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/gallery-types/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UpdateGalleryTypes initialValues={item} />

                      <DeleteModal
                        mutationFunction={() => deleteGalleryTypes(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.gallery_types?.pagination} />
    </div>
  );
};

export default GalleryTypesPage;
