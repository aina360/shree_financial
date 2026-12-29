import Link from "next/link";

export default function PageHero({ title, sub, trail }: { title: string; sub?: string; trail?: { label: string; href: string }[] }) {
  return (
    <section className="page-hero rf-page-hero">
      <div className="wrap">
        <span className="rf-pill rf-pill-soft"><i /> SERVING INVESTORS SINCE 2007 • AMFI ARN-173086</span>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {trail?.filter((t) => t.label !== "Home").map((t) => (<span key={t.href + t.label}> / <Link href={t.href}>{t.label}</Link></span>))}
          {" / "}<span>{title}</span>
        </nav>
      </div>
    </section>
  );
}
