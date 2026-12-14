import { ToDo } from "@/components/toDo";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-screen h-screen bg-[#EAF0EB]">
      <div className="w-100 h-100 bg-white m-auto mt-20 rounded-xl">
        <ToDo />
      </div>
    </div>
  );
}
