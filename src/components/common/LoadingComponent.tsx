import { LoaderIcon } from "lucide-react";

function LoadingComponent() {
  return (
    <div className="fixed inset-0 w-screen min-h-screen bg-background flex items-center justify-center p-8 z-50">
      <div className="shrink-0 flex flex-col justify-center items-center p-4 rounded-lg bg-accent shadow-2xl shadow-gray-800/10">
        <LoaderIcon size={32} className="animate-spin text-primary" />
      </div>
    </div>
  );
}

export default LoadingComponent;
