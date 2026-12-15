import Link from "next/link";

export default function SectionHeading({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-5 flex min-w-0 flex-wrap items-end justify-between gap-x-3 gap-y-1 border-b-4 border-ink pb-2">
      <h2 className="min-w-0 font-display text-base uppercase leading-none sm:text-2xl xl:text-3xl">
        <span className="mr-2 inline-block h-6 w-2 bg-brand align-middle" aria-hidden="true" />
        {title}
      </h2>
      {href && (
        <Link href={href} className="shrink-0 whitespace-nowrap text-xs font-black uppercase text-amber-700 hover:underline sm:text-sm">
          Ver tudo →
        </Link>
      )}
    </div>
  );
}
