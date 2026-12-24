// 官網瀏覽統計（Google Analytics 4）。三個頁面共用這一支。
// GA_ID 是公開的評估 ID（G- 開頭），不是密碼；留空就完全不統計。
const GA_ID = 'G-LC2M41Y7WR';

(function () {
  // 只統計正式網站，本機預覽不算
  if (!GA_ID || location.hostname !== 'lai9436.github.io') return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  // 不用於廣告追蹤
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  // 記錄「打電話」「加 LINE」被按幾次（只記次數，不記 LINE 訊息內容）
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.protocol === 'tel:') gtag('event', 'call_click');
    else if (a.hostname === 'line.me') gtag('event', 'line_click');
  });
})();
