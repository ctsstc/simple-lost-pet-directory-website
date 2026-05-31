/* Porchlight — stylized neighborhood map + pins. */

/* Abstract Cedar Hollow map. Pure geometry — roads, a park, a creek.
   Coordinates in the listing data are percentages over this 100×72 field. */
function MapCanvas() {
  return (
    <svg className="map-svg" viewBox="0 0 100 72" preserveAspectRatio="none" aria-hidden="true">
      {/* land */}
      <rect x="0" y="0" width="100" height="72" fill="var(--map-land)" />

      {/* blocks — faint parcels */}
      <g fill="var(--map-block)" opacity="0.55">
        <rect x="4" y="6" width="20" height="18" rx="1.5" />
        <rect x="30" y="6" width="22" height="18" rx="1.5" />
        <rect x="58" y="6" width="16" height="14" rx="1.5" />
        <rect x="80" y="6" width="16" height="18" rx="1.5" />
        <rect x="4" y="30" width="20" height="16" rx="1.5" />
        <rect x="4" y="52" width="20" height="16" rx="1.5" />
        <rect x="76" y="30" width="20" height="16" rx="1.5" />
        <rect x="76" y="52" width="20" height="16" rx="1.5" />
        <rect x="30" y="30" width="14" height="10" rx="1.5" />
      </g>

      {/* park */}
      <rect x="40" y="44" width="26" height="24" rx="3" fill="var(--map-park)" />
      <circle cx="46" cy="50" r="2.2" fill="var(--map-tree)" />
      <circle cx="53" cy="48" r="2.6" fill="var(--map-tree)" />
      <circle cx="60" cy="52" r="2.2" fill="var(--map-tree)" />
      <circle cx="50" cy="60" r="2.4" fill="var(--map-tree)" />
      <circle cx="58" cy="62" r="2" fill="var(--map-tree)" />

      {/* creek */}
      <path d="M62 72 C 66 60, 78 58, 84 48 S 96 40, 100 36" fill="none"
            stroke="var(--map-creek)" strokeWidth="3.4" strokeLinecap="round" />

      {/* roads */}
      <g stroke="var(--map-road)" strokeWidth="3.2" strokeLinecap="round">
        <line x1="0" y1="26" x2="100" y2="26" />
        <line x1="0" y1="48" x2="38" y2="48" />
        <line x1="68" y1="48" x2="100" y2="48" />
        <line x1="27" y1="0" x2="27" y2="72" />
        <line x1="55" y1="0" x2="55" y2="44" />
        <line x1="55" y1="68" x2="55" y2="72" />
        <line x1="75" y1="0" x2="75" y2="72" />
      </g>
      <g stroke="var(--map-roadline)" strokeWidth="0.4" strokeDasharray="1.4 1.8" strokeLinecap="round">
        <line x1="0" y1="26" x2="100" y2="26" />
        <line x1="27" y1="0" x2="27" y2="72" />
        <line x1="75" y1="0" x2="75" y2="72" />
      </g>
    </svg>
  );
}

const STREET_LABELS = [
  { name: "Maple St", x: 14, y: 23 },
  { name: "Birch Ln", x: 64, y: 23 },
  { name: "Oak St", x: 14, y: 67 },
  { name: "Elm St", x: 86, y: 33 },
  { name: "Cedar Hollow Park", x: 53, y: 56, park: true },
  { name: "creek", x: 90, y: 50, creek: true }
];

function MapPin({ listing, t, selected, onOpen }) {
  const fresh = freshnessOf(listing, t);
  const cls = listing.status === "reunited" ? "pin-reunited" : "pin-" + listing.type;
  const dim = fresh === "dormant";
  return (
    <button
      className={"map-pin " + cls + (selected ? " is-selected" : "") + (dim ? " is-dim" : "")}
      style={{ left: listing.x + "%", top: listing.y + "%" }}
      onClick={(e) => { e.stopPropagation(); onOpen(listing.id); }}
    >
      <span className="map-pin-head">
        <Icon name={listing.species === "Bird" ? "sparkle" : "paw"} size={13} stroke={2} />
      </span>
      <span className="map-pin-stem" />
      <span className="map-pin-label">
        {listing.status === "reunited" ? "✓ " : ""}
        {listing.type === "found" ? "Found " + listing.species : listing.name}
      </span>
    </button>
  );
}

function MapView({ listings, t, onOpen, filterType }) {
  return (
    <div className="mapview">
      <div className="map-frame">
        <MapCanvas />
        {STREET_LABELS.map((s, i) => (
          <span key={i}
            className={"map-label" + (s.park ? " map-label-park" : "") + (s.creek ? " map-label-creek" : "")}
            style={{ left: s.x + "%", top: s.y + "%" }}>
            {s.name}
          </span>
        ))}
        {listings.map((l) => (
          <MapPin key={l.id} listing={l} t={t} onOpen={onOpen} />
        ))}
      </div>
      <div className="map-legend">
        <span className="leg"><span className="leg-dot pin-lost" /> Lost</span>
        <span className="leg"><span className="leg-dot pin-found" /> Found</span>
        <span className="leg"><span className="leg-dot pin-reunited" /> Reunited</span>
        <span className="leg leg-note">{filterType === "found" ? "Showing where pets were found" : "Tap a pin to open a listing"}</span>
      </div>
    </div>
  );
}

Object.assign(window, { MapView, MapCanvas });
