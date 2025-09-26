import { Route, Routes } from "react-router-dom";
import Flow from "./pages/flow/Flow";
import DashPage from "./pages/flow/DashPage";
import HomePage from "./pages/HomePage";
import { DnDProvider } from "./components/DnDContext";
import { ReactFlowProvider } from "@xyflow/react";

const App = () => {
  document.documentElement.classList.add("dark");

  return (
    <div className="text-2xl font-bold">
      <Routes>
        {/* Rota pública */}
        <Route path="/" element={<HomePage />} />

        {/* Rota protegida / Dashboard */}
        <Route element={<DashPage />}>
          {/* Aqui adicionamos os providers para o Flow */}
          <Route
            path="/flow"
            element={
              <ReactFlowProvider>
                <DnDProvider>
                  <Flow />
                </DnDProvider>
              </ReactFlowProvider>
            }
          />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
