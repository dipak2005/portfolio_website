'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "8324a5d8072113b3ff9e7910f1713ad2",
"assets/AssetManifest.bin.json": "04969049f8977bb804f5f358a9588eb8",
"assets/assets/achievement/adventurer.png": "5edb61750bad092ddbb61d50c38a15ee",
"assets/assets/achievement/c2.png": "f0c22c95d07bd54d8cc769687d1a0edf",
"assets/assets/achievement/c3.jpg": "5f7118012ceb9c5424d72f44b6d8a211",
"assets/assets/achievement/certificate.jpg": "270e56a299f080fd7f7b37707ae6851b",
"assets/assets/achievement/champion.png": "73a944184c66ebbb7ce879833c3a4bc3",
"assets/assets/achievement/explorer.png": "2a20c11d0a3952003c868a3d9858532a",
"assets/assets/achievement/Git-explorer.jpeg": "6bbf71ec9164199a83905b62a027c2d8",
"assets/assets/achievement/innovator.png": "ee53e2e400490c47431ebcf0830d7c5f",
"assets/assets/achievement/postman.png": "6093deca625ca8d93ad58bede49f797a",
"assets/assets/achievement/pull-expert.jpeg": "d20b1f6167d31190d31c387b6bc32377",
"assets/assets/achievement/states.png": "af691466315115212196ce6a8fb21755",
"assets/assets/achievement/summit-seeker.png": "5b22ea1e0fad7bf3ef4708941d544c13",
"assets/assets/achievement/trailblazer.png": "ce9c26a074f6dae7253625713219abe2",
"assets/assets/achievement/web3.png": "f740706f1d3251e6b7fcc6c4fcf96f51",
"assets/assets/gifs/hi.gif": "cad5918d86b6a7e83f1fb4acead70e4c",
"assets/assets/images/ai.png": "fb153901e51ebb2a6ef4cd99a6add6aa",
"assets/assets/images/ai_logo.png": "2c9cc6afa6cdc7d3e1b92d7df60a0286",
"assets/assets/images/android.svg": "a5edf188314ff37a4f513eaccb8d546b",
"assets/assets/images/back.jpg": "df57e02566f99d6e99d37dafe7de06e3",
"assets/assets/images/badge.png": "b29fbb42680688433dbc807adbe01ace",
"assets/assets/images/bg2.png": "1b58ff1747e8e789609a33f34036baef",
"assets/assets/images/chat.png": "4d3a24bf07af291d3ca69e5d74fcec8d",
"assets/assets/images/contactbird.png": "b6a228bf11bef86148f534047821bba9",
"assets/assets/images/dipak.png": "73cd0567b08db1b9d46260008ef9f7eb",
"assets/assets/images/git.png": "b0300cae08787d3a0ee3d5445bb23805",
"assets/assets/images/gssoc.png": "5d7e73a1ed555bf04012914d8803fbaf",
"assets/assets/images/img.png": "806dd9b0bed4fcab417a01ed8a119337",
"assets/assets/images/insta.png": "1eab3084742b20018e36348755407a6d",
"assets/assets/images/linkdin.png": "26f1e831c6c8633b98cf3b5b6cfcb7dd",
"assets/assets/images/merabazar.jpg": "ea559d3afdb2ec222e8cc0f0417b3ad8",
"assets/assets/images/website.svg": "eb7f68d101ed55ef94b1a819515a4781",
"assets/assets/images/whatsapp.png": "6636aa613c3a7ced329aeed6aabd323d",
"assets/assets/images/x.png": "70f97970125487df14477068ceac399d",
"assets/assets/images/youtube.png": "48e0b02dd613c829619a6369b6530548",
"assets/assets/lotties/load.json": "234d55159e53a5524f8c00d7f6fd29ad",
"assets/assets/lotties/net.json": "93be19a200d0f5696f94f926b9f8b83a",
"assets/assets/lotties/theme.json": "060680bed319441a225db87d9f64c7d3",
"assets/FontManifest.json": "2f2c96f1f36c74298837e5eee4453ddc",
"assets/fonts/MaterialIcons-Regular.otf": "111c2293c2e77229330b788a26432c59",
"assets/NOTICES": "687518f409f1b4e5e72bf81c2af44b7e",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "79c1216fd2398a391ee2d3fdbbfd8f09",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "b2703f18eee8303425a5342dba6958db",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "5b8d20acec3e57711717f61417c1be44",
"assets/packages/simple_icons/fonts/SimpleIcons.ttf": "90580190a5349ea2d3a73ccca4c41e4a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "6d61fbfe84f067dc45642cd5eee38b12",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "59db5a6adddedbd2ae549c1eeb1ae29b",
"/": "59db5a6adddedbd2ae549c1eeb1ae29b",
"main.dart.js": "b5dfcd0cf2fec3dc7411ae4018ac7690",
"manifest.json": "5a2738b063686b35960089dca4ac4434",
"version.json": "cc1fa9cce5af273c0909d105387fee89"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
