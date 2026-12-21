/* 第 2 階段首頁與課程入口 */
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

  function renderCourses(container) {
    VLC.setHeaderTitle('課程');
    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">階段 2：字母與六聲調</h2>' +
        '<p>29 個字母、14 組常見組合音、ma 系列六聲調比較，以及聽辨與字母測驗。</p>' +
        '<a href="#letters" class="btn btn-block">進入字母與六聲調</a>' +
      '</div>';
  }

  function renderReviewPlaceholder(container) {
    VLC.setHeaderTitle('複習');
    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">複習中心</h2>' +
        '<p class="muted">聲調聽辨與字母測驗結果已寫入 IndexedDB 複習引擎；完整複習清單將於第 5 階段開放。</p>' +
      '</div>';
  }

  VLC.registerRoute('home', renderHome);
  VLC.registerRoute('courses', renderCourses);
  VLC.registerRoute('review', renderReviewPlaceholder);
})();
