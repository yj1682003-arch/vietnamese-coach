/* 第 4 階段首頁與課程入口 */
(function() {
  'use strict';

  function renderHome(container) {
    VLC.setHeaderTitle('我的越南語自學教練');
    var settings = VLC.getSettings();
    var today = VLC.todayStr();

    Promise.all([VLC.idbGetAll('history'), VLC.getDueItems(), VLC.idbGetAll('progress')]).then(function(res) {
      var history = res[0] || [];
      var dueItems = res[1] || [];
      var progress = res[2] || [];
      var todayCount = history.filter(function(h) { return h.date === today; }).length;
      var favCount = progress.filter(function(p) { return p.favorite; }).length;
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
          '<p class="muted">已收藏項目：' + favCount + ' ｜ 語音狀態：' + (VLC.hasViVoice() ? '系統語音（口音未保證）' : '尚未偵測到越南語語音') + '</p>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">快速開始</h2>' +
          '<div class="btn-row">' +
            '<a href="#sentences" class="btn">句型與對話</a>' +
            '<a href="#words" class="btn btn-outline">核心單字</a>' +
            '<a href="#letters" class="btn btn-outline">字母聲調</a>' +
          '</div>' +
        '</div>';
    });
  }

  function renderCourses(container) {
    VLC.setHeaderTitle('課程');
    var wordCount = (window.VLC_DATA.words || []).length;
    var sentCount = (window.VLC_DATA.sentences || []).length;
    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">階段 2：字母與六聲調</h2>' +
        '<p>29 個字母、14 組常見組合音、ma 系列六聲調比較，以及聽辨與字母測驗。</p>' +
        '<a href="#letters" class="btn btn-block">進入字母與六聲調</a>' +
      '</div>' +
      '<div class="card">' +
        '<h2 class="card-title">階段 3：核心單字與分類瀏覽</h2>' +
        '<p>收錄 ' + wordCount + ' 個高頻生活單字，支援分類篩選、收藏、發音提示與單字測驗。</p>' +
        '<a href="#words" class="btn btn-block">進入核心單字</a>' +
      '</div>' +
      '<div class="card">' +
        '<h2 class="card-title">階段 4：句型與情境對話</h2>' +
        '<p>收錄 ' + sentCount + ' 組實用生活句型與情境對話，支援分類瀏覽、隱藏中文跟讀、收藏與逐句慢速播放。</p>' +
        '<a href="#sentences" class="btn btn-block">進入句型與情境對話</a>' +
      '</div>';
  }

  function renderReviewPlaceholder(container) {
    VLC.setHeaderTitle('複習');
    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">複習中心</h2>' +
        '<p class="muted">聲調聽辨、字母測驗與單字測驗結果已寫入 IndexedDB 複習引擎；完整複習清單將於後續階段開放。</p>' +
      '</div>';
  }

  VLC.registerRoute('home', renderHome);
  VLC.registerRoute('courses', renderCourses);
  VLC.registerRoute('review', renderReviewPlaceholder);
})();
