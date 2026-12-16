"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { contact, look, navigation, pieces, type Piece } from "./collection";
import { Icon, LongArrow, PiecePhoto } from "./visuals";

const titles = {
  menu: "Menu", search: "Search", saved: "Saved pieces", look: "The look",
  all: "The collection", campaign: "On the coast",
};
type View = keyof typeof titles;
type Panel = { view: View; piece?: Piece; fromList?: boolean };
const BoutiqueContext = createContext<{
  open: (panel: Panel) => void;
  panel?: Panel;
  saved: string[];
} | null>(null);
const useBoutique = () => useContext(BoutiqueContext)!;
const storageKey = "maison-vera.saved";

export function Boutique({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<Panel>();
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const previous = useRef<string | null>(null);

  useEffect(() => {
    function restore() {
      try {
        const ids: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(ids)) setSaved(pieces.map(p => p.id).filter(id => ids.includes(id)));
      } catch { /* Private browsing can disable storage. */ }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);

  useEffect(() => {
    const sheet = dialog.current;
    if (!panel || !sheet) return;
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    (input.current || title.current)?.focus({ preventScroll: true });
    if (!panel.piece && previous.current) {
      document.getElementById(previous.current)?.focus();
      previous.current = null;
    }
  }, [panel]);

  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Keep in memory. */ }
  }

  function close() {
    previous.current = null;
    dialog.current?.close();
    setPanel(undefined);
    setQuery("");
  }

  const piece = panel?.piece;
  const view = panel?.view;
  const results = view === "saved" ? pieces.filter(p => saved.includes(p.id))
    : view === "look" ? look
    : view === "search" ? pieces.filter(p => {
      const words = [p.name, p.colour, p.category, p.detail].join(" ").toLowerCase();
      return query.trim().toLowerCase().split(/\s+/).every(word => words.includes(word));
    }) : pieces;

  return (
    <BoutiqueContext.Provider value={{ open: setPanel, panel, saved }}>
      {children}
      <dialog id="boutique" ref={dialog} aria-labelledby={panel ? "panel-title" : undefined}
        className={view === "menu" ? "from-left" : ""}
        onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
        {panel && (
          <div className="sheet">
            <div className="sheet-head flex items-center justify-between gap-6">
              {piece && panel.fromList ? (
                <button className="utility label" onClick={() => setPanel({ view: panel.view })}>
                  <Icon name="back" size={18} /> {titles[panel.view]}
                </button>
              ) : <span className="sheet-brand">Maison Véra</span>}
              <button onClick={close} className="tool -mr-3" aria-label="Close panel"><Icon name="close" /></button>
            </div>
            <h2 id="panel-title" ref={title} tabIndex={-1} className="sheet-title">
              {piece?.name || titles[panel.view]}
            </h2>
            {piece ? (
              <div>
                <p className="mt-2 mb-6 label">{piece.colour}</p>
                <div className="piece-photo"><PiecePhoto piece={piece} /></div>
                <p className="my-6 leading-relaxed">{piece.detail}</p>
                <button className="save-button btn flex items-center justify-center gap-3"
                  aria-pressed={saved.includes(piece.id)} onClick={() => toggle(piece.id)}>
                  <Icon name="heart" size={20} filled={saved.includes(piece.id)} />
                  {saved.includes(piece.id) ? "Remove from saved" : "Save piece"}
                </button>
                <a className="action btn label mt-5" href={contact + "?subject=" + encodeURIComponent(piece.name + " — " + piece.colour)}>
                  Enquire about this piece <LongArrow />
                </a>
              </div>
            ) : panel.view === "menu" ? (
              <nav className="menu-list" aria-label="Main">
                {navigation.map(([name, href]) => (
                  <a key={href} href={href} onClick={close} className="group flex items-center justify-between">
                    {name}<LongArrow />
                  </a>
                ))}
              </nav>
            ) : panel.view === "campaign" ? (
              <article className="story mt-8">
                <p>The first thing to move was the scarf. The wind lifted one end, then drew the whole length out behind her.</p>
                <p>For the winter campaign, we took a long black coat to the water’s edge. In black and white, the break of a lapel and the turn of a hem stand out against the pale sea.</p>
                <p>Back in the studio, we kept coming back to the same frame. Her hands are deep in her pockets. The coat is almost still.</p>
                <a href="#collection" className="action btn label" onClick={close}>See the collection <LongArrow /></a>
              </article>
            ) : (
              <>
                {panel.view === "search" && (
                  <div className="my-7">
                    <label className="block text-sm" htmlFor="piece-query">Search by piece or colour</label>
                    <input type="search" autoComplete="off" ref={input} value={query} id="piece-query"
                      onChange={event => setQuery(event.target.value)} className="w-full border-b py-3 text-xl" />
                  </div>
                )}
                <p role="status" className="my-5">
                  {results.length === 0 ? (view === "saved" ? "Save a piece using the heart in its details." : "No pieces found. Try a colour or another piece.")
                    : `${results.length} ${results.length === 1 ? "piece" : "pieces"}`}
                </p>
                {results.map(item => (
                  <button className="result m-zoom" key={item.id} onClick={() => {
                    previous.current = "return-" + item.id;
                    setPanel({ view: panel.view, piece: item, fromList: true });
                  }} id={"return-" + item.id}>
                    <span className="h-28 w-20 shrink-0 overflow-hidden"><PiecePhoto piece={item} /></span>
                    <span className="grow">{item.name}<span className="mt-2 block text-sm">{item.colour}</span></span>
                    <Icon name="arrow" size={20} />
                  </button>
                ))}
                {!results.length && (
                  <button className="action btn label" onClick={() => { setQuery(""); setPanel({ view: "all" }); }}>
                    See all pieces <LongArrow />
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </dialog>
    </BoutiqueContext.Provider>
  );
}

export function Header() {
  const { open, panel, saved } = useBoutique();
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a href="#top" className="skip-link">Skip to content</a>
        <button className="utility label" onClick={() => open({ view: "menu" })}
          aria-expanded={panel?.view === "menu"} aria-label="Menu" aria-controls="boutique" aria-haspopup="dialog">
          <Icon name="menu" size={26} /><span className="hidden sm:inline">Menu</span>
        </button>
        <a href="#top" className="wordmark" aria-label="Maison Véra home">Maison Véra</a>
        <div className="flex items-center sm:gap-2">
          <button className="tool" aria-label="Search collection" aria-haspopup="dialog" onClick={() => open({ view: "search" })}><Icon name="search" /></button>
          <button className="tool" aria-label={`Saved pieces (${saved.length})`} aria-haspopup="dialog" onClick={() => open({ view: "saved" })}>
            <Icon name="heart" filled={saved.length > 0} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function OpenPanel({ view = "all", piece, children, className = "", label }: {
  view?: View; piece?: Piece; children: ReactNode; className?: string; label?: string;
}) {
  const { open } = useBoutique();
  return (
    <button className={className} aria-label={label} aria-haspopup="dialog"
      onClick={() => open({ view, piece })}>{children}</button>
  );
}