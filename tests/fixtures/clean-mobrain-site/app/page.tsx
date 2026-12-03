import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "@phosphor-icons/react/dist/ssr";

export default function CleanHomePage() {
  return (
    <main className="flex min-h-[100svh] flex-col justify-center ms-4 text-start">
      <div className="flex items-center gap-2">
        <Compass className="size-5" weight="duotone" />
        <span>Noor Architecture Studio</span>
      </div>
      <h1 className="mt-4 text-4xl font-bold ltr:tracking-tight">
        Designing civic spaces across Cairo and Riyadh
      </h1>
      <Link href="/projects" className="mt-6 inline-flex items-center gap-2">
        <span>Explore selected works</span>
        <ArrowRight className="size-4 rtl:rotate-180" />
      </Link>
      <Image
        src="/studio.jpg"
        alt="Architectural studio courtyard in daylight"
        width={1200}
        height={800}
        priority
      />
    </main>
  );
}
