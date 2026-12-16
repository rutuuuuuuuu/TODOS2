import { Christ } from "@/components/christ";
import { TestPage } from "@/components/dasgal";
import { ToDo } from "@/components/toDo";
import { Todos } from "@/components/v1";
import { Vee } from "@/components/v2";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-screen h-screen bg-[#EAF0EB]">
      <div className="w-100 h-100 bg-white m-auto mt-20 rounded-xl">
        <ToDo />
      </div>
      <TestPage />
      <Christ />
      <Todos />
      <Vee />
    </div>
  );
}
