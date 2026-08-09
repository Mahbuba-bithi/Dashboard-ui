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
      <Link className="flex shrink-0 items-center justify-center" href={"/"}>
      <Image src="/logo.png" alt="logo" width={32} height ={32} />
      <span className="hidden lg:block" >BKGC</span>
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
