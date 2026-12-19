import { NextRequest, NextResponse } from "next/server";

export type PlaceSuggestion = {
  id: string;
  name: string;
  address: string;
  kind: "place" | "website";
};

const GOOGLE_KEY = process.env.GOOGLE_PLACES_API_KEY?.trim() || process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY?.trim() || "";

async function googlePlaces(query: string): Promise<PlaceSuggestion[]> {
  const url = new URL("https://places.googleapis.com/v1/places:autocomplete");
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": GOOGLE_KEY,
    },
    body: JSON.stringify({
      input: query,
      includedRegionCodes: ["gb"],
      includedPrimaryTypes: ["establishment"],
    }),
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error("Business directory unavailable");
  const data = (await res.json()) as {
    suggestions?: Array<{
      placePrediction?: {
        placeId?: string;
        structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
        text?: { text?: string };
      };
    }>;
  };
  return (data.suggestions ?? [])
    .map((s, i) => {
      const p = s.placePrediction;
      if (!p) return null;
      const name = p.structuredFormat?.mainText?.text || p.text?.text || "";
      const address = p.structuredFormat?.secondaryText?.text || "";
      if (!name) return null;
      return { id: p.placeId || `g-${i}`, name, address, kind: "place" as const };
    })
    .filter(Boolean)
    .slice(0, 5) as PlaceSuggestion[];
}

/**
 * Photon (Komoot) fallback — no API key. Biased to UK POIs so trade businesses
 * surface more often than raw Nominatim place-names.
 */
async function photon(query: string): Promise<PlaceSuggestion[]> {
  const url = new URL("https://photon.komoot.io/api/");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "15");
  url.searchParams.set("lang", "en");
  url.searchParams.set("lat", "54.5");
  url.searchParams.set("lon", "-2.5");
  url.searchParams.append("bbox", "-8.2,49.8,1.8,60.9");
  const res = await fetch(url.toString(), { signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error("Business directory unavailable");
  const data = (await res.json()) as {
    features?: Array<{
      properties?: {
        osm_id?: number;
        name?: string;
        street?: string;
        housenumber?: string;
        city?: string;
        town?: string;
        village?: string;
        county?: string;
        state?: string;
        country?: string;
        type?: string;
        osm_value?: string;
        osm_key?: string;
      };
    }>;
  };

  const commercial = new Set(["craft", "office", "company", "shop", "industrial"]);
  const excludedKeys = new Set([
    "highway", "natural", "waterway", "boundary", "place", "railway", "aeroway", "leisure", "historic",
  ]);
  const excludedValues = new Set([
    "pub", "bar", "biergarten", "restaurant", "cafe", "fast_food", "nightclub",
    "hotel", "motel", "hostel", "guest_house", "attraction", "museum", "monument",
    "park", "playground", "bench", "bus_stop", "parking", "school", "kindergarten",
    "place_of_worship", "cemetery", "hospital", "pharmacy", "supermarket",
    "convenience", "fuel", "atm", "bank", "post_office", "library", "theatre",
    "cinema", "stadium", "clothes", "bakery", "butcher", "hairdresser", "beauty",
  ]);
  const seen = new Set<string>();
  const rows = (data.features ?? [])
    .map((f) => f.properties)
    .filter((p): p is NonNullable<typeof p> => Boolean(p?.name))
    .filter((p) => !p.osm_key || !excludedKeys.has(p.osm_key))
    .filter((p) => !p.osm_value || !excludedValues.has(p.osm_value))
    .filter((p) => {
      const key = `${p.name!.toLowerCase()}|${(p.city || p.town || p.village || p.county || "").toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => Number(Boolean(b.osm_key && commercial.has(b.osm_key))) - Number(Boolean(a.osm_key && commercial.has(a.osm_key))));

  return rows.slice(0, 5).map((p, i) => {
    const locality = p.city || p.town || p.village || p.county || "";
    const street = [p.housenumber, p.street].filter(Boolean).join(" ");
    const address = [street, locality, p.state || "UK"].filter(Boolean).join(", ");
    return {
      id: String(p.osm_id ?? i),
      name: p.name!,
      address,
      kind: "place" as const,
    };
  });
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (q.length < 2) return NextResponse.json({ suggestions: [] as PlaceSuggestion[] });
  if (q.length > 80) return NextResponse.json({ error: "query_too_long" }, { status: 400 });

  try {
    const suggestions = GOOGLE_KEY ? await googlePlaces(q) : await photon(q);
    return NextResponse.json(
      { suggestions, provider: GOOGLE_KEY ? "google" : "photon" },
      { headers: { "Cache-Control": "public, max-age=30" } },
    );
  } catch {
    return NextResponse.json({ suggestions: [] as PlaceSuggestion[], provider: "none" });
  }
}
