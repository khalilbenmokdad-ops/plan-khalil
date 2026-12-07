const CACHE = "plan-khalil-v28";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png","./ex/0018-relaxation.svg","./ex/0018-tension.svg","./ex/0021-relaxation.svg","./ex/0021-tension.svg","./ex/0024-relaxation.svg","./ex/0024-tension.svg","./ex/0032-relaxation.svg","./ex/0032-tension.svg","./ex/0038-relaxation.svg","./ex/0038-tension.svg","./ex/0054-relaxation.svg","./ex/0054-tension.svg","./ex/0075-relaxation.svg","./ex/0075-tension.svg","./ex/0077-relaxation.svg","./ex/0077-tension.svg","./ex/0087-relaxation.svg","./ex/0087-tension.svg","./ex/0090-relaxation.svg","./ex/0090-tension.svg","./ex/0113-relaxation.svg","./ex/0113-tension.svg","./ex/0129-relaxation.svg","./ex/0129-tension.svg","./ex/0130-relaxation.svg","./ex/0130-tension.svg","./ex/0188-relaxation.svg","./ex/0188-tension.svg","./ex/0192-relaxation.svg","./ex/0192-tension.svg","./ex/0224-relaxation.svg","./ex/0224-tension.svg","./ex/0227-relaxation.svg","./ex/0227-tension.svg","./ex/cheer.png","./ex/ph-Butt_Lift_Bridge-0.jpg","./ex/ph-Butt_Lift_Bridge-1.jpg","./ex/ph-Dead_Bug-0.jpg","./ex/ph-Dead_Bug-1.jpg","./ex/ph-Kneeling_Hip_Flexor-0.jpg","./ex/ph-Kneeling_Hip_Flexor-1.jpg","./ex/ph-Pelvic_Tilt_Into_Bridge-0.jpg","./ex/ph-Pelvic_Tilt_Into_Bridge-1.jpg","./ex/ph-Plank-0.jpg","./ex/ph-Plank-1.jpg","./ex/ph-Quad_Stretch-0.jpg","./ex/ph-Quad_Stretch-1.jpg","./ex/w1.jpg","./ex/w2.jpg","./ex/w3.jpg","./ex/walk.png","./ex/food/baguette_bread.png","./ex/food/banana.png","./ex/food/beverage_box.png","./ex/food/bowl_with_spoon.png","./ex/food/bread.png","./ex/food/broccoli.png","./ex/food/cheese_wedge.png","./ex/food/chocolate_bar.png","./ex/food/cooked_rice.png","./ex/food/cooking.png","./ex/food/custard.png","./ex/food/egg.png","./ex/food/fish.png","./ex/food/glass_of_milk.png","./ex/food/green_salad.png","./ex/food/lemon.png","./ex/food/pancakes.png","./ex/food/peanuts.png","./ex/food/pot_of_food.png","./ex/food/potato.png","./ex/food/poultry_leg.png","./ex/food/sandwich.png","./ex/food/shallow_pan_of_food.png","./ex/food/spaghetti.png","./ex/food/strawberry.png","./ex/ui/biceps.png","./ex/ui/calendar.png","./ex/ui/camera.png","./ex/ui/chart.png","./ex/ui/disk.png","./ex/ui/droplet.png","./ex/ui/fire.png","./ex/ui/house.png","./ex/ui/lotus.png","./ex/ui/map.png","./ex/ui/noentry.png","./ex/ui/party.png","./ex/ui/plate.png","./ex/ui/ruler.png","./ex/ui/soccer.png","./ex/ui/sparkles.png","./ex/ui/star.png","./ex/ui/stopwatch.png","./ex/ui/trophy.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return;
  // Network first for the page (to get updates), cache as fallback offline.
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request, { cache: "no-store" })
        .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); return r; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Cache first for icons and fonts.
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return r;
    }))
  );
});
