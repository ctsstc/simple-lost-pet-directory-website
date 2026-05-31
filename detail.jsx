/* Porchlight — listing detail view. */

function MiniMap({ listing, sightings }) {
  const pts = sightings && sightings.length ? sightings : [{ x: listing.x, y: listing.y }];
  return (
    <div className="minimap">
      <MapCanvas />
      {pts.map((s, i) => {
        const last = i === pts.length - 1;
        return (
          <span key={i} className={"sight-pin" + (last ? " is-last" : "")} style={{ left: s.x + "%", top: s.y + "%" }}>
            <span className="sight-num">{i + 1}</span>
          </span>
        );
      })}
    </div>
  );
}

function OwnerPanel({ listing, t, onCheckIn, onReunite }) {
  const fresh = freshnessOf(listing, t);
  const m = FRESHNESS_META[fresh];
  const nudge = fresh === "fading" || fresh === "dormant";
  return (
    <div className={"owner-panel" + (nudge ? " owner-nudge" : "")}>
      <div className="owner-head">
        <span className="owner-tag"><Icon name="bell" size={14} />Your post</span>
        <FreshnessPill state={fresh} />
      </div>
      {nudge ? (
        <p className="owner-q">Still looking for <strong>{listing.name || "this pet"}</strong>? A quick tap keeps the post on the live board. If they're home, let the neighborhood celebrate.</p>
      ) : (
        <p className="owner-q">{checkInLabel(listing.lastCheckInDaysAgo)}. Thanks for keeping {listing.name || "the post"} up to date.</p>
      )}
      <div className="owner-actions">
        <button className="btn btn-primary" onClick={() => onCheckIn(listing.id)}>
          <Icon name="check" size={16} />Still looking
        </button>
        <button className="btn btn-good-ghost" onClick={() => onReunite(listing.id)}>
          <Icon name="home" size={16} />Mark reunited
        </button>
      </div>
    </div>
  );
}

function MatchCard({ match, listing, onOpen }) {
  return (
    <div className="match-card" onClick={() => onOpen(match.id)} role="button">
      <div className="match-glow"><Icon name="sparkle" size={15} stroke={2.2} /> Possible match nearby</div>
      <div className="match-body">
        <div className="match-thumb"><PetPhoto listing={match} radius={10} label={false} /></div>
        <div className="match-info">
          <strong>{match.type === "found" ? "Found " + match.species : match.name}</strong>
          <p>{window.PL.MATCH_HINTS[listing.id].reason}</p>
          <span className="match-cta">Compare listings <Icon name="chevron" size={14} /></span>
        </div>
      </div>
    </div>
  );
}

function PetDetail({ listing, t, onBack, onOpen, onCheckIn, onReunite, onAddSighting, onToast }) {
  const [sighting, setSighting] = useState({ open: false, note: "", loc: null });
  const fresh = freshnessOf(listing, t);
  const title = listing.type === "found" ? "Found " + listing.species : listing.name;
  const ordered = [...listing.sightings].sort((a, b) => b.daysAgo - a.daysAgo);
  const match = listing.type === "lost" && window.PL.MATCH_HINTS[listing.id]
    ? window.allListings.find((l) => l.id === window.PL.MATCH_HINTS[listing.id].matchId && l.status === "active")
    : null;

  const pickSightLoc = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.max(2, Math.min(98, Math.round(((e.clientX - r.left) / r.width) * 1000) / 10));
    const y = Math.max(2, Math.min(98, Math.round(((e.clientY - r.top) / r.height) * 1000) / 10));
    setSighting((s) => ({ ...s, loc: { x, y } }));
  };
  const submitSighting = () => {
    const loc = sighting.loc || { x: listing.x, y: listing.y };
    onAddSighting(listing.id, { daysAgo: 0, where: "Neighbor sighting", note: sighting.note.trim() || "Spotted by a neighbor", x: loc.x, y: loc.y });
    setSighting({ open: false, note: "", loc: null });
    onToast("Sighting added — thank you!");
  };

  return (
    <div className="detail">
      <header className="detail-top">
        <button className="iconbtn" onClick={onBack}><Icon name="back" size={20} /></button>
        <span className="detail-top-title">{title}</span>
        <button className="iconbtn" onClick={() => onToast("Share link copied")}><Icon name="share" size={18} /></button>
      </header>

      <div className="detail-scroll">
        <div className="detail-hero">
          <PetPhoto listing={listing} radius={0} label={false} />
          <div className="detail-hero-badges">
            <TypeBadge type={listing.type} status={listing.status} />
            {listing.status !== "reunited" && <FreshnessPill state={fresh} />}
          </div>
          {listing.reward > 0 && listing.status !== "reunited" && <div className="detail-reward">${listing.reward} reward</div>}
        </div>

        <div className="detail-pad">
          <div className="detail-headline">
            <h1>{title}</h1>
            <p className="detail-sub">{listing.breed} · {listing.sex} · {listing.species}</p>
          </div>

          {listing.status === "reunited" && (
            <div className="reunited-banner">
              <Icon name="home" size={20} />
              <div>
                <strong>Home safe — {daysLabel(listing.reunitedDaysAgo)}</strong>
                <p>{listing.reunitedNote}</p>
              </div>
            </div>
          )}

          {listing.mine && listing.status !== "reunited" && (
            <OwnerPanel listing={listing} t={t} onCheckIn={onCheckIn} onReunite={onReunite} />
          )}

          {match && <MatchCard match={match} listing={listing} onOpen={onOpen} />}

          <div className="detail-traits">
            {listing.traits.map((tr) => <Chip key={tr}>{tr}</Chip>)}
          </div>

          <p className="detail-desc">{listing.desc}</p>

          <div className="detail-section">
            <div className="section-head">
              <h2>{listing.type === "found" ? "Where found" : "Last seen & sightings"}</h2>
              {listing.status !== "reunited" && (
                <button className="textbtn" onClick={() => setSighting((s) => ({ ...s, open: !s.open }))}>
                  <Icon name="pin" size={14} />{sighting.open ? "Cancel" : "I spotted this pet"}
                </button>
              )}
            </div>
            <MiniMap listing={listing} sightings={ordered.slice().reverse()} />

            {sighting.open && (
              <div className="sight-compose">
                <p className="sight-compose-lead">Tap the map above to mark where, then add a note.</p>
                {sighting.loc && <p className="sight-compose-ok"><Icon name="check" size={13} />Location marked</p>}
                <textarea className="finput ftext" rows={2} value={sighting.note}
                  onChange={(e) => setSighting((s) => ({ ...s, note: e.target.value }))}
                  placeholder="What did you see? e.g. ran toward the creek around 7am" />
                <button className="btn btn-primary btn-sm" onClick={submitSighting}>Add sighting</button>
              </div>
            )}

            <ol className="timeline">
              {ordered.map((s, i) => (
                <li key={i} className={"tl-item" + (i === 0 ? " tl-latest" : "")}>
                  <span className="tl-marker">{ordered.length - i}</span>
                  <div className="tl-body">
                    <div className="tl-row"><strong>{s.where}</strong><span className="tl-when">{daysLabel(s.daysAgo)}</span></div>
                    <p>{s.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <footer className="detail-foot">
        <div className="contact-who">
          <span className="contact-label">{listing.type === "found" ? "Found by" : "Posted by"}</span>
          <strong>{listing.person}</strong>
        </div>
        <div className="contact-actions">
          <button className="btn btn-ghost" onClick={() => onToast("Opening message…")}>
            <Icon name={/@/.test(listing.contact) ? "mail" : "phone"} size={16} />Contact
          </button>
        </div>
      </footer>
    </div>
  );
}

Object.assign(window, { PetDetail, MiniMap });
