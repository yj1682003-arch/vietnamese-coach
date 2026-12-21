/* 第 6 階段首頁與課程入口（含文法與造句教室） */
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
          '<p class="muted">已收藏項目：' + favCount + ' ｜ 離線狀態：' + (navigator.onLine ? '線上（已快取 PWA）' : '離線模式') + '</p>' +
        '</div>' +
        '<div class="card">' +
          '<h2 class="card-title">快速開始</h2>' +
          '<div class="btn-row">' +
            '<a href="#review" class="btn">複習中心 (' + dueItems.length + ')</a>' +
            '<a href="#grammar" class="btn btn-secondary">文法造句</a>' +
            '<a href="#sentences" class="btn btn-outline">句型對話</a>' +
            '<a href="#listen" class="btn btn-outline">聽力錄音</a>' +
            '<a href="#words" class="btn btn-outline">核心單字</a>' +
          '</div>' +
        '</div>';
    });
  }

  function renderCourses(container) {
    VLC.setHeaderTitle('課程');
    var wordCount = (window.VLC_DATA.words || []).length;
    var sentCount = (window.VLC_DATA.sentences || []).length;
    var gramCount = (window.VLC_DATA.grammar || []).length;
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
      '</div>' +
      '<div class="card">' +
        '<h2 class="card-title">文法與造句教室</h2>' +
        '<p>共 ' + gramCount + ' 個單元：基本語序、人稱代名詞、肯定句、否定句、疑問句、時間表達、數量表達、常用助詞、常見句型、中文轉越南文造句。含重組、填空、中越互譯與句型替換。</p>' +
        '<a href="#grammar" class="btn btn-block">進入文法與造句教室</a>' +
      '</div>' +
      '<div class="card">' +
        '<h2 class="card-title">聽力與錄音跟讀</h2>' +
        '<p>支援「聽句選意」聽力測驗，以及使用手機麥克風進行「錄音跟讀」與本機即時回放比對。</p>' +
        '<a href="#listen" class="btn btn-block">進入聽力與錄音跟讀</a>' +
      '</div>';
  }

  VLC.registerRoute('home', renderHome);
  VLC.registerRoute('courses', renderCourses);
})();
