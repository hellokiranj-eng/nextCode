import { Briefcase, BriefcaseBusiness, BriefcaseIcon } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <div>
      <h1>This is Navbar</h1>
      <Link href="/"
        className="flex items-center gap-2 text-xl">
        <Briefcase></Briefcase>
        Job career
      </Link>
    </div>
  );
}