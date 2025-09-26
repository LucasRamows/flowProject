import { File } from "lucide-react";

const FileComponent = ({ data }: any) => {
  return (
    <div className="w-full min-w-[20rem] bg-card rounded-[8px] p-2">
      <div className="flex gap-4 items-center">
        <File /> <p className="text-sm">{data.name}</p>
      </div>

    </div>
  );
};

export default FileComponent;
