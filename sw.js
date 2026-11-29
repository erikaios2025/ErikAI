const CACHE_NAME = 'erikai-cache-v3'; // verzia cache

const FILES_TO_CACHE = [
  // Hlavné stránky a existujúce moduly
  'index.html',
  'index2.html',
  'index3.html',
  'index4.html',
  'android_apk.html',
  'budik.html',
  'create_pwa.html',
  'dokumenty.html',
  'erikai-chat.html',
  'erikai_own_tube.html',
  'erikai_profil.html',
  'erikai_tube.html',
  'erikukazka.html',
  'fotak.html',
  'galeria.html',
  'generator_hesla_mena.html',
  'generator_obrazkov.html',
  'hodiny.html',
  'hudba.html',
  'kalendar.html',
  'kalkulacku.html',
  'kompas.html',
  'kontakt_hovor.html',
  'kreslenie.html',
  'mail.html',
  'mapy.html',
  'nastroje.html',
  'erikaicorelang.html',
  'pdfsk.html',
  'pocasie.html',
  'poznamky.html',
  'prezentacie.html',
  'qr.html',
  'radio.html',
  'skener.html',
  'sms.html',
  'speedmeter.html',
  'spravca_subor.html',
  'tabulky.html',
  'video_editor.html',
  'weberikai.html',
  'zaznam_nahravok.html',
  'zoznam_straniek.html',
  'translate.html',
  'sachy.html',
  'ludo.html',
  'dama.html',
  'platformy.html',
  'hry_menu.html',
  'nastroje_menu.html',
  'zakladne_nastavenie.html',
  'hra.html',
  'programy_menu.html',
  'nudzove.html',
  'support.html',
  'realnastavenie.html',
  'prehliadac.html',
  'onlineprehliadac.html',
  'erikvv.html',
  'spravy.html',
  'reakciahra.html',
  'writesped.html',
  'taprace.html',
  'memorymatch.html',
  'ukazka.html',
  'perrchat.html',
  'emoji.html',
  'remixsong.html',
  'prevodjednotiek.html',
  'vzorce.html',
  'grafy.html',
  'erikaiapkstudio.html',
  'mixnastroje.html',
  '4ai.html',
  'ai1.html',
  'ai2.html',
  'ai3.html',
  'c1ai.html',
  'd3ai.html',
  'detektor.html',
  'dsc002.html',
  'ecatia.html',
  'elek1.html',
  'erik_mohylak.html',
  'erikai2026.html',
  'erikfifa.html',
  'esinumerik.html',
  'film.html',
  'film4.html',
  'film5_opravena.html',
  'formaty.html',
  'g2ai.html',
  'game1.html',
  'geo1.html',
  'lens3.html',
  'love.html',
  'luxuss.html',
  'napad.html',
  'nekonecne1.html',
  'pohladnica.html',
  'pozadie.html',
  'rell.html',
  'skener_a4.html',
  'styl1.html',
  'vizitka.html',
  'catia2d.html',
  'erikaihtmlcoreland.html',
  'bmi1.html',
  'mzdy1.html',
  'newerikchat.html',
  'dph.html',
  'faktury.html',
  'morse.html',
  'rodokmen.html',
  '3dbox.html',
  'editorpdf.html',
  '3dcatia.html',
  '3ddizajn.html',
  '3dcraft.html',
  '3dcraftrun.html',
  '3dprocatia.html',
  'treningai.html',
  'rychlost.html',
  'pomocnikodkazov.html',
  'tajnykod.html',
  'coc2.html',
  'kvan.html',
  'rieman.html',
  'gpsmapa.html',

  // Obrázky, ikony a APK
  'ErikAI_192x192.png',
  'ErikAI_512x512.png',
  'APP_Dowloand/Erik1.jpg',
  'APP_Dowloand/Erik2.jpg',
  'APP_Dowloand/Erik3.jpg',
  'APP_Dowloand/Erik4.jpg',
  'APP_Dowloand/Erik5.jpg',
  'APP_Dowloand/Erik100.jpg',
  'APP_Dowloand/Erik101.jpg',
  'APP_Dowloand/Erik102.jpg',
  'APP_Dowloand/Erik103.jpg',
  'APP_Dowloand/Erik104.jpg',
  'APP_Dowloand/Erik105.jpg',
  'APP_Dowloand/Erik106.jpg',
  'APP_Dowloand/Erik107.jpg',
  'APP_Dowloand/Erik108.jpg',
  'APP_Dowloand/Erik109.jpg',
  'APP_Dowloand/Erik1web.jpg',
  'APP_Dowloand/Erikai25.apk',
  'APP_Dowloand/ErikAI_v1.apk',
  'APP_Dowloand/Erikchat1.jpg',
  'APP_Dowloand/Erikchat2.jpg',
  'APP_Dowloand/Erikchat3.jpg',
  'APP_Dowloand/Turnaj_futbal.docx',
  'APP_Dowloand/VBEM.docx',
  'APP_Dowloand/erikai2025.jpg',
  'APP_Dowloand/erikai_icon_192.png',
  'APP_Dowloand/erikai_icon_512.png',
  'APP_Dowloand/qr_erikai.png',

  // Ďalšie HTML súbory
  '01zaklad.html',
  '02nadpisy.html',
  '03odkazy.html',
  '04zoznamy.html',
  '05cssstyll.html',
  '06javascript.html',
  '07formular.html',
  '08obrazkyavidea.html',
  '09tlacidlastyl.html',
  '10dizajn.html',
  '11efekty.html',
  '12profil.html',
  '13kalkulacka.html',
  '14github.html',
  'coc.html',
  'erikai_kniha-html.html',
  'eriktvv.html',
  'erikvyh.html',
  'minicoc.html',
  'pdfob.html',
  'erikai_enginepro.html',
  'erikaienginecss.html',
  'erikairocketsk.html',
  'kvantovy.html',
  'komplet_os.html',
  'univerzal.html'
];

// Inštalácia SW a bezpečné ukladanie súborov (nepadne ani ak 1 súbor chýba)
self.addEventListener('install', e => {
  console.log('Service Worker: Installed');
  e.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      await Promise.all(
        FILES_TO_CACHE.map(async url => {
          try {
            await cache.add(url);
          } catch (err) {
            console.warn('Nepodarilo sa cachovať:', url, err);
          }
        })
      );
    })
  );
  self.skipWaiting();
});

// Aktivácia SW a vymazanie starých cache
self.addEventListener('activate', e => {
  console.log('Service Worker: Activated');
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('Service Worker: Removing old cache', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch: najprv cache (vrátane ignorovania query parametrov pri HTML), potom sieť
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(cached => {
      if (cached) return cached;

      return fetch(e.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200 && e.request.url.startsWith(self.location.origin)) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        }
        return networkResponse;
      }).catch(() => caches.match('index.html'));
    })
  );
});
