/* 第 1 階段首頁與未完成分頁佔位 */
(function() {
  'use strict';

  function renderHome(container) {
    VLC.setHeaderTitle('我的越南語自學教練');
    var settings = VLC.getSettings();
    var today = VLC.todayStr();

    Promise.all([VLC.idbGetAll('history'), VLC.getDueItems()]).then(function(res) {
      var history = res[0] || [];
      var dueItems = res[1] || [];
      var todayCount = history.filter(function(h) { return h.date === today; }).length;
      var goal = Number(settings.dailyGoal) || 10;
      var pct = Math.min(100, Math.round((todayCount / goal) * 100));

      container.innerHTML =
        '<div class="card">' +
          '<h2 class="card-title">今日學習進度</h2>' +
          '<div class="stat-grid">' +
            '<div class="stat-box"><div class="stat-num">' + goal + '</div><div class="stat-label">今日目標</div></div>' +
            '<div class="stat-box"><div class="stat-num">' + todayCount + '</div><div class="stat-label">今日進度</div></div>' +
            '<div class="stat-box"><div class="stat-num">' + dueItems.length + '</div><div class="stat-label">複習任務數</div></div>' +
          '</div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<p class="muted">語音狀態：' + (VLC.hasViVoice() ? '系統語音（口音未保證）' : '尚未偵測到越南語語音') + '</p>' +
        '</div>';
    });
  }

  function renderPlaceholder(title, desc) {
    return function(container) {
      VLC.setHeaderTitle(title);
      container.innerHTML =
        '<div class="card">' +
          '<h2 class="card-title">' + VLC.escapeHtml(title) + '</h2>' +
          '<p class="muted">' + VLC.escapeHtml(desc) + '</p>' +
        '</div>';
    };
  }

  VLC.registerRoute('home', renderHome);
  VLC.registerRoute('courses', renderPlaceholder('課程', '第 1 階段尚未開放課程內容，請先完成語音與設定驗收。'));
  VLC.registerRoute('review', renderPlaceholder('複習', '第 1 階段尚未開放複習清單，複習任務數已由 IndexedDB 真實計算。'));
})();
