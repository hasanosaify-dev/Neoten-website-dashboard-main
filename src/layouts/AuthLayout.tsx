import ChangeLanguage from "@/components/common/ChangeLanguage";
import Image from "@/components/common/Image";
import { Card } from "@/components/ui/card";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 py-10 px-6 space-y-6">
        <Image
          src={"/logo.svg"}
          alt="Newton"
          className="w-44 h-auto mx-auto object-contain"
          width="128"
          height="63"
          title="Newton"
        />

        <Card className="max-w-xl mx-auto space-y-4 p-6">
          <Outlet />
        </Card>

        <div className="mx-auto w-fit">
          <ChangeLanguage />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
