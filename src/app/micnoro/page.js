import Link from "next/link";

export const metadata = {
  title: "MICNORO",
  description: "The creator side of Micheal Noronha — mobile gaming, live streams, technology and honest hands-on reviews."
};

export default function MicnoroPage() {
  return (
    <main className="micnoro-page">
      <section className="micnoro-hero wrap">
        <div className="micnoro-orbit" aria-hidden="true"><span>MN</span></div>
        <p className="eyebrow">THE CREATOR SPACE</p>
        <p className="micnoro-wordmark">MICNORO<span>®</span></p>
        <h1>Play. Explore.<br /><em>Stay curious.</em></h1>
        <p className="micnoro-lead">
          A creator platform covering mobile gaming, live streams, technology and hands-on reviews — made for curious audiences.
        </p>
        <div className="actions">
          <a className="btn primary" href="https://www.youtube.com/@micnoro" target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
          <Link className="text-link" href="/contact/">Business enquiries</Link>
        </div>
        <div className="micnoro-meta"><span>INDEPENDENT CREATOR</span><i /> <span>INDIA · GLOBAL AUDIENCE</span></div>
      </section>

      <section className="micnoro-dark">
        <div className="wrap micnoro-content">
          <p className="eyebrow">WHAT TO EXPECT</p>
          <h2>Technology meets<br />everyday curiosity.</h2>
          <div className="micnoro-topics">
            <article><b>01</b><h3>Mobile gaming</h3><p>Gameplay, discoveries and the moments worth sharing.</p></article>
            <article><b>02</b><h3>Live &amp; short-form</h3><p>Live sessions and quick content built around the community.</p></article>
            <article><b>03</b><h3>Tech &amp; reviews</h3><p>Hardware, apps and useful technology explored hands-on.</p></article>
          </div>
        </div>
      </section>

      <section className="wrap micnoro-partners">
        <p className="eyebrow">LET’S CREATE SOMETHING</p>
        <h2>For brands, teams<br />and good ideas.</h2>
        <p>Open to thoughtful partnerships, product features and campaigns that make sense for the audience.</p>
        <Link className="btn primary" href="/contact/">Start a conversation ↗</Link>
      </section>
    </main>
  );
}
