// 최소 서비스 워커: 설치 조건을 채우고, 다른 앱에서 "공유"로 보낸 PDF를 받는다.
// 개발 중 낡은 화면이 남지 않도록 일반 요청은 캐시하지 않고 네트워크를 그대로 사용한다.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

const SHARE_CACHE = 'shared-pdf'
const SHARE_PATH = 'share-target/'

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  // 파일 앱·드라이브 등에서 공유한 PDF(POST)를 받아 임시로 보관하고, 앱 화면으로 넘긴다
  if (event.request.method === 'POST' && url.pathname.endsWith('/' + SHARE_PATH)) {
    event.respondWith(
      (async () => {
        try {
          const form = await event.request.formData()
          const file = form.get('file')
          // 파일이 없고 링크(텍스트)만 왔으면 링크를 앱에 넘긴다 (예: 카카오톡·브라우저에서 공유한 드라이브 링크)
          if (!file || typeof file === 'string') {
            const text = [form.get('url'), form.get('text'), form.get('title')]
              .filter((v) => typeof v === 'string')
              .join(' ')
            if (text.trim()) {
              return Response.redirect(
                self.registration.scope + '?sharedLink=' + encodeURIComponent(text),
                303,
              )
            }
          }
          if (file && typeof file !== 'string') {
            const cache = await caches.open(SHARE_CACHE)
            await cache.put(
              'shared.pdf',
              new Response(file, {
                headers: {
                  'Content-Type': 'application/pdf',
                  'X-File-Name': encodeURIComponent(file.name || 'shared.pdf'),
                },
              }),
            )
          }
        } catch {
          /* 받기에 실패해도 앱은 열어 준다 */
        }
        return Response.redirect(self.registration.scope + '?shared=1', 303)
      })(),
    )
  }
  // 그 밖의 요청은 기본 동작(네트워크) 사용
})
