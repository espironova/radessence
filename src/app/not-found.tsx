import Link from "next/link";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-xl px-5 py-24 text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-4 font-display text-5xl text-forest">This page has wandered off.</h1>
          <Link href="/shop" className="mt-8 inline-block rounded-full bg-forest px-7 py-3.5 text-sm text-ivory hover:bg-forest-deep">
            Back to the shop
          </Link>
        </section>
      </main>
    </>
  );
}
