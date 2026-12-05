import { Header } from "@/components/Header";

/** Home: the header floats over the hero. */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header overlay />
      <main className="flex-1">{children}</main>
    </>
  );
}
