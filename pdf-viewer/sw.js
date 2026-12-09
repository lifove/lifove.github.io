// 최소 서비스 워커: 설치 조건을 채우기 위한 용도.
// 개발 중 낡은 화면이 남지 않도록 캐시는 하지 않고 네트워크를 그대로 사용한다.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', () => {
  /* 기본 동작(네트워크) 사용 */
})
