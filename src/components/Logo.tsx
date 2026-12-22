import { LayoutGrid } from "lucide-react";

interface LogoProps {
  inverted?: boolean;
}

export function Logo({ inverted = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform ${
          inverted
            ? "bg-white text-[#157A3D]"
            : "bg-[#157A3D] text-white shadow-sm shadow-[#157A3D]/25"
        }`}
      >
        <LayoutGrid className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span
        className={`text-lg font-extrabold tracking-tight ${
          inverted ? "text-white" : "text-[#111827]"
        }`}
      >
        Tolunsoft
      </span>
    </span>
  );
}
