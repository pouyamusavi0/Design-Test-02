import { Boutique, Header, OpenPanel } from "./boutique";
import { contact, details, featured, navigation } from "./collection";
import { EditorialPhoto, Icon, LongArrow, PiecePhoto } from "./visuals";

function Hero() {
  return (
    <section className="hero hero--photo" data-enter="" data-calm="left" aria-labelledby="hero-title">
      <EditorialPhoto name="portrait" />
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="hero-title" data-enter-whole="">
              <span className="label season block" data-assumed="">Womenswear / AW 2026</span>
              The Winter <em>Edit</em>
            </h1>
            <a className="action label btn" href="#collection">Discover the collection <LongArrow /></a>
          </div>
        </div>
        <div className="hero-foot flex items-center justify-between">
          <a className="scroll-cue label" href="#collection" aria-label="Scroll to collection">Scroll</a>
          <OpenPanel view="look" className="utility label look">View look <span className="ring-control"><Icon name="plus" size={18} /></span></OpenPanel>
        </div>
      </div>
    </section>
  );
}

function Collection() {
  return (
    <section id="collection" className="section" aria-labelledby="collection-title">
      <div className="wrap">
        <div className="section-head flex items-center justify-between gap-3">
          <h2 id="collection-title">The <em>Collection</em></h2>
          <OpenPanel className="action label btn">All pieces <LongArrow /></OpenPanel>
        </div>
        <div className="line-up grid sm:grid-cols-3">
          {featured.map(piece => (
            <OpenPanel key={piece.id} piece={piece} className="tile m-zoom" label={`View ${piece.name}`}>
              <PiecePhoto piece={piece} />
              <span className="ring-control"><Icon name="plus" size={18} /></span>
            </OpenPanel>
          ))}
        </div>
      </div>
    </section>
  );
}

function Campaign() {
  return (
    <section className="photo-band photo-band--bleed" id="campaign" aria-labelledby="campaign-title"
      aria-describedby="campaign-description">
      <EditorialPhoto name="coast" />
      <div className="wrap">
        <div className="photo-band__text">
          <p className="label season">The campaign</p>
          <p id="campaign-description" className="sr-only">A model in a long black coat stands on the rocks, her scarf blowing in the sea wind.</p>
          <h2 id="campaign-title">On the <em>coast</em></h2>
          <OpenPanel view="campaign" className="action btn label">Read the story <LongArrow /></OpenPanel>
        </div>
      </div>
    </section>
  );
}

function Maison() {
  return (
    <section id="maison" className="section ground-brand" data-moment="word-highlight" aria-labelledby="maison-title">
      <div className="wrap">
        <div className="philosophy">
          <h2 id="maison-title">The <em>Maison</em></h2>
          <p className="mo-wh__text">We start at the shoulder. A few millimetres here change how a coat hangs and how it moves when you walk.</p>
          <a className="action label btn" href="#contact">Contact the Maison <LongArrow /></a>
        </div>
        <div className="atelier"><EditorialPhoto name="atelier" /></div>
      </div>
    </section>
  );
}

function Discovery() {
  return (
    <section id="discover" className="section" data-moment="pinned-chapters" aria-labelledby="discover-title">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="discover-title">Collection <em>details</em></h2>
          <ol className="mo-pc__steps">
            {details.map(piece => (
              <li key={piece.id} className="mo-pc__step">
                <h3>
                  <OpenPanel piece={piece} className="relative flex items-center w-full min-h-11 pr-8 text-left">
                    {piece.name}<Icon name="plus" size={18} />
                  </OpenPanel>
                </h3>
                <p>{piece.detail}</p>
                <figure className="mo-pc__visual">
                  <PiecePhoto piece={piece} />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="closing" id="contact">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="flex flex-wrap gap-5 items-center justify-between">
            <h2>Contact the <em>Maison</em></h2>
            <a className="action label btn" href={contact}>Email the studio <LongArrow /></a>
          </div>
          <div className="signature" aria-hidden="true">Maison Véra</div>
        </div>
        <div>
          <nav aria-label="Footer" className="footer-columns grid grid-cols-2 sm:grid-cols-3">
            <div>
              <h3 className="label">Collection</h3>
              <a href="#collection">The Winter Edit</a>
              <OpenPanel>All pieces</OpenPanel>
            </div>
            <div>
              <h3 className="label">Maison Véra</h3>
              {navigation.slice(1, 3).map(([text, href]) => <a key={href} href={href}>{text}</a>)}
            </div>
            <div>
              <h3 className="label">Your selection</h3>
              <OpenPanel view="search">Search</OpenPanel>
              <OpenPanel view="saved">Saved pieces</OpenPanel>
            </div>
          </nav>
          <div className="footer__legal flex items-center justify-between">
            <small>© Maison Véra {new Date().getFullYear()}</small>
            <a href="#top" className="label utility">Back to top <Icon name="up" size={17} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <Boutique>
      <Header />
      <main id="top" tabIndex={-1}>
        <Hero />
        <Collection />
        <Campaign />
        <Maison />
        <Discovery />
      </main>
      <Footer />
    </Boutique>
  );
}