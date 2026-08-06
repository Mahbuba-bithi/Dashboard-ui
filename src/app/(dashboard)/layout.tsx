import Link from "next/link";

export default function DashboardLayout
({ children }: LayoutProps<"/">) {
  return (
   <div className="h-screen flex">
    {/* LEFT */}
    <div className="w-[14%] md:w-[8%] lg:w-[14%] xl:w-[14%] bg-gray-200">
      <Link href={"/"}>
      <Image src=""
      </Link>
      </div>
    {/* RIGHT */}
    <div className="w-[86%] md:w-[92%] lg:w-[86%] xl:w-[86%] bg-red-700">r</div>
    </div>
  );
}
