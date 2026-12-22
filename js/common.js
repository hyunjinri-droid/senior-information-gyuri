/* 채널 링크는 사이트 푸터에만 표시합니다. */
document.addEventListener('DOMContentLoaded', function () {
  const footer = document.querySelector('.site-footer .container');
  if (!footer || footer.querySelector('a[href*="pf.kakao.com"]')) return;
  const line = document.createElement('p');
  line.style.marginTop = '.5rem';
  const link = document.createElement('a');
  link.href = 'https://pf.kakao.com/_wnuwX/friend';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = '카카오 채널';
  line.appendChild(link);
  footer.appendChild(line);
});

/* 오픈채팅 배너 클릭 측정 — 링크 주소는 변경하지 않습니다. */
document.addEventListener('click', function (event) {
  const link = event.target.closest('a[data-openchat-cta]');
  if (link && typeof gtag === 'function') {
    gtag('event', 'openchat_banner_click', { page_path: window.location.pathname });
  }
});

/* outbound_click 이벤트 — 외부 도메인 링크 전체 */
document.addEventListener('click', function (e) {
  const a = e.target.closest('a[href]');
  if (!a) return;
  try {
    const url = new URL(a.href, location.href);
    if (url.hostname && url.hostname !== location.hostname && typeof gtag === 'function') {
      gtag('event', 'outbound_click', {
        event_category: 'outbound',
        link_url: url.href,
        link_domain: url.hostname,
      });
    }
  } catch (_) {}
});

/* 햄버거 메뉴 토글 */
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  if (!nav) return;
  nav.classList.toggle('open');
}

/* 외부 클릭 시 닫기 */
document.addEventListener('click', function (e) {
  const nav = document.getElementById('mobileNav');
  const toggle = document.querySelector('.menu-toggle');
  if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target)) {
    nav.classList.remove('open');
  }
});
