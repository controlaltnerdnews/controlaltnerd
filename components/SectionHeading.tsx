import Link from "next/link";

export default function SectionHeading({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b-4 border-ink pb-2">
      <h2 className="font-display text-2xl uppercase leading-none sm:text-3xl">
        <span className="mr-2 inline-block h-6 w-2 bg-brand align-middle" aria-hidden="true" />
        {title}
      </h2>
      {href && (
        <Link href={href} className="whitespace-nowrap text-sm font-black uppercase text-amber-700 hover:underline">
          Ver tudo →
        </Link>
      )}
    </div>
  );
}
