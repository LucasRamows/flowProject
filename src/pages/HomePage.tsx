import { User } from "lucide-react";
import { Link } from "react-router-dom";
import Divinder from "../components/Divinder";
import Button from "../components/Button";
import FileComponent from "../components/File";

const data = {
  id:"kadbad",
  name: "Arquivo"
};

const HomePage = () => {
  return (
    <div className="p-5">
      <div className="flex w-full justify-between items-center">
        <Link to="/home">
          <img className="w-20 h-20 rounded-[8px]" src="logo.png" alt="" />
        </Link>

        <h1>Flows e Criatividade</h1>
        <button className="w-fit p-4 bg-card text-white rounded-full hover:bg-chart/80 transition-colors cursor-pointer">
          <User />
        </button>
      </div>
      <Divinder />
      <div className="flex w-full justify-end">
        <Button classname="text-sm">Criar novo documento</Button>
      </div>
      <div className="w-20">
        <FileComponent data={data} />
      </div>
    </div>
  );
};
export default HomePage;
