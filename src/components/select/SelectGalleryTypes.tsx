import { useGetGalleryTypesQuery } from "@/store/server/galleryTypesApi";
import SelectItem from "./SelectItem";

const SelectGalleryTypes = ({
  value,
  onChange,
  className,
}: {
  value: number | string | undefined;
  onChange: (value: number | string | undefined) => void;
  className?: string;
}) => {
  const { data, isLoading } = useGetGalleryTypesQuery({
    params: {
      is_active: 1,
    },
  });

  return (
    <SelectItem
      items={data?.result?.gallery_types || []}
      value={value}
      setValue={onChange}
      isLoading={isLoading}
      className={className}
    />
  );
};

export default SelectGalleryTypes;
