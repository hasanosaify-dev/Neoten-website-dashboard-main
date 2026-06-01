import { Button } from "@/components/ui/button";
import Image from "@/components/common/Image";

const OutPermission = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="border rounded-lg shadow-sm py-8 px-4 max-w-xl flex flex-col justify-center items-center gap-6">
        <Image
          src="/images/accept.png"
          alt="Access Denied"
          width="200"
          height="200"
        />

        <div className="space-y-4">
          <h1 className="text-xl font-semibold text-gray-500">
            You don't have permission to view this page
          </h1>

          <Button onClick={() => window.history.back()} className="w-full">
            Go back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OutPermission;
