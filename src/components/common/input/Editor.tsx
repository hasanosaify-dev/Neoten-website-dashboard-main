import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function Editor({
  onChange,
  value,
  className,
}: {
  value: string | undefined;
  onChange: (
    value: string | undefined,
    delta: any,
    source: any,
    editor: ReactQuill.UnprivilegedEditor
  ) => void;
  className?: string;
}) {
  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      className={className}
    />
  );
}
