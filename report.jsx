/* Porchlight — "Post a pet" wizard. */

const SPECIES_OPTS = ["Cat", "Dog", "Bird", "Other"];
const TRAIT_BANK = {
  Cat: ["Black", "Orange", "Grey", "White", "Tabby", "Collar", "No collar", "Skittish", "Friendly", "Microchipped"],
  Dog: ["Small", "Medium", "Large", "Collar", "Harness", "Friendly", "Anxious", "Senior", "Microchipped"],
  Bird: ["Green", "Blue", "Yellow", "Grey", "Tame", "Talks", "Banded"],
  Other: ["Small", "Friendly", "Skittish", "Collar"]
};

function StepDots({ step, total }) {
  return (
    <div className="step-dots">
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={"step-dot" + (i === step ? " is-on" : "") + (i < step ? " is-done" : "")} />
      ))}
    </div>
  );
}

function ReportWizard({ onCancel, onSubmit }) {
  const [step, setStep] = useState(0);
  const [type, setType] = useState(null);
  const [species, setSpecies] = useState(null);
  const [form, setForm] = useState({
    name: "", breed: "", sex: "Unknown", desc: "", area: "", reward: "",
    person: "", contact: "", traits: []
  });
  const [loc, setLoc] = useState(null); // {x,y}
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleTrait = (tr) =>
    setForm((f) => ({ ...f, traits: f.traits.includes(tr) ? f.traits.filter((x) => x !== tr) : [...f.traits, tr].slice(0, 6) }));

  const total = 5;
  const canNext = () => {
    if (step === 0) return !!type;
    if (step === 1) return !!species && (type === "found" || form.name.trim()) && form.breed.trim();
    if (step === 2) return !!loc && form.area.trim();
    if (step === 3) return form.person.trim() && form.contact.trim();
    return true;
  };

  const pickLoc = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - r.left) / r.width) * 1000) / 10;
    const y = Math.round(((e.clientY - r.top) / r.height) * 1000) / 10;
    setLoc({ x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) });
  };

  const submit = () => {
    const id = "new-" + Date.now();
    const listing = {
      id, type, status: "active",
      name: type === "found" ? null : form.name.trim(),
      species, breed: form.breed.trim() || species,
      sex: form.sex,
      traits: form.traits.length ? form.traits : [species],
      desc: form.desc.trim() || "No additional details provided.",
      area: form.area.trim(),
      x: loc.x, y: loc.y,
      reportedDaysAgo: 0, lastCheckInDaysAgo: 0,
      reward: Number(form.reward) || 0,
      person: form.person.trim(), contact: form.contact.trim(),
      sightings: [{ daysAgo: 0, where: form.area.trim(), note: type === "found" ? "Reported found here" : "Last seen here", x: loc.x, y: loc.y }],
      isNew: true
    };
    onSubmit(listing);
  };

  const traits = species ? TRAIT_BANK[species] : [];

  return (
    <div className="wizard">
      <header className="wizard-top">
        <button className="iconbtn" onClick={step === 0 ? onCancel : () => setStep((s) => s - 1)}>
          <Icon name={step === 0 ? "x" : "back"} size={20} />
        </button>
        <div className="wizard-title">
          <span className="eyebrow">Post a pet</span>
          <strong>{["What happened?", "About the pet", "Where & when", "How to reach you", "Review & post"][step]}</strong>
        </div>
        <StepDots step={step} total={total} />
      </header>

      <div className="wizard-body">
        {step === 0 && (
          <div className="wstep">
            <p className="wlead">Are you reporting a pet you've <em>lost</em>, or one you've <em>found</em>?</p>
            <div className="bigchoice">
              <button className={"choice choice-lost" + (type === "lost" ? " is-on" : "")} onClick={() => setType("lost")}>
                <span className="choice-icon"><Icon name="search" size={26} /></span>
                <strong>I lost a pet</strong>
                <span>My animal is missing and I'm looking for them.</span>
              </button>
              <button className={"choice choice-found" + (type === "found" ? " is-on" : "")} onClick={() => setType("found")}>
                <span className="choice-icon"><Icon name="heart" size={26} /></span>
                <strong>I found a pet</strong>
                <span>I've found or am sheltering someone's animal.</span>
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="wstep">
            <label className="flabel">Species</label>
            <div className="seg">
              {SPECIES_OPTS.map((s) => (
                <button key={s} className={"seg-opt" + (species === s ? " is-on" : "")} onClick={() => setSpecies(s)}>{s}</button>
              ))}
            </div>

            <div className="frow">
              {type !== "found" && (
                <div className="ffield">
                  <label className="flabel">Pet's name</label>
                  <input className="finput" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Mochi" />
                </div>
              )}
              <div className="ffield">
                <label className="flabel">Breed / look</label>
                <input className="finput" value={form.breed} onChange={(e) => set("breed", e.target.value)} placeholder="e.g. Orange tabby" />
              </div>
              <div className="ffield ffield-sex">
                <label className="flabel">Sex</label>
                <div className="seg seg-sm">
                  {["Female", "Male", "Unknown"].map((s) => (
                    <button key={s} className={"seg-opt" + (form.sex === s ? " is-on" : "")} onClick={() => set("sex", s)}>{s}</button>
                  ))}
                </div>
              </div>
            </div>

            {!!traits.length && (
              <div className="ffield">
                <label className="flabel">Standout traits <span className="flabel-hint">pick up to 6</span></label>
                <div className="traitwrap">
                  {traits.map((tr) => (
                    <button key={tr} className={"traitchip" + (form.traits.includes(tr) ? " is-on" : "")} onClick={() => toggleTrait(tr)}>{tr}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="ffield">
              <label className="flabel">Description</label>
              <textarea className="finput ftext" value={form.desc} onChange={(e) => set("desc", e.target.value)}
                placeholder="Temperament, distinctive markings, what to do if spotted…" rows={3} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="wstep">
            <p className="wlead">Tap the map where {type === "found" ? "you found them" : "they were last seen"}.</p>
            <div className="picker-frame" onClick={pickLoc}>
              <MapCanvas />
              {loc && (
                <span className={"map-pin pin-" + type + " is-selected is-static"} style={{ left: loc.x + "%", top: loc.y + "%" }}>
                  <span className="map-pin-head"><Icon name="paw" size={13} stroke={2} /></span>
                  <span className="map-pin-stem" />
                </span>
              )}
              {!loc && <span className="picker-hint">Tap to drop a pin</span>}
            </div>
            <div className="ffield">
              <label className="flabel">Nearest cross-street or landmark</label>
              <input className="finput" value={form.area} onChange={(e) => set("area", e.target.value)} placeholder="e.g. Maple & 4th" />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="wstep">
            <div className="ffield">
              <label className="flabel">Your name</label>
              <input className="finput" value={form.person} onChange={(e) => set("person", e.target.value)} placeholder="e.g. Dana R." />
            </div>
            <div className="ffield">
              <label className="flabel">Phone or email</label>
              <input className="finput" value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="How neighbors can reach you" />
            </div>
            {type === "lost" && (
              <div className="ffield">
                <label className="flabel">Reward <span className="flabel-hint">optional</span></label>
                <div className="rewardrow">
                  <span className="reward-dollar">$</span>
                  <input className="finput" type="number" min="0" value={form.reward} onChange={(e) => set("reward", e.target.value)} placeholder="0" />
                </div>
              </div>
            )}
            <div className="ffield">
              <label className="flabel">Photo</label>
              <div className="uploadbox">
                <Icon name="camera" size={22} />
                <span>Drag a photo here, or tap to upload</span>
                <em>We'll use a placeholder in this preview</em>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="wstep">
            <div className="review-card">
              <div className="review-media"><PetPhoto listing={{ id: "rev", species: species || "Other", name: form.name, type }} radius={12} /></div>
              <div className="review-info">
                <TypeBadge type={type} />
                <h3>{type === "found" ? "Found " + (species || "pet") : (form.name || "Unnamed")}</h3>
                <p>{form.breed} · {form.sex}</p>
                <p className="review-loc"><Icon name="pin" size={13} />{form.area || "—"}</p>
                {form.reward > 0 && <p className="review-loc">${form.reward} reward</p>}
              </div>
            </div>
            <div className="checkin-promise">
              <Icon name="bell" size={18} />
              <div>
                <strong>We'll check in with you every few days.</strong>
                <span>A quick tap keeps your post on the live board. {type === "lost" ? "When they're home, mark them reunited so neighbors can celebrate." : "When they're claimed, close the post."}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="wizard-foot">
        {step < total - 1 ? (
          <button className="btn btn-primary btn-block" disabled={!canNext()} onClick={() => setStep((s) => s + 1)}>
            Continue
          </button>
        ) : (
          <button className="btn btn-primary btn-block" onClick={submit}>Post to the board</button>
        )}
      </footer>
    </div>
  );
}

Object.assign(window, { ReportWizard });
