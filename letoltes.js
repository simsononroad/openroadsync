/* A letöltés gombok mindig a GitHubon lévő legújabb kiadást adják: alapból a repó updates
   mappájára mutatnak, betöltés után (updates/latest.json – ugyanaz, amiből az app is frissül)
   közvetlenül a legújabb APK-ra. Ha van a stabilnál újabb béta (updates/beta.json), a
   [data-beta] elemek megjelennek a béta letöltésével. */
(() => {
  const BASE = 'https://raw.githubusercontent.com/simsononroad/OpenRoadSync_app/main/updates/';
  const get = (name) => fetch(BASE + name, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

  get('latest.json')
    .then((j) => {
      const url = BASE + encodeURIComponent(j.apk);
      const mb = (j.size / 1e6).toFixed(1).replace('.', ',') + ' MB';
      document.querySelectorAll('a[data-apk]').forEach((a) => { a.href = url; });
      document.querySelectorAll('[data-apk-size]').forEach((e) => { e.textContent = mb; });
      document.querySelectorAll('[data-apk-ver]').forEach((e) => { e.textContent = j.versionName; });
      return get('beta.json').then((b) => {
        if (!(b.versionCode > j.versionCode)) return;   // a stabil már újabb: nincs mit ajánlani
        document.querySelectorAll('a[data-apk-beta]').forEach((a) => { a.href = BASE + encodeURIComponent(b.apk); });
        document.querySelectorAll('[data-beta-ver]').forEach((e) => { e.textContent = b.versionName; });
        document.querySelectorAll('[data-beta]').forEach((e) => { e.hidden = false; });
      });
    })
    .catch(() => {});   // ha nem érhető el: marad a GitHub updates mappa linkje, béta nélkül
})();
