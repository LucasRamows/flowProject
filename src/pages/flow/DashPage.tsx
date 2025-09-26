import { useState } from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../../components/SideBar";
import { ReactFlowProvider } from "@xyflow/react";
import { DnDProvider } from "../../components/DnDContext";
const DashPage = () => {
  const [changed, setChanged] = useState(false);
  const [nodes, setChangedNodes] = useState();

  const data = {
    name: "Lucas Ramos",
    email: "lucas@gmail.com",
  };
  const btnClicked = () => {};
  return (
    <div className="flex h-screen w-screen">
      <SideBar data={data} />
      <div className="flex-1 relative">
        <ReactFlowProvider>
          <DnDProvider>
            <Outlet context={{ changed, setChanged, nodes, setChangedNodes }} />
          </DnDProvider>
        </ReactFlowProvider>
        {changed ? (
          <div className="absolute top-4 right-4">
            <button
              onClick={btnClicked}
              className="text-sm bg-blue-500 text-white px-4 py-2 rounded-[8px] shadow-md hover:bg-blue-600 transition-colors"
            >
              Salvar
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};
export default DashPage;
