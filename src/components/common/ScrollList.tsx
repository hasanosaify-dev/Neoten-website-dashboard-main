"use client";

import { LoaderIcon } from "lucide-react";
import { useEffect } from "react";
import { SetURLSearchParams } from "react-router-dom";

const ScrollList = ({
  className,
  pagination,
  children,
  isPending,
  params,
  setParams,
}: {
  className?: string;
  pagination: any;
  children: React.ReactNode;
  isPending: boolean;
  setParams: SetURLSearchParams;
  params: URLSearchParams;
}) => {
  const page = Number(params.get("page")) || 1;

  useEffect(() => {
    const handleScroll = () => {
      if (pagination.current_page >= pagination.total_pages || isPending) {
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 80
      ) {
        setParams((params) => {
          params.set("page", String(page + 1));
          return params;
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page, isPending, pagination]);

  return (
    <div className={className}>
      {children}
      {page < pagination.total_pages && (
        <div className="col-span-full flex justify-center py-6">
          <LoaderIcon size={28} className="animate-spin text-primary" />
        </div>
      )}
    </div>
  );
};

export default ScrollList;
