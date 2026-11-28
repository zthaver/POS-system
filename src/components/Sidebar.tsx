import Link from "next/link";
import { MdInventory2, MdPointOfSale,MdLogin } from "react-icons/md";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col bg-sky-950 p-4 text-white">
      <div className="mb-8 flex items-center gap-2 px-2 text-xl font-bold">
        <MdPointOfSale size={28} />
        <span>Zain POS</span>
      </div>
      <nav className="flex flex-col gap-1">
        <Link
          href="/products"
          className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-sky-800"
        >
          <MdInventory2 size={20} />
          <span>Products</span>  
        </Link>

        <Link href="/login"
        className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-sky-800">
          <MdLogin size={20} />
          <span>Login</span>
        </Link>

      </nav>
    </aside>
  );
}