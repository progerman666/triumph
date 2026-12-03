/* ============================================================
   app.js — мелочи, которые нужны на каждом клиентском сайте:
   1) актуальный год в подвале
   2) цели в Яндекс.Метрике на клики «позвонить» и «WhatsApp»
   Ничего больше — сайт должен работать даже без этого файла.
   ============================================================ */
(function () {
  'use strict';

  // 1) Год в подвале
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2) Цели в Метрике. Работают только если счётчик подключён в index.html
  function reachGoal(goal) {
    if (typeof window.ym === 'function' && window.__YM_COUNTER_ID__) {
      window.ym(window.__YM_COUNTER_ID__, 'reachGoal', goal);
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var link = target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) {
      reachGoal('phone_click');
    } else if (href.indexOf('wa.me') !== -1) {
      reachGoal('whatsapp_click');
    } else if (href.indexOf('max.ru') !== -1) {
      reachGoal('max_click');
    } else if (href.indexOf('yandex.ru/maps') !== -1) {
      reachGoal('map_click');
    }
  });
})();
