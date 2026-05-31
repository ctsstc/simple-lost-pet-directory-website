/* Porchlight — shared UI components & helpers. Exposes to window. */
const { useState, useRef, useEffect } = React;

/* ----------------------------------------------------------------- *
 * Freshness model — the heart of the board.
 * A listing is kept "live" by the owner checking in ("Still looking").
 * Without check-ins it ages: fresh → fading → dormant. Dormant posts
 * leave the live board for the "Needs an update" shelf, never deleted.
 * ----------------------------------------------------------------- */
function freshnessOf(listing, t) {
  if (listing.status === "reunited") return "reunited";
  const fadeAfter = (t && t.fadeAfter) || 3;
  const dormantAfter = (t && t.dormantAfter) || 7;
  const d = listing.lastCheckInDaysAgo;
  if (d < fadeAfter) return "fresh";
  if (d < dormantAfter) return "fading";
  return "dormant";
}

const FRESHNESS_META = {
  fresh:    { label: "Active",        dot: "var(--ok)",    blurb: "Owner checked in recently" },
  fading:   { label: "Needs update",  dot: "var(--warn)",  blurb: "No check-in in a few days" },
  dormant:  { label: "Going quiet",   dot: "var(--mute)",  blurb: "No update in over a week" },
  reunited: { label: "Reunited",      dot: "var(--good)",  blurb: "Back home safe" }
};

function daysLabel(d) {
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  return d + " days ago";
}
function checkInLabel(d) {
  if (d <= 0) return "Checked in today";
  if (d === 1) return "Checked in yesterday";
  return "Checked in " + d + " days ago";
}

/* ----------------------------------------------------------------- *
 * Icons — minimal geometric line set.
 * ----------------------------------------------------------------- */
function Icon({ name, size = 18, stroke = 2, style }) {
  const common = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round",
    strokeLinejoin: "round", style
  };
  const P = {
    search: <><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.5" y2="16.5" /></>,
    pin: <><path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
    list: <><line x1="8" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="20" y2="12" /><line x1="8" y1="18" x2="20" y2="18" /><circle cx="3.5" cy="6" r="1" /><circle cx="3.5" cy="12" r="1" /><circle cx="3.5" cy="18" r="1" /></>,
    map: <><polygon points="9 4 3 7 3 20 9 17 15 20 21 17 21 4 15 7 9 4" /><line x1="9" y1="4" x2="9" y2="17" /><line x1="15" y1="7" x2="15" y2="20" /></>,
    check: <polyline points="4 12.5 9 17.5 20 6.5" />,
    heart: <path d="M12 20s-7-4.6-9.2-9C1.3 7.7 3 4.5 6.2 4.5c2 0 3.2 1.3 3.8 2.3.6-1 1.8-2.3 3.8-2.3 3.2 0 4.9 3.2 3.4 6.5C19 15.4 12 20 12 20z" />,
    bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></>,
    x: <><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></>,
    chevron: <polyline points="9 6 15 12 9 18" />,
    back: <polyline points="15 6 9 12 15 18" />,
    camera: <><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h0a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="3.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15.5 14" /></>,
    paw: <><circle cx="7" cy="9" r="2" /><circle cx="12" cy="6.5" r="2" /><circle cx="17" cy="9" r="2" /><path d="M12 12c-3 0-5 2-5 4.5C7 18.5 9 19 12 19s5-.5 5-2.5C17 14 15 12 12 12z" /></>,
    sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
    phone: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 18l-2 3a16 16 0 0 1-12-12z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><polyline points="3 7 12 13 21 7" /></>,
    home: <><path d="M4 11l8-7 8 7" /><path d="M6 10v9h12v-9" /></>,
    share: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><line x1="8.2" y1="11" x2="15.8" y2="7" /><line x1="8.2" y1="13" x2="15.8" y2="17" /></>,
    filter: <><line x1="4" y1="7" x2="20" y2="7" /><line x1="7" y1="12" x2="17" y2="12" /><line x1="10" y1="17" x2="14" y2="17" /></>
  };
  return <svg {...common}>{P[name] || null}</svg>;
}

/* Species glyph tint */
const SPECIES_TINT = {
  Cat:  "var(--sp-cat)",
  Dog:  "var(--sp-dog)",
  Bird: "var(--sp-bird)",
  default: "var(--sp-other)"
};

/* ----------------------------------------------------------------- *
 * PetPhoto — striped placeholder standing in for a real photo.
 * ----------------------------------------------------------------- */
function PetPhoto({ listing, radius = 14, label = true, className }) {
  const tint = SPECIES_TINT[listing.species] || SPECIES_TINT.default;
  const cap = listing.type === "found"
    ? "found " + listing.species.toLowerCase()
    : (listing.name || listing.species).toLowerCase();
  const id = "ph-" + listing.id;
  return (
    <div className={"petphoto " + (className || "")} style={{ borderRadius: radius }}>
      <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="14" height="14" fill={tint} opacity="0.10" />
            <line x1="0" y1="0" x2="0" y2="14" stroke={tint} strokeWidth="6" opacity="0.10" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={"var(--card)"} />
        <rect width="100%" height="100%" fill={"url(#" + id + ")"} />
      </svg>
      <div className="petphoto-glyph" style={{ color: tint }}>
        <Icon name="paw" size={34} stroke={1.6} />
      </div>
      {label && <div className="petphoto-cap">{cap}</div>}
    </div>
  );
}

/* ----------------------------------------------------------------- *
 * Badges
 * ----------------------------------------------------------------- */
function TypeBadge({ type, status }) {
  if (status === "reunited") {
    return <span className="badge badge-reunited"><Icon name="home" size={13} stroke={2.4} />Reunited</span>;
  }
  return type === "lost"
    ? <span className="badge badge-lost">Lost</span>
    : <span className="badge badge-found">Found</span>;
}

function FreshnessPill({ state, compact }) {
  const m = FRESHNESS_META[state];
  return (
    <span className={"fresh-pill fresh-" + state} title={m.blurb}>
      <span className="fresh-dot" style={{ background: m.dot }} />
      {!compact && m.label}
    </span>
  );
}

function Chip({ children }) {
  return <span className="chip">{children}</span>;
}

/* ----------------------------------------------------------------- *
 * PetCard — board tile
 * ----------------------------------------------------------------- */
function PetCard({ listing, t, onOpen, hasMatch }) {
  const fresh = freshnessOf(listing, t);
  const title = listing.type === "found"
    ? "Found " + listing.species
    : listing.name;
  return (
    <button className="petcard" onClick={() => onOpen(listing.id)}>
      <div className="petcard-media">
        <PetPhoto listing={listing} radius={0} label={false} />
        <div className="petcard-badges">
          <TypeBadge type={listing.type} status={listing.status} />
          {hasMatch && (
            <span className="badge badge-match"><Icon name="sparkle" size={12} stroke={2.2} />Possible match</span>
          )}
        </div>
        {listing.reward > 0 && listing.status !== "reunited" && (
          <div className="petcard-reward">${listing.reward} reward</div>
        )}
      </div>
      <div className="petcard-body">
        <div className="petcard-head">
          <h3>{title}</h3>
          {listing.status !== "reunited" && <FreshnessPill state={fresh} compact />}
        </div>
        <p className="petcard-breed">{listing.breed} · {listing.sex}</p>
        <div className="petcard-meta">
          <span className="petcard-loc"><Icon name="pin" size={13} stroke={2} />{listing.area}</span>
          <span className="petcard-when">{listing.status === "reunited"
            ? "Home " + daysLabel(listing.reunitedDaysAgo)
            : (listing.type === "lost" ? "Lost " : "Found ") + daysLabel(listing.reportedDaysAgo)}</span>
        </div>
      </div>
    </button>
  );
}

Object.assign(window, {
  freshnessOf, FRESHNESS_META, daysLabel, checkInLabel,
  Icon, PetPhoto, TypeBadge, FreshnessPill, Chip, PetCard, SPECIES_TINT
});
