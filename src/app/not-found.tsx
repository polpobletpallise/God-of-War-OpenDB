import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found!",
  robots: {
    index: false
  }
};

export default function Custom404() {
    return (
        <div className="absolute left-1/2 top-1/2 -translate-1/2 bg-card rounded-xl p-6 flex flex-col gap-4">
            <h1 className="text-xl font-semibold">Page not found!</h1>
            <Button variant="ghost">
                <a href="/" className="flex-1 flex items-center justify-center gap-1"><ArrowLeft /> Go Back</a>
            </Button>
        </div>
    )
}