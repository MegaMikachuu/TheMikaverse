// ============================================================
// THE CODEX — citizen census of the Mikaverse.
// Mikachu's rulings (Dec 21, 2026): "the codex can have
// all the mika variants" · variants "can be ????? until
// they are met" · launch roster 29 (her lucky number).
//
// Unmet variants show as ????? + silhouette + a cryptic
// hint. Meeting one (pop-up encounter completes, in her
// place or by portal call when her condition is open)
// unseals her full citizen file with a reveal. The roster
// is data-driven — it grows past 29 as Mikachu names more.
// Deep link: /codex?summon=<citizenId> portal-calls her.
// ============================================================

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import MikaSprite from "./MikaSprite.jsx";
import MikaPopUp from "./MikaPopUp.jsx";
import { useMetVariants } from "./useMetVariants.js";
import { portalCallOpen } from "./meetConditions.js";
import {
  CODEX_VARIANTS,
  PEOPLE_OF_THE_VERSE,
  VARIANT_SLOTS,
  MEETABLE_VARIANTS,
  citizenById,
} from "../data/codexCitizens.js";
import { useSave } from "../save/SaveContext.jsx";
import { uiClick } from "../audio/sound.js";
import "./CodexCitizens.css";

function statusFor(citizen, met) {
  if (citizen.namePendingRename) return { id: "rename", label: "RENAME PENDING" };
  return met ? { id: "met", label: "MET ✦" } : { id: "unmet", label: "NOT YET MET" };
}

function CitizenCard({ citizen, met, save, onSummon }) {
  const status = statusFor(citizen, met);
  const canSummon = citizen.lines?.length > 0;
  const sealed = canSummon && !met;
  const silhouette = Boolean(citizen.look.silhouetteOnly) || sealed;
  const callOpen = canSummon && portalCallOpen(citizen, save);
  const isVariant = citizen.section === "variant";

  return (
    <article
      className={`codex-card is-${status.id}${met ? " is-revealed" : ""}`}
      style={{ "--mika-accent": citizen.look.accent }}
    >
      <div className="codex-card-top">
        <MikaSprite
          look={citizen.look}
          size={76}
          silhouette={silhouette}
          bob={met}
          label={sealed ? "unmet citizen silhouette" : `${citizen.name} citizen sprite`}
        />
        <div className="codex-card-id">
          {isVariant && (
            <span className="codex-citizen-no">
              Citizen No. {String(citizen.citizenNo).padStart(3, "0")}
            </span>
          )}
          <h3>{sealed ? "?????" : `${citizen.look.sigil} ${citizen.name}`}</h3>
          <span className={`codex-status is-${status.id}`}>{status.label}</span>
          {citizen.draftName && met && <span className="codex-draft">draft name</span>}
          {citizen.draftLines && met && (
            <span className="codex-draft">placeholder lines</span>
          )}
          {citizen.namePendingRename && (
            <span className="codex-rename-note">
              display name pending Mikachu's rename ruling
            </span>
          )}
        </div>
      </div>

      {sealed ? (
        <>
          <p className="codex-hint">“{citizen.hint}”</p>
          <p className="codex-sealed">
            citizen file sealed — meet her out in the Verse, Glitch.
          </p>
        </>
      ) : (
        <>
          <p className="codex-home">
            home:{" "}
            {citizen.home.path ? (
              <Link to={citizen.home.path} onClick={uiClick}>
                {citizen.home.label}
              </Link>
            ) : (
              citizen.home.label
            )}
          </p>
          <p className="codex-dimension">“{citizen.dimension}”</p>
          <p className="codex-personality">{citizen.personality}</p>
          {/* citizenFile is a string for Mika variants, but a
              {title, body, notes} dossier for People (Romeo) —
              rendering the object crashed the Codex to black
              (Dec 22 playtest). Handle both shapes. */}
          {typeof citizen.citizenFile === "string" ? (
            <p className="codex-file">{citizen.citizenFile}</p>
          ) : citizen.citizenFile ? (
            <div className="codex-file">
              {citizen.citizenFile.title && <p><strong>{citizen.citizenFile.title}</strong></p>}
              {citizen.citizenFile.body && <p>{citizen.citizenFile.body}</p>}
              {Array.isArray(citizen.citizenFile.notes) && (
                <ul>
                  {citizen.citizenFile.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}
          <p className="codex-look">
            look: {citizen.look.outfitNote} · sigil {citizen.look.sigil}
          </p>
        </>
      )}

      <div className="codex-actions">
        {canSummon && (
          <button
            type="button"
            className="codex-summon"
            disabled={!callOpen}
            onClick={() => onSummon(citizen)}
            title={
              callOpen
                ? "portal call — counts as meeting her"
                : "she's not answering portal calls yet"
            }
          >
            {callOpen ? "portal call ✦" : "portal call — no answer"}
          </button>
        )}
        {citizen.id === "og-mikachu" && (
          <Link to="/apps/the-check-out" className="codex-summon is-link" onClick={uiClick}>
            clock in with her →
          </Link>
        )}
        {citizen.id === "ink" && (
          <Link to="/grudge-library" className="codex-summon is-link" onClick={uiClick}>
            visit her library →
          </Link>
        )}
      </div>
      {canSummon && !callOpen && !met && (
        <p className="codex-note">she answers portal calls only when her meet condition is open.</p>
      )}
      {citizen.id === "og-mikachu" && met && (
        <p className="codex-note">
          shift partner — the portal call is a preview; meet her properly on shift.
        </p>
      )}
      {met && <p className="codex-note">{citizen.behavior.note}</p>}
    </article>
  );
}

function SlotCard({ slot }) {
  const { isMet } = useMetVariants();
  const assigned = slot.variantId ? citizenById(slot.variantId) : null;
  const assignedMet = assigned ? isMet(assigned.id) : false;
  return (
    <article className={`codex-slot${assigned ? " is-filled" : ""}`}>
      <h4>{slot.placeLabel}</h4>
      {assigned ? (
        <p className="codex-slot-who">
          {assignedMet ? `${assigned.look.sigil} ${assigned.name}` : "????? — not yet met"}
        </p>
      ) : (
        <p className="codex-slot-who is-tbd">Mika variant: TBD</p>
      )}
      <p className="codex-slot-note">{slot.note}</p>
      {slot.path && (
        <Link to={slot.path} className="codex-slot-link" onClick={uiClick}>
          visit →
        </Link>
      )}
    </article>
  );
}

function PlacesList() {
  const { isMet } = useMetVariants();
  const places = useMemo(() => {
    const byPlace = new Map();
    const ensure = (placeId, label, path) => {
      if (!byPlace.has(placeId))
        byPlace.set(placeId, { placeId, label, path, citizens: [], slot: null });
      return byPlace.get(placeId);
    };
    VARIANT_SLOTS.forEach((s) => {
      ensure(s.placeId, s.placeLabel, s.path).slot = s;
    });
    [...CODEX_VARIANTS, ...PEOPLE_OF_THE_VERSE].forEach((c) => {
      ensure(c.home.placeId, c.home.label, c.home.path).citizens.push(c);
    });
    return [...byPlace.values()];
  }, []);

  return (
    <ul className="codex-places">
      {places.map((place) => (
        <li key={place.placeId} className="codex-place">
          <span className="codex-place-name">
            {place.path ? (
              <Link to={place.path} onClick={uiClick}>
                {place.label}
              </Link>
            ) : (
              place.label
            )}
          </span>
          <span className="codex-place-citizens">
            {place.citizens.length
              ? place.citizens
                  .map((c) =>
                    c.lines?.length && !isMet(c.id)
                      ? "?????"
                      : `${c.look.sigil} ${c.name}`
                  )
                  .join(" · ")
              : "no citizens filed yet"}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function CodexCitizens() {
  const [searchParams] = useSearchParams();
  const { save } = useSave();
  const { isMet, metIds } = useMetVariants();
  const [filter, setFilter] = useState("all");
  const [summoned, setSummoned] = useState(null);
  const no29SummonedRef = useRef(false);

  const variantsMet = CODEX_VARIANTS.filter((c) => isMet(c.id)).length;

  useEffect(() => {
    const id = searchParams.get("summon");
    if (!id) return;
    const citizen = citizenById(id);
    if (citizen?.lines?.length && portalCallOpen(citizen, save)) {
      setSummoned(citizen);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Mika No. 29 keeps the count: once the other 28 are met,
  // she pops through the Codex stage herself.
  useEffect(() => {
    const no29 = citizenById("mika-no-29");
    if (!no29 || no29SummonedRef.current) return;
    if (!isMet("mika-no-29") && metIds.size >= 28) {
      no29SummonedRef.current = true;
      setSummoned(no29);
    }
  }, [metIds, isMet]);

  const applyFilter = (list) => {
    if (filter === "met") return list.filter((c) => isMet(c.id));
    if (filter === "unmet") return list.filter((c) => c.lines?.length && !isMet(c.id));
    return list;
  };

  const variants = applyFilter(CODEX_VARIANTS);
  const people = applyFilter(PEOPLE_OF_THE_VERSE);

  return (
    <div className="codex-citizens">
      <h1 className="codex-heading">✦ THE CODEX ✦</h1>
      <p className="codex-sub">citizen census · every Mika, every dimension, filed</p>
      <p className="codex-intro">
        The Mikaverse began as stories of Mikas from different worlds — a
        Citadel of Mikas — and the Codex keeps their census. Variants pop up
        in their home places; meet them out there, Glitch, and their ?????
        unseals. The roster starts at 29 — Mikachu's lucky number — and grows
        as she names more.
      </p>

      <div className="codex-counts" role="status">
        <span className="codex-count-main">
          Mikas met: <strong>{variantsMet}/{CODEX_VARIANTS.length}</strong>
        </span>
        <span>
          people met: {PEOPLE_OF_THE_VERSE.filter((c) => isMet(c.id)).length}/
          {PEOPLE_OF_THE_VERSE.filter((c) => c.lines?.length).length}
        </span>
        <span>citizens on file: {CODEX_VARIANTS.length + PEOPLE_OF_THE_VERSE.length}</span>
      </div>

      <div className="codex-stage" aria-label="portal stage">
        <span className="codex-stage-label">PORTAL STAGE</span>
        {summoned ? (
          <MikaPopUp variant={summoned} viaPortal onClose={() => setSummoned(null)} />
        ) : (
          <p className="codex-stage-empty">
            portal idle — call a citizen and she'll pop through ✦
          </p>
        )}
      </div>

      <div className="codex-filters" role="group" aria-label="filter citizens">
        {[
          ["all", "all citizens"],
          ["met", "met ✦"],
          ["unmet", "?????"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`codex-filter${filter === id ? " is-active" : ""}`}
            onClick={() => {
              uiClick();
              setFilter(id);
            }}
            aria-pressed={filter === id}
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="codex-section">☾ MIKA VARIANTS — CITADEL CITIZENS</h2>
      <div className="codex-grid">
        {variants.map((citizen) => (
          <CitizenCard
            key={`${citizen.id}-${isMet(citizen.id) ? "met" : "unmet"}`}
            citizen={citizen}
            met={isMet(citizen.id)}
            save={save}
            onSummon={(c) => {
              uiClick();
              setSummoned(c);
            }}
          />
        ))}
        {variants.length === 0 && (
          <p className="codex-none">no variants in this view yet, Glitch.</p>
        )}
      </div>

      <h3 className="codex-subsection">variant slots by place</h3>
      <div className="codex-slots">
        {VARIANT_SLOTS.map((slot) => (
          <SlotCard key={slot.placeId} slot={slot} />
        ))}
      </div>

      <h2 className="codex-section">★ PEOPLE OF THE VERSE</h2>
      <div className="codex-grid">
        {people.map((citizen) => (
          <CitizenCard
            key={`${citizen.id}-${isMet(citizen.id) ? "met" : "unmet"}`}
            citizen={citizen}
            met={isMet(citizen.id)}
            save={save}
            onSummon={(c) => {
              uiClick();
              setSummoned(c);
            }}
          />
        ))}
        {people.length === 0 && (
          <p className="codex-none">nobody in this view yet — go meet some people, Glitch.</p>
        )}
      </div>

      <h2 className="codex-section">⚡ PLACES</h2>
      <PlacesList />

      <footer className="codex-footer">
        <p>
          census note: variants are distinct citizens — the Codex never merges
          files. Draft citizens are Mikachu's to rename; the count grows as
          she names more. The twenty-ninth keeps the count.
        </p>
      </footer>
    </div>
  );
}
