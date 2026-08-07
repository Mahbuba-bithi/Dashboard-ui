import Link from "next/link";
import Image from "next/image";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";

export default function DashboardLayout
({ children }: LayoutProps<"/">) {
  return (
   <div className="h-screen flex">
    {/* LEFT */}
    <div className="w-[14%] md:w-[8%] lg:w-[14%] xl:w-[14%] p-4 bg-red-200">
      <Link className="flex items-center justify-center" href={"/"}>
      <Image src="/logo.png" alt="logo" width={32} height ={32} />
      <span className="hidden lg:block" >BKGC</span>
      </Link>
      <Menu/>
      </div>
      





    {/* RIGHT */}
    <div className="w-[86%] md:w-[92%] lg:w-[86%] xl:w-[86%] bg-[#f7f8fa overflow-scroll]">
      <Navbar/>
      {children}
    </div>
    </div>
  );
}
