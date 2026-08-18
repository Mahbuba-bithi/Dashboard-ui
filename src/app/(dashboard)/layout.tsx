import Link from "next/link";
import Image from "next/image";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";

export default function DashboardLayout
({ children }: LayoutProps<"/">) {
  return (
   <div className="h-screen flex">
    {/* LEFT */}
    <div className="w-[14%] md:w-[8%] lg:w-[14%] xl:w-[14%] h-screen shrink-0 p-4 bg-red-200 flex flex-col overflow-hidden">
      <Link className="mb-6 flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white/60 p-2 shadow-sm ring-1 ring-red-100" href={"/"}>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-lg font-black text-white shadow-md">
          A
        </div>
        <div className="hidden lg:block text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500">Alo</p>
          <p className="text-base font-black tracking-wide text-red-700">Academi</p>
        </div>
      </Link>
      <Menu/>
      </div>
      





    {/* RIGHT */}
    <div className="w-[86%] md:w-[92%] lg:w-[86%] xl:w-[86%] h-screen min-w-0 overflow-y-auto bg-[#f7f8fa]">
      <Navbar/>
      {children}
    </div>
    </div>
  );
}
