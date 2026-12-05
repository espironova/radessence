import Image from "next/image";
import Link from "next/link";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Radessence home">
      <Image
        src="/brand/clover.png"
        alt=""
        width={236}
        height={186}
        priority
        className={`${big ? "h-10 w-auto" : "h-8 w-auto"}`}
      />
      <span
        className={`font-mark font-semibold tracking-[0.08em] text-forest ${big ? "text-2xl" : "text-xl"}`}
      >
        RADESSENCE<sup className="ml-0.5 align-super text-[0.45em]">®</sup>
      </span>
    </Link>
  );
}
