import Divinder from "../components/Divinder";
import { Circle, Hexagon, Square, Triangle, User } from "lucide-react";
import { useDnD } from "./DnDContext";

const SideBar = ({ data }: any) => {
  const [_, setType] = useDnD();

  const onDragStart = (event:any, nodeType:any) => {
    setType(nodeType);
    console.log(nodeType)
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="w-64 bg-sidebar p-2 flex flex-col h-full">
      <div className="w-full flex items-center justify-center gap-2 hover:bg-accent-foreground">
        <img src="vite.svg" alt="logo" className="w-6 h-6" />
        <p className="text-primary font-bold">FlowProjetil</p>
      </div>
      <Divinder />
      <div className="w-full grid grid-cols-4 items-center justify-center">
        <div className="flex justify-center" onDragStart={(event) => onDragStart(event, 'square')} draggable>
          <Square className="w-[34px] h-[34px]" />
        </div>
        <div className="flex justify-center" onDragStart={(event) => onDragStart(event, 'circle')} draggable>
          <Circle className="w-[34px] h-[34px]" />
        </div>
        <div className="flex justify-center" onDragStart={(event) => onDragStart(event, 'hexagon')} draggable>
          <Hexagon className="w-[34px] h-[34px]" />
        </div>
        <div className="flex justify-center" onDragStart={(event) => onDragStart(event, 'triangle')} draggable>
          <Triangle className="w-[34px] h-[34px]" />
        </div>
      </div>

      <button className="cursor-pointer flex items-center mt-auto bg-muted rounded-[8px] p-2">
        <User className="p-2 w-10 h-10 bg-card rounded-[8px]" />
        <div className="flex flex-col flex-1">
          <p className="flex-1 text-sm text-center">{data.name}</p>
          <p className="flex-1 text-xs   text-center text-muted-foreground">
            {data.email}
          </p>
        </div>
      </button>
    </div>
  );
};

export default SideBar;
