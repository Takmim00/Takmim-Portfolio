import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center text-ink">
      <div className="max-w-md space-y-5 p-8 rounded-3xl ice-card">
        <p className="font-mono text-xs uppercase tracking-widest text-ice">
          404 // NOT FOUND
        </p>
        <h1 className="font-display text-5xl font-bold tracking-tight text-ink">
          Page Not Found
        </h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          The requested page does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ice text-[#06090E] text-xs font-semibold shadow-ice"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
