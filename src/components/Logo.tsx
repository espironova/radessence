import Image from "next/image";
import Link from "next/link";

/** `overlay`: wordmark turns ivory on desktop, where the hero behind it is deep green. */
export function Logo({ size = "md", tone = "default" }: { size?: "md" | "lg"; tone?: "default" | "overlay" }) {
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
        className={`font-mark font-semibold tracking-[0.08em] transition-colors duration-500 ${
          tone === "overlay" ? "text-forest md:text-ivory" : "text-forest"
        } ${big ? "text-2xl" : "text-xl"}`}
      >
        RADESSENCE<sup className="ml-0.5 align-super text-[0.45em]">®</sup>
      </span>
    </Link>
  );
}
