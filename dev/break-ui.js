/* break-ui: worst-case data for the provider dashboard. DEV ONLY.
   index.html loads this file only from file:// or localhost, so it never runs on a real domain.
   It swaps the listing data at the same boundary the sample data uses (window.__fixture → DATA),
   and keeps fixture sessions and renewals under "breakui:" keys so the normal demo state is untouched.
   States: demo · worst · empty · one · 1000. Pick one with ?data=<state> in the URL hash, or the toggle. */
(function () {
  const STATES = [["demo", "Demo data"], ["worst", "Worst case"], ["empty", "Empty"], ["one", "One"], ["1000", "1,000 rows"]];
  const fromUrl = (location.hash.split("?")[1] && new URLSearchParams(location.hash.split("?")[1]).get("data")) || new URLSearchParams(location.search).get("data");
  const state = STATES.some(([k]) => k === fromUrl) ? fromUrl : (sessionStorage.getItem("breakui:data") || "demo");
  sessionStorage.setItem("breakui:data", state);

  const P = (id, name, business, extra) => ({ id, name, business, role: "agent", since: 2024, phoneVerified: true, identity: true, reac: true, authority: true, ...extra });
  const photo = n => [`listing-photos/${n}.webp`];
  let id = 1284000;
  const L = o => ({ id: ++id, title: "3-bedroom house", category: "sale", propertyType: "House", availability: "available", price: 450000, currency: "USD", rentPeriod: null,
    priceGhs: 5400000, advanceMonths: null, charges: "", region: "Greater Accra", city: "Accra", locality: "East Legon", digital: "", lat: 5.63, lng: -0.16,
    beds: 3, baths: 3, sizeSqm: 200, plotSize: null, furnishing: "unfurnished", amenities: [], photos: photo("house-1"), desc: "", views: 120,
    confirmedDays: 2, publishedDaysAgo: 10, boost: null, ...o });

  const ME = P("p-aleksandra", "Aleksandra Wiśniewska-Kowalczyk", "Wiśniewska-Kowalczyk Property Management & Facilities Consultancy (sample)");
  const fixtures = {
    worst: () => [
      // 1. long title, ends tomorrow, 8-figure price
      L({ provider: ME, title: "Newly built 5-bedroom executive townhouse with boys' quarters, rooftop terrace and swimming pool – Trasacco Valley Phase 2", price: 12500000, priceGhs: 150000000, boost: { tier: "featured", startedDaysAgo: 13 }, photos: photo("house-3") }),
      // 2. characters that need escaping, no price yet ("price on request"), ended today
      L({ provider: ME, title: `Nyamekyɛ & Sons' Plaza – "Block C" <shops>`, category: "rent", propertyType: "Commercial", price: null, priceGhs: null, currency: "GHS", rentPeriod: "month", boost: { tier: "boost", startedDaysAgo: 7 }, photos: photo("apt-2") }),
      // 3. one-word title, no photos, Spotlight stacked by renewals so it ends a year from now
      L({ provider: ME, title: "Plot", propertyType: "Land", photos: [], beds: 0, baths: 0, boost: { tier: "spotlight", startedDaysAgo: 5, days: 378 } }),
      // 4. newline pasted into the title, under offer, 1 day left of 7
      L({ provider: ME, title: "Studio apartment\nnear Oxford Street", category: "short_stay", propertyType: "Apartment", price: 950, priceGhs: 950, currency: "GHS", rentPeriod: "night", availability: "pending", boost: { tier: "boost", startedDaysAgo: 6 }, photos: photo("apt-5") }),
      // 5. unbreakable title, yearly rent in 7 figures, never boosted
      L({ provider: ME, title: "4BR@EastLegon/AmericanHouse/Adjiringanor—FullyFurnished+GeneratorBackup", category: "rent", price: 1284000, priceGhs: 1284000, currency: "GHS", rentPeriod: "year", photos: photo("house-6") }),
      // 6. emoji in the title, ended 31 days ago (just outside the 30-day window)
      L({ provider: ME, title: "🏡 Luxury 3-bed apartment ✨ Cantonments", propertyType: "Apartment", boost: { tier: "featured", startedDaysAgo: 45 }, photos: photo("apt-1") }),
      // 7. tier name from an old plan that no longer exists
      L({ provider: ME, title: "2-bedroom flat, Osu", category: "rent", currency: "GHS", price: 6500, priceGhs: 6500, rentPeriod: "month", boost: { tier: "premium", startedDaysAgo: 2 }, photos: photo("apt-4") }),
      // two different providers who share a common name (no provider id exists)
      L({ provider: P("p-kwame-mensah-homes", "Kwame Mensah", "Mensah Homes (sample)"), title: "4-bedroom house, Spintex", boost: { tier: "featured", startedDaysAgo: 1 } }),
      L({ provider: P("p-kwame-mensah-kumasi", "Kwame Mensah", "Kumasi Realty Partners (sample)"), title: "Land in Kumasi", propertyType: "Land", photos: photo("land-1") }),
      L({ provider: P("p-jo", "Jo", ""), title: "Room", category: "rent", currency: "GHS", price: 900, priceGhs: 900, rentPeriod: "month", photos: photo("apt-3") }),
      // ---- home-page Featured section (other providers, so the dashboard rows above are unchanged) ----
      // F1. Spotlight bought by an owner who isn't ID-verified: must NOT appear on the home page. Never confirmed (no trust line), yearly commercial rent in US$, long locality, photo URL that 404s, 3-acre size
      L({ provider: P("p-ama-owusu-ansah", "Ama Owusu-Ansah", "", { role: "owner", identity: false }), title: "Warehouse and office complex with loading bays", category: "rent", propertyType: "Commercial",
        price: 1250000, priceGhs: 15000000, rentPeriod: "year", locality: "Tema Free Zones Enclave, Community 1 Extension", city: "Tema", sizeSqm: 12140, beds: 0, baths: 0,
        confirmedDays: null, photos: ["listing-photos/warehouse-tema-01.webp"], boost: { tier: "spotlight", startedDaysAgo: 0 } }),
      // F2. studio: 0 bedrooms, 1 bathroom, confirmed today, nightly price
      L({ provider: P("p-efua-quansah", "Efua Quansah", "Osu Short Lets (sample)"), title: "Self-contained studio, Osu", category: "short_stay", propertyType: "Apartment", price: 450, priceGhs: 450, currency: "GHS", rentPeriod: "night",
        locality: "Osu", beds: 0, baths: 1, sizeSqm: 28, confirmedDays: 0, photos: photo("apt-5"), boost: { tier: "featured", startedDaysAgo: 0 } }),
      // F3. exactly 1 bedroom, confirmed 1 day ago, no size given
      L({ provider: P("p-yaw-boateng", "Yaw Boateng", "Boateng & Daughters Realty (sample)"), title: "1-bedroom apartment with balcony", category: "rent", propertyType: "Apartment", price: 4500, priceGhs: 54000, rentPeriod: "month",
        locality: "Airport Residential Area", beds: 1, baths: 1, sizeSqm: null, confirmedDays: 1, photos: photo("apt-4"), boost: { tier: "featured", startedDaysAgo: 0 } }),
      // F4. the lead card (verified Spotlight, newest): Twi letters, a long descriptive title, a nine-figure cedi price and a 400-day-old confirmation
      L({ provider: P("p-nana-yaa-asantewaa", "Nana Yaa Asantewaa", "Ɔdɔ Nyame Estates (sample)"), title: "Ɔdɔ Nyame Estate: 6-bedroom mansion with cinema, gym, pool, staff quarters and a 2,000 m² landscaped garden", price: 150000000, priceGhs: 150000000, currency: "GHS",
        locality: "Trasacco Valley", beds: 6, baths: 7.5, sizeSqm: 1150, confirmedDays: 400, photos: photo("house-4"), boost: { tier: "spotlight", startedDaysAgo: 0 } }),
      // F5. verified yearly commercial rent in US$ (the long amount + period), long locality, photo URL that 404s. Makes 7 featured, so the last page has one card.
      L({ provider: P("p-kofi-mensah-bonsu", "Kofi Mensah-Bonsu", "Bonsu Commercial Lettings (sample)"), title: "Grade A office floor with backup power and 40 parking bays", category: "rent", propertyType: "Office",
        price: 1250000, priceGhs: 15000000, rentPeriod: "year", locality: "Tema Free Zones Enclave, Community 1 Extension", city: "Tema", sizeSqm: 2400, beds: 0, baths: 0,
        photos: ["listing-photos/office-tema-02.webp"], boost: { tier: "featured", startedDaysAgo: 2 } }),
    ],
    // logged in as a provider who has no listings yet, while other providers do
    empty: () => [L({ provider: P("p-kwame-asante", "Kwame Asante", "Asante Realty (sample)"), title: "4-bedroom house with boys' quarters" })],
    one: () => [L({ provider: ME, title: "3-bedroom apartment, Airport Residential", boost: { tier: "featured", startedDaysAgo: 13 }, photos: photo("apt-6") })],
    1000: () => Array.from({ length: 1000 }, (_, i) => L({ provider: ME, title: `${(i % 5) + 1}-bedroom ${["house", "apartment", "townhouse"][i % 3]}, unit ${i + 1}`,
      photos: photo(["house-1", "apt-2", "house-4", "apt-6"][i % 4]), boost: i % 3 ? { tier: ["boost", "featured", "spotlight"][i % 3], startedDaysAgo: i % 15 } : null })),
  };
  const session = { worst: ME, empty: P("p-jo", "Jo", ""), one: ME, 1000: ME };

  if (state !== "demo") {
    window.__fixture = fixtures[state]();
    // isolate this fixture's storage from the real demo
    const KEYS = ["session", "boosts", "favs", "recent"], get = Storage.prototype.getItem, set = Storage.prototype.setItem, del = Storage.prototype.removeItem;
    const k = key => KEYS.includes(key) ? `breakui:${state}:${key}` : key;
    Storage.prototype.getItem = function (key) { return get.call(this, k(key)); };
    Storage.prototype.setItem = function (key, v) { return set.call(this, k(key), v); };
    Storage.prototype.removeItem = function (key) { return del.call(this, k(key)); };
    if (!localStorage.getItem("session")) localStorage.setItem("session", JSON.stringify({ providerId: session[state].id, name: session[state].name, business: session[state].business }));
  }

  addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div");
    bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Break-UI data (dev only)");
    bar.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999;display:flex;gap:2px;padding:3px;background:#e5e7eb;border-radius:999px;font:500 12px/1 system-ui,sans-serif;box-shadow:0 2px 8px rgb(0 0 0/.15);max-width:calc(100vw - 16px);overflow-x:auto";
    bar.innerHTML = STATES.map(([key, label]) => `<button type="button" data-k="${key}" aria-pressed="${key === state}" style="all:unset;cursor:pointer;padding:7px 12px;border-radius:999px;white-space:nowrap;color:#111;${key === state ? "background:#fff;box-shadow:0 1px 2px rgb(0 0 0/.15)" : ""}">${label}</button>`).join("");
    bar.onclick = e => {
      const b = e.target.closest("[data-k]"); if (!b) return;
      sessionStorage.setItem("breakui:data", b.dataset.k);
      const [path, qs] = location.hash.slice(1).split("?"), q = new URLSearchParams(qs || "");
      q.set("data", b.dataset.k);
      location.hash = (path || "/dashboard") + "?" + q;
      location.reload();
    };
    document.body.append(bar);
  });
})();
