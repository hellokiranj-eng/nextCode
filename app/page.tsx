'use client';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const[activeTab, setActiveTab] = useState("");
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Link href="/sign-up">
        <Button size="lg" className="h-12 px-8 rounded text-lg font-medium" >Book Now Button
          <ArrowRight className="mg-2"></ArrowRight>
        </Button>
        </Link>
        <div>
          <h1 className="justify-center">Tabset</h1>
          <div className="mx-auto h-10 p-10">
          <Button size="lg" onClick={() => setActiveTab("organize")} className={`rounded-lg px-6 py-3 text-sm font-medium ${activeTab === "organize" ? "bg-primary text-destructive" : "hover:bg-gray-200"}`}>Organize</Button>
          <Button size="lg" onClick={() => setActiveTab("hired")}>Hired</Button>
          </div>
        </div>
        <div>
        {activeTab === "organize" && (<Image src="/abc.webp" alt="this is first web image" width={1200} height={1000}/>)}
        {activeTab === "hired" && (<Image src="/kiran.jpeg" alt="this is first web image" width={1200} height={1000}/>)}
        </div>
      </main>
    </div>
  );
}
