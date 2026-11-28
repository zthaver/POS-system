import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <main>
      <div className="flex">
        <Sidebar/>
        <div className="mt-5" id="bodyDiv">
          Hello World
        </div>
      </div>
    </main>
  );
}
