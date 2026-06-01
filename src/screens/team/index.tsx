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

import { useTranslation } from "react-i18next";
import DeleteModal from "@/components/common/DeleteModal";
import {
  useDeleteTeamMembersMutation,
  useGetTeamMembersQuery,
} from "@/store/server/teamApi";
import Image from "@/components/common/Image";

const TeamMembersPage = () => {
  const [params] = useSearchParams({
    page: "1",
  });

  const { data, isLoading, isFetching } = useGetTeamMembersQuery({
    params: params.toString() || "page=1",
  });

  const [deleteMember] = useDeleteTeamMembersMutation();

  const {
    i18n: { language },
  } = useTranslation();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between gap-6 flex-wrap">
        <SearchInput isLoading={isLoading || isFetching} />

        <Link to="/team/add" className="flex items-center gap-2">
          <Button>{t("add-member")}</Button>
        </Link>
      </div>

      <Card className="shadow-none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("photo")}</TableHead>
              <TableHead>{t("name")}</TableHead>
              <TableHead>{t("job-title")}</TableHead>
              <TableHead>{t("about-member")}</TableHead>
              <TableHead>{t("last-update")}</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!data?.result?.team_members?.data?.length ? (
              <EmptyTable isLoading={isLoading || isFetching} />
            ) : (
              data?.result?.team_members?.data?.map(
                (item: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Image
                        src={item?.photo}
                        alt={item?.name?.[language || "ar"]}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    </TableCell>
                    <TableCell>
                      {item?.name?.[language || "ar"] || "-"}
                    </TableCell>

                    <TableCell>
                      {item?.position?.[language || "ar"] || "-"}
                    </TableCell>

                    <TableCell>
                      <p className="text-muted-foreground max-w-72 whitespace-normal">
                        {item?.about?.[language || "ar"]}
                      </p>
                    </TableCell>

                    <TableCell>
                      <DateFormate date={item?.updated_at} hasTime />
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Link to={`/team/${item?.id}`}>
                          <Button variant={"muted"}>{t("edit")}</Button>
                        </Link>

                        <DeleteModal
                          mutationFunction={() => deleteMember(item?.id)}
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

      <PagePagination pagination={data?.result?.team_members?.pagination} />
    </div>
  );
};

export default TeamMembersPage;
