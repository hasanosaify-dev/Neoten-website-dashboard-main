import LoadingPage from "@/components/common/LoadingPage";
import DashboardCard from "@/components/common/DashboardCard";

import { useGetDashboardQuery } from "@/store/server/userApi";
import { useTranslation } from "react-i18next";
import {
  Star,
  UserRound,
  HelpCircle,
  BriefcaseBusiness,
  FileUserIcon,
} from "lucide-react";

const Home = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useGetDashboardQuery(undefined);

  if (isLoading) return <LoadingPage />;

  const summary = data?.result?.summary;

  const items = [
    { key: "vacancies_count", icon: BriefcaseBusiness },
    { key: "job_applications_count", icon: FileUserIcon },
    { key: "team_members_count", icon: UserRound },
    { key: "reviews_count", icon: Star },
    { key: "faqs_count", icon: HelpCircle },
  ];

  return (
    <div className="bg-muted/50 min-h-dvh">
      <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map(({ key, icon: Icon }) => (
          <DashboardCard
            key={key}
            title={t(key)}
            value={summary?.[key]}
            icon={<Icon size={30} className="text-muted-foreground" />}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
