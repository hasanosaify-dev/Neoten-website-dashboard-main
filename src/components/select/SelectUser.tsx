import SelectItem from "./SelectItem";
import { useGetUsersQuery } from "@/store/server/usersApi";

const SelectUsers = ({
  value,
  onChange,
  className,
}: {
  value: number | string | undefined;
  onChange: (value: number | string | undefined) => void;
  className?: string;
}) => {
  const { data, isLoading } = useGetUsersQuery(undefined);

  return (
    <SelectItem
      items={
        data?.result?.users?.map((item: any) => ({
          id: item?.id,
          name: {
            en: item?.first_name + " " + item?.last_name,
            ar: item?.first_name + " " + item?.last_name,
          },
        })) || []
      }
      value={value}
      setValue={onChange}
      isLoading={isLoading}
      className={className}
    />
  );
};

export default SelectUsers;
