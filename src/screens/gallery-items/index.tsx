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
  useDeleteGalleryItemsMutation,
  useGetGalleryItemsQuery,
} from "@/store/server/galleryItemsApi";
import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import AddGalleryItems from "./Add";
import UpdateGalleryItems from "./Update";
import ChangeStatus from "@/components/common/ChangeStatus";
import Image from "@/components/common/Image";

const GalleryItemsPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const {
    i18n: { language },
  } = useTranslation();

  const { data, isLoading, isFetching } = useGetGalleryItemsQuery({
    params: params.toString() || "page=1",
  });

  const [deleteGalleryItems] = useDeleteGalleryItemsMutation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <AddGalleryItems />
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("image")}</TableHead>
              <TableHead>{t("type")}</TableHead>
              <TableHead>{t("status")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.gallery_items?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.gallery_items?.data?.map((item: any) => (
                <TableRow key={item?.id}>
                  <TableCell>
                    <Image
                      src={item?.file}
                      alt={item?.title?.en}
                      className="w-12 h-12 rounded-md object-cover"
                    />
                  </TableCell>

                  <TableCell>
                    {item?.gallery_type?.name?.[language || "ar"]}
                  </TableCell>

                  <TableCell>
                    <ChangeStatus
                      status={item?.is_active}
                      url={`/gallery-items/update-is-active/${item?.id}`}
                    />
                  </TableCell>

                  <TableCell>
                    <DateFormate date={item?.updated_at} hasTime />
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <UpdateGalleryItems initialValues={item} />

                      <DeleteModal
                        mutationFunction={() => deleteGalleryItems(item?.id)}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <PagePagination pagination={data?.result?.gallery_items?.pagination} />
    </div>
  );
};

export default GalleryItemsPage;
