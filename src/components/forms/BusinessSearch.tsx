"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Check, Globe, MapPin, PenLine, Search } from "lucide-react";
import type { PlaceSuggestion } from "@/app/api/places/route";
import { APP_LINKS } from "@/content/site";
import { trial } from "@/content/pricing";
import styles from "./BusinessSearch.module.css";

type Business = Pick<PlaceSuggestion, "name"> & { address?: string; id?: string; website?: string };
type Results = { suggestions: PlaceSuggestion[]; provider: "google" | "photon" | "none" };

function websiteFor(text: string) {
  if (!/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(text)) return;
  try {
    const url = new URL(/^https?:/i.test(text) ? text : `https://${text}`);
    return url.href;
  } catch {
    return;
  }
}

function signupLink(business: Business) {
  const url = new URL(APP_LINKS.signup);
  if (business.website) url.searchParams.set("website", business.website);
  else url.searchParams.set("business", business.name);
  if (business.address) url.searchParams.set("address", business.address);
  if (business.id) url.searchParams.set("placeId", business.id);
  return url.href;
}

export function BusinessSearch() {
  const [query, setQuery] = useState("");
  const [business, setBusiness] = useState<Business>();
  const [results, setResults] = useState<Results>();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const nextStep = useRef<HTMLAnchorElement>(null);
  const value = query.trim();
  const website = websiteFor(value);
  const manual = { name: value, website };
  const showList = open && !business && !website && value.length >= 2;
  // A directory can list the same premises as both a building and a business.
  const places = results?.suggestions.filter((place, index, all) =>
    all.findIndex((other) => other.name === place.name && other.address === place.address) === index
  ) ?? [];
  const options: Business[] = [...places, manual];

  useEffect(() => {
    if (!showList) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/places?q=${encodeURIComponent(value)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("Lookup failed");
        const data: Results = await response.json();
        if (!controller.signal.aborted) {
          setResults(data);
          setActive(-1);
        }
      } catch {
        if (!controller.signal.aborted) setResults({ provider: "none", suggestions: [] });
      }
    }, 250);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [showList, value]);

  function closeList() {
    setOpen(false);
    setActive(-1);
  }

  function choose(item: Business) {
    closeList();
    setBusiness(item);
    setQuery(item.name);
    requestAnimationFrame(() => nextStep.current?.focus({ preventScroll: true }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!value) {
      input.current?.setCustomValidity("Please enter your business name.");
      input.current?.reportValidity();
      return;
    }
    choose(manual);
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") closeList();
    if (event.key === "Enter" && showList && active !== -1) {
      event.preventDefault();
      choose(options[active]);
    }
    if (!["ArrowDown", "ArrowUp"].includes(event.key) || website || value.length < 2) return;
    event.preventDefault();
    setOpen(true);
    const last = options.length - 1;
    const index = event.key === "ArrowDown" ? (active === last ? 0 : active + 1) : (active <= 0 ? last : active - 1);
    setActive(index);
    requestAnimationFrame(() => document.getElementById(`business-option-${index}`)?.scrollIntoView({ block: "nearest" }));
  }

  if (business) {
    return (
      <div className={styles.result}>
        <div className={styles.chosen} role="status">
          <Check size={22} aria-hidden="true" />
          <div>
            <strong>Set up Answervio for {business.name}</strong>
            {business.address && <p>{business.address}</p>}
          </div>
          <button type="button" onClick={() => {
            setBusiness(undefined);
            setResults(undefined);
            requestAnimationFrame(() => input.current?.select());
          }}>Change</button>
        </div>
        <a ref={nextStep} id="business-search" className={styles.action} href={signupLink(business)}>
          Create my account <ArrowRight size={18} aria-hidden="true" />
        </a>
        <p className={styles.tip}>Free for {trial.days} days or {trial.minutes} call minutes, whichever comes first. No automatic charge.</p>
      </div>
    );
  }

  return (
    <form id="lp-entry" className={styles.search} onSubmit={submit}>
      <div className={styles.field}>
        {website ? <Globe size={21} aria-hidden="true" /> : <Search size={21} aria-hidden="true" />}
        <label className="sr-only" htmlFor="business-search">Your business name</label>
        <input
          ref={input}
          id="business-search"
          role="combobox"
          aria-describedby="business-hint"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={showList ? "business-options" : undefined}
          aria-activedescendant={showList && active >= 0 ? `business-option-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          required
          maxLength={80}
          enterKeyHint="next"
          value={query}
          placeholder="Your business name"
          autoCapitalize="words"
          autoCorrect="off"
          onChange={(event) => {
            event.target.setCustomValidity("");
            if (event.target.value.trim() !== value) setResults(undefined);
            setQuery(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onBlur={closeList}
          onKeyDown={navigate}
        />
      </div>
      {showList && (
        <div className={styles.menu} onMouseDown={(event) => event.preventDefault()}>
          <p role="status">
            {!results ? "Looking for your business…" : results.provider === "none" ? "Search is unavailable. You can still use the name you’ve entered." :
              places.length === 0 ? "No matches yet. Try adding your town or enter your website instead." :
              "Choose your business"}
          </p>
          <ul id="business-options" role="listbox" aria-label="Your business name">
            {options.map((item, index) => (
              <li key={item.id ?? "manual"} id={`business-option-${index}`} role="option"
                aria-selected={index === active} onClick={() => choose(item)}>
                {item.id ? <MapPin size={18} aria-hidden="true" /> : <PenLine size={18} aria-hidden="true" />}
                <div>
                  <strong>{item.id ? item.name : `Use “${value}”`}</strong>
                  <span>{item.address || (!item.id && "Continue without a listing")}</span>
                </div>
              </li>
            ))}
          </ul>
          {places.length > 0 && <p>{results?.provider === "google" ? "Powered by Google" : "© OpenStreetMap contributors via Photon"}</p>}
        </div>
      )}
      <button
        type="submit"
        className={styles.action}
        onMouseDown={(event) => event.preventDefault()}
      >
        Start my free trial <ArrowRight size={21} aria-hidden="true" />
      </button>
      <p className={styles.tip} id="business-hint">You can also enter your website.</p>
    </form>
  );
}
