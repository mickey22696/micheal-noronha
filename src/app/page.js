import Link from "next/link";
import TypewriterHeadline from "./components/TypewriterHeadline";

export default function HomePage() {
  return (
    <main>
      <section className="hero wrap">
        <aside className="new-year-banner" aria-label="Happy New Year 2027">
          <span className="new-year-halo" aria-hidden="true" />
          <span className="new-year-spark new-year-spark-one" aria-hidden="true">✦</span>
          <span className="new-year-spark new-year-spark-two" aria-hidden="true">✧</span>
          <span className="new-year-spark new-year-spark-three" aria-hidden="true">✳</span>
          <div className="new-year-copy">
            <span className="new-year-kicker"><i /> A FRESH YEAR. A BOLDER OUTLOOK.</span>
            <strong>Make it <em>remarkable.</em></strong>
            <span className="new-year-subtitle">Wishing you clarity, courage and new possibilities in 2027.</span>
            <span className="new-year-signoff">HAPPY NEW YEAR <b>— 2027</b></span>
          </div>
          <div className="new-year-year" aria-hidden="true"><span>TWENTY</span><b>27</b><i>✦</i></div>
          <span className="new-year-banner-index" aria-hidden="true">01 / 365</span>
        </aside>
        <p className="eyebrow">INDEPENDENT DIGITAL STUDIO · INDIA</p>
        <TypewriterHeadline />
        <p className="lead">
          Thoughtful design and dependable technology for freelancers, ambitious startups and established businesses.
        </p>
        <div className="actions">
          <Link className="btn primary" href="/contact/">Get in touch ↗</Link>
          <Link className="text-link" href="/services/">Explore services</Link>
        </div>
        <div className="hero-note">Strategy · Design · Development · Technology</div>
      </section>

      <section className="band">
        <div className="wrap band-grid">
          <div>
            <p className="eyebrow">WHO I WORK WITH</p>
            <h2>Built around your<br />next chapter.</h2>
          </div>
          <div className="audience">
            <article><b>01 / FREELANCERS</b><h3>Look professional.<br />Win better work.</h3></article>
            <article><b>02 / STARTUPS</b><h3>Move from idea<br />to launch.</h3></article>
            <article><b>03 / CORPORATE</b><h3>Modernise and<br />scale with clarity.</h3></article>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <p className="eyebrow">WHAT I DO</p>
        <h2>Digital, made useful.</h2>
        <div className="cards">
          <Link href="/services/" className="service-card">
            <span>01</span><h3>Websites &amp; platforms</h3>
            <p>Fast, accessible websites and scalable digital platforms.</p>
          </Link>
          <Link href="/services/" className="service-card">
            <span>02</span><h3>Product &amp; UX design</h3>
            <p>Clear interfaces and thoughtful user experiences.</p>
          </Link>
          <Link href="/services/" className="service-card">
            <span>03</span><h3>Apps &amp; automation</h3>
            <p>Connected tools, integrations and smarter workflows.</p>
          </Link>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta-inner">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s make something<br />that moves you forward.</h2>
          <Link className="btn light" href="/contact/">Get in touch ↗</Link>
        </div>
      </section>
    </main>
  );
}
