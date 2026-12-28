import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import PageHero from "./PageHero";
import { guides } from "../lib/billingGuides";
import { getPostBySlug } from "../lib/blogPosts";
import styles from "./BillingGuide.module.css";

export function guideMetadata(slug) {
  const {title, metaTitle, metaDescription} = guides.find(g => g.slug === slug);
  const url = "https://myrimedicalbilling.com/" + slug;
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title, description: metaDescription, url, siteName: "MYRI Medical Billing", type: "website",
      images: [{ url: "https://myrimedicalbilling.com/og-image.png", width: 1200, height: 630, alt: "MYRI Medical Billing: chiropractic billing, done right" }],
    },
  };
}

export function GuideDirectory() {
  return <section className={styles.directory} aria-label="Billing guides">
    <h2>Find billing help for your practice</h2>
    <div>{guides.map(g=><Link key={g.slug} href={"/"+g.slug}>{g.title} →</Link>)}</div>
  </section>;
}

export default function BillingGuide({slug}) {
  const g = guides.find(item => item.slug === slug);
  const root = "https://myrimedicalbilling.com";
  const url = root + "/" + slug;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url + "#page", url,
        name: g.title, description: g.metaDescription, inLanguage: "en-US",
        publisher: { "@id": root + "/#organization" },
        breadcrumb: { "@id": url + "#trail" },
        relatedLink: root + "/blog/" + g.article,
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#trail",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: root + "/" },
          { "@type": "ListItem", position: 2, name: "Services", item: root + "/services" },
          { "@type": "ListItem", position: 3, name: g.title, item: url },
        ],
      },
    ],
  };
  return <><Nav/><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, "\\u003c")}} />
    <PageHero eyebrow={g.topic} title={g.title} desc={g.intro} img="/images/services-hero.jpg" pos="right 20%" breadcrumb={<><Link href="/">Home</Link> › <Link href="/services">Services</Link> › {g.topic}</>}/>
    <article className={styles.content}>
      <h2>{g.heading}</h2>
      <div className={styles.steps}>{g.steps.map(([name,body],i)=><section key={name}>
        <span>0{i+1}</span><h3>{name}</h3><p>{body}</p>
      </section>)}</div>
      {g.extra?.map(([title, text, link]) => (
        <section key={title} style={{marginBottom: 30}}><h2>{title}</h2><p>{text}</p>{link && <Link href={link.href}>{link.label} →</Link>}</section>
      ))}
      {slug === "outsource-chiropractic-billing" && <p><Link href="/small-practice-chiropractic-billing">Compare billing costs for a solo or small practice →</Link></p>}
      <h2>{g.question}</h2><p>{g.answer}</p>
      <Link href={"/blog/"+g.article}>{getPostBySlug(g.article).title} →</Link>
      {slug==="new-chiropractic-practice-billing" && <section className={styles.check}>
        <h2>Is your office ready to bill?</h2>
        <p>Check each item you have confirmed. Bring any unchecked items to your kickoff meeting. Your selections stay on this page.</p>
        {["Provider and location approvals documented","Payer routing and software access verified","Visit handoff tested with a training case","Payment posting and follow-up assigned"].map(t=><label key={t}><input type="checkbox"/> {t}</label>)}
        <strong>All four checks complete. Schedule a first-week reconciliation.</strong>
      </section>}
      <aside><h2>Discuss your billing needs</h2>
        <p>Setup fees vary by practice size and billing requirements. Request a quote using practice details only. Please leave out patient information.</p>
        <Link href={"/contact?from="+slug}>Talk to MYRI →</Link>
        <Link href={"/pricing?from="+slug}>Compare pricing</Link>
        <a href="/revenuescan/#cost-comparison">Estimate billing costs</a>
      </aside>
      <Link href="/services#billing-guides">Browse all billing guides →</Link>
    </article>
  </main><Footer/></>;
}
