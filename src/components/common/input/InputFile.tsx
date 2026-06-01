import {
  FileIcon,
  FileTextIcon,
  ImageIcon,
  Trash2Icon,
  UploadCloudIcon,
} from "lucide-react";
import { FC, useCallback, useId, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";

interface IInputProps {
  title?: string;
  defaultValue?: FileList | File | null;
  onValueChange: (params: any) => void;
  multiple?: boolean;
  accept?: string;
}

interface ResultInterface {
  path: string;
  file: File;
}

const InputFile: FC<IInputProps> = ({
  defaultValue,
  multiple = false,
  onValueChange,
  accept,
}) => {
  const { t } = useTranslation();
  const ElementID = useId();
  const inputFileRef = useRef<HTMLInputElement>(null);

  const GenerateFileSize = (size: number) =>
    new Intl.NumberFormat("en-us", { notation: "compact" }).format(size);

  const GenerateURI = useMemo(() => {
    let result: Array<ResultInterface> = [];
    if (!defaultValue) return result;

    const isArray = defaultValue instanceof FileList;

    if (typeof defaultValue === "string") {
      result.push({
        path: defaultValue,
        file: new File([], defaultValue),
      });
      return result;
    }

    if (!(defaultValue instanceof FileList || defaultValue instanceof File))
      return result;

    if (isArray) {
      for (let index = 0; index < defaultValue?.length; index++) {
        const file = defaultValue[index];
        result.push({
          path: URL.createObjectURL(file as File),
          file: file as File,
        });
      }
    } else {
      result.push({
        path: URL.createObjectURL(defaultValue as File),
        file: defaultValue,
      });
    }

    return result;
  }, [defaultValue]);

  const RemoveAttachment = useCallback(
    function (item: ResultInterface) {
      const element = document.getElementById(
        ElementID
      ) as HTMLInputElement | null;
      const isArray = defaultValue instanceof FileList;
      let dt = new DataTransfer();

      if (isArray) {
        for (let index = 0; index < defaultValue?.length; index++) {
          const file = defaultValue[index];
          if (file.name !== item.file.name) {
            dt.items.add(file);
          }
        }
        onValueChange(dt.files);
        if (element) element.files = dt.files;
      } else {
        onValueChange(undefined);
        if (element) element.value = "";
      }
    },
    [defaultValue]
  );

  return (
    <>
      <div className="form-group">
        <label
          htmlFor={ElementID}
          className="flex flex-col items-center text-center justify-center gap-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer p-6 hover:bg-gray-100"
        >
          <div className="shrink-0">
            <UploadCloudIcon width={40} height={40} />
          </div>

          <div className="space-y-2">
            <p className="font-semibold">{t("browse-files")}</p>
            <p className="text-sm text-gray-500">{t("browse-files-content")}</p>
          </div>

          <input
            type="file"
            name={ElementID}
            id={ElementID}
            className="hidden"
            onChange={({ target }: { target: HTMLInputElement }) => {
              onValueChange(multiple ? target?.files : target?.files?.[0]);
            }}
            multiple={multiple}
            ref={inputFileRef}
            accept={accept}
          />
        </label>
      </div>
      {defaultValue ? (
        <div className="grid">
          <ul className="flex items-center gap-3 flex-wrap">
            {GenerateURI.map(
              (item: ResultInterface, index: string | number) => (
                <li className="shrink-0 max-w-full" key={index}>
                  <a
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex gap-3 bg-gray-100 rounded-xl p-3"
                  >
                    <span className="shrink-0 text-gray-500 self-center">
                      <GenerateIconByType type={item.file.type} />
                    </span>
                    <div className="flex-1 shrink-0">
                      <div className="grid">
                        <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                          {item.file.name}
                        </p>
                      </div>
                      <p className="text-xs font-medium text-gray-500">
                        {GenerateFileSize(item.file.size)}
                      </p>
                    </div>
                    <span className="shrink-0 self-center">
                      <button
                        className="w-8 h-8 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center"
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          RemoveAttachment(item);
                        }}
                      >
                        <span className="shrink-0">
                          <Trash2Icon width={18} />
                        </span>
                      </button>
                    </span>
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      ) : null}
    </>
  );
};

export default InputFile;

const GenerateIconByType = ({ type }: { type: string }) => {
  if (/image/.test(type)) {
    return <ImageIcon size={25} aria-hidden="true" />;
  } else if (/pdf/.test(type)) {
    return <FileTextIcon size={25} aria-hidden="true" />;
  } else {
    return <FileIcon size={25} aria-hidden="true" />;
  }
};
