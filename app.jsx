/* Porchlight — main app: board, routing, state. */

const MINE = ["mochi", "luna", "shadow"];

function matchesQuery(l, q) {
  if (!q) return true;
  const hay = [l.name, l.breed, l.area, l.species, ...(l.traits || [])].join(" ").toLowerCase();
  return hay.includes(q.toLowerCase());
}

function Toast({ msg }) {
  if (!msg) return null;
  return <div className="toast"><Icon name="check" size={16} />{msg}</div>;
}

function CheckinBanner({ posts, t, onCheckIn, onOpen }) {
  if (!posts.length) return null;
  return (
    <div className="checkin-banner">
      <div className="cb-head">
        <span className="cb-bell"><Icon name="bell" size={16} /></span>
        <div>
          <strong>{posts.length === 1 ? "1 of your posts needs an update" : posts.length + " of your posts need an update"}</strong>
          <span>A quick check-in keeps them on the live board.</span>
        </div>
      </div>
      <div className="cb-rows">
        {posts.map((l) => (
          <div className="cb-row" key={l.id}>
            <button className="cb-name" onClick={() => onOpen(l.id)}>
              <FreshnessPill state={freshnessOf(l, t)} compact />
              {l.name || "Found " + l.species}
            </button>
            <button className="btn btn-sm btn-primary" onClick={() => onCheckIn(l.id)}>Still looking</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Board({ listings, t, onOpen, onCheckIn, onReport }) {
  const [tab, setTab] = useState("lost");
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState("All");
  const [mode, setMode] = useState("list");

  const speciesOpts = ["All", "Cat", "Dog", "Bird", "Other"];
  const matchedIds = Object.values(window.PL.MATCH_HINTS).map((m) => m.matchId);

  const visible = listings.filter((l) =>
    matchesQuery(l, query) && (species === "All" || (species === "Other" ? !["Cat", "Dog", "Bird"].includes(l.species) : l.species === species))
  );

  let pool;
  if (tab === "reunited") pool = visible.filter((l) => l.status === "reunited");
  else pool = visible.filter((l) => l.status === "active" && l.type === tab);

  const live = pool.filter((l) => freshnessOf(l, t) !== "dormant" || tab === "reunited");
  const dormant = tab === "reunited" ? [] : pool.filter((l) => freshnessOf(l, t) === "dormant");

  const myStale = listings.filter((l) => l.mine && l.status === "active" && freshnessOf(l, t) !== "fresh");

  const counts = {
    lost: listings.filter((l) => l.status === "active" && l.type === "lost").length,
    found: listings.filter((l) => l.status === "active" && l.type === "found").length,
    reunited: listings.filter((l) => l.status === "reunited").length
  };

  const mapList = tab === "reunited"
    ? visible.filter((l) => l.status === "reunited")
    : visible.filter((l) => l.status === "active" && l.type === tab);

  return (
    <div className="board">
      <header className="appbar">
        <div className="brand">
          <span className="brand-mark"><span className="brand-glow" /></span>
          <div className="brand-text">
            <strong>Porchlight</strong>
            <span><Icon name="pin" size={11} stroke={2.2} />{window.PL.NEIGHBORHOOD}</span>
          </div>
        </div>
        <button className="btn btn-primary btn-post" onClick={onReport}><Icon name="plus" size={17} stroke={2.4} />Post a pet</button>
      </header>

      <div className="board-scroll">
        <div className="hero">
          <p className="hero-eyebrow">Neighborhood lost &amp; found</p>
          <h1 className="hero-title">Let's get every pet in {window.PL.NEIGHBORHOOD} home.</h1>
          <div className="hero-stats">
            <span><b>{counts.lost}</b> looking</span>
            <span className="dot-sep" />
            <span><b>{counts.found}</b> found waiting</span>
            <span className="dot-sep" />
            <span><b>{counts.reunited}</b> reunited</span>
          </div>
        </div>

        <CheckinBanner posts={myStale} t={t} onCheckIn={onCheckIn} onOpen={onOpen} />

        <div className="tabs">
          {[["lost", "Lost"], ["found", "Found"], ["reunited", "Reunited"]].map(([k, label]) => (
            <button key={k} className={"tab" + (tab === k ? " is-on" : "")} onClick={() => setTab(k)}>
              {label}<span className="tab-count">{counts[k]}</span>
            </button>
          ))}
        </div>

        <div className="controls">
          <div className="searchbox">
            <Icon name="search" size={17} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, breed, street…" />
            {query && <button className="search-clear" onClick={() => setQuery("")}><Icon name="x" size={14} /></button>}
          </div>
          <div className="viewtoggle">
            <button className={mode === "list" ? "is-on" : ""} onClick={() => setMode("list")}><Icon name="list" size={16} />List</button>
            <button className={mode === "map" ? "is-on" : ""} onClick={() => setMode("map")}><Icon name="map" size={16} />Map</button>
          </div>
        </div>

        <div className="speciesfilter">
          {speciesOpts.map((s) => (
            <button key={s} className={"sfchip" + (species === s ? " is-on" : "")} onClick={() => setSpecies(s)}>{s}</button>
          ))}
        </div>

        {mode === "map" ? (
          <MapView listings={mapList} t={t} onOpen={onOpen} filterType={tab} />
        ) : (
          <React.Fragment>
            {live.length === 0 && dormant.length === 0 && (
              <div className="empty">
                <Icon name="paw" size={28} />
                <p>No {tab === "reunited" ? "reunions" : tab + " pets"} match your search.</p>
              </div>
            )}
            <div className={"grid grid-" + t.density}>
              {live.map((l) => (
                <PetCard key={l.id} listing={l} t={t} onOpen={onOpen} hasMatch={matchedIds.includes(l.id)} />
              ))}
            </div>

            {dormant.length > 0 && (
              <div className="dormant-shelf">
                <div className="shelf-head">
                  <h2>Needs an update</h2>
                  <p>No check-in in a while. These stay here — not deleted — until the owner confirms they're still looking or back home.</p>
                </div>
                <div className={"grid grid-" + t.density + " grid-dim"}>
                  {dormant.map((l) => (
                    <PetCard key={l.id} listing={l} t={t} onOpen={onOpen} hasMatch={matchedIds.includes(l.id)} />
                  ))}
                </div>
              </div>
            )}
          </React.Fragment>
        )}

        <footer className="board-foot">
          <span className="brand-mark sm"><span className="brand-glow" /></span>
          <p>Porchlight keeps a light on for {window.PL.NEIGHBORHOOD}'s pets. Posts fade from the board without a check-in, so the listings you see are the ones still being looked for.</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [listings, setListings] = useState(() =>
    window.PL.LISTINGS.map((l) => ({ ...l, mine: MINE.includes(l.id) }))
  );
  const [view, setView] = useState({ name: "board", id: null });
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => { window.allListings = listings; }, [listings]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const open = (id) => { setView({ name: "detail", id }); document.querySelector(".phone-screen")?.scrollTo(0, 0); };
  const back = () => setView({ name: "board", id: null });

  const checkIn = (id) => {
    setListings((ls) => ls.map((l) => l.id === id ? { ...l, lastCheckInDaysAgo: 0 } : l));
    showToast("Checked in — back on the live board");
  };
  const reunite = (id) => {
    setListings((ls) => ls.map((l) => l.id === id ? {
      ...l, status: "reunited", reunitedDaysAgo: 0,
      reunitedNote: l.reunitedNote || "Home safe — thank you, " + window.PL.NEIGHBORHOOD + "! 💛"
    } : l));
    showToast("Marked reunited 💛");
  };
  const addSighting = (id, s) => {
    setListings((ls) => ls.map((l) => l.id === id ? { ...l, sightings: [...l.sightings, s] } : l));
  };
  const addListing = (l) => {
    setListings((ls) => [{ ...l, mine: true }, ...ls]);
    setView({ name: "detail", id: l.id });
    showToast("Posted to the board 🐾");
  };

  const current = listings.find((l) => l.id === view.id);

  applyTweakVars(t);

  return (
    <div className="phone">
      <div className="phone-screen">
        {view.name === "board" && (
          <Board listings={listings} t={t} onOpen={open} onCheckIn={checkIn} onReport={() => setView({ name: "report" })} />
        )}
        {view.name === "detail" && current && (
          <PetDetail listing={current} t={t} onBack={back} onOpen={open}
            onCheckIn={checkIn} onReunite={reunite} onAddSighting={addSighting} onToast={showToast} />
        )}
        {view.name === "report" && (
          <ReportWizard onCancel={back} onSubmit={addListing} />
        )}
        <Toast msg={toast} />
      </div>

      <TweaksPanel>
        <TweakSection label="Look & feel" />
        <TweakColor label="Accent" value={t.accent}
          options={["#E0734A", "#2F8F83", "#C2557A", "#5B6CC4", "#6B8E3D"]}
          onChange={(v) => setTweak("accent", v)} />
        <TweakRadio label="Type" value={t.fontPair}
          options={["Warm", "Neutral", "Editorial"]}
          onChange={(v) => setTweak("fontPair", v)} />
        <TweakRadio label="Card density" value={t.density}
          options={["cozy", "regular", "compact"]}
          onChange={(v) => setTweak("density", v)} />
        <TweakSection label="Freshness rules" />
        <TweakSlider label="Mark 'needs update' after" value={t.fadeAfter} min={1} max={7} step={1} unit=" days"
          onChange={(v) => setTweak("fadeAfter", Math.min(v, t.dormantAfter - 1))} />
        <TweakSlider label="Move to 'needs update' shelf after" value={t.dormantAfter} min={3} max={21} step={1} unit=" days"
          onChange={(v) => setTweak("dormantAfter", Math.max(v, t.fadeAfter + 1))} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
