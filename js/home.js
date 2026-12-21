/* 首頁與課程入口模組 */
(function() {
  'use strict';

  function renderHome(container) {
    VLC.setHeaderTitle('我的越南語自學教練');
    var settings = VLC.getSettings();
    var today = VLC.todayStr();

    Promise.all([VLC.getAllHistory(), VLC.getDueItems(), VLC.getAllProgress()]).then(function(res) {
      var history = res[0];
      var dueItems = res[1];
      var todayCount = history.filter(function(h) { return h.date === today; }).length;
      var goal = Number(settings.dailyGoal) || 10;
      var pct = Math.min(100, Math.round((todayCount / goal) * 100));

      container.innerHTML =
        '<div class="card">' +
          '<h2 class="card-title">今日學習進度</h2>' +
          '<div class="stat-grid">' +
            '<div class="stat-box"><div class="stat-num">' + goal + '</div><div class="stat-label">今日目標</div></div>' +
            '<div class="stat-box"><div class="stat-num">' + todayCount + '</div><div class="stat-label">今日完成</div></div>' +
            '<div class="stat-box"><div class="stat-num">' + dueItems.length + '</div><div class="stat-label">待複習數</div></div>' +
          '</div>' +
          '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '<p class="muted">語音狀態：' + (VLC.hasViVoice() ? '系統語音可用（口音未保證）' : '尚未偵測到越南語系統語音') + '</p>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">快速開始</h2>' +
          '<a href="#courses" class="btn btn-block">進入課程中心</a>' +
          '<a href="#review" class="btn btn-secondary btn-block">開始今日複習（' + dueItems.length + ' 題到期）</a>' +
          '<a href="#speaking" class="btn btn-outline btn-block">口說跟讀與錄音</a>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">小提醒</h2>' +
          '<p class="muted">本程式採離線運作，所有學習紀錄僅保存在這支手機的瀏覽器內。建議定期到「我的 → 備份與還原」匯出 JSON 備份。</p>' +
        '</div>';
    });
  }

  function renderCourses(container) {
    VLC.setHeaderTitle('課程中心');
    var wordCount = (window.VLC_DATA.words || []).length;
    var sentenceCount = (window.VLC_DATA.sentences || []).length;

    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">階段 1：發音基礎</h2>' +
        '<p>29 個字母、組合子音、雙母音、六聲調比較與聽辨測驗。</p>' +
        '<a href="#letters" class="btn btn-block">開啟字母與聲調</a>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">階段 2：生活單字</h2>' +
        '<p>目前收錄 ' + wordCount + ' 個單字（數字、時間與日期），含單字卡與測驗。</p>' +
        '<a href="#words" class="btn btn-block">開啟單字中心</a>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">階段 3：實用句型與會話</h2>' +
        '<p>目前收錄 ' + sentenceCount + ' 句（打招呼、自我介紹、認識新朋友、家庭與生活）。</p>' +
        '<a href="#sentences" class="btn btn-block">開啟會話練習</a>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">階段 4：綜合聽說</h2>' +
        '<p>聽力填空（含聲調輔助鍵盤）與麥克風跟讀自我比對。</p>' +
        '<div class="btn-row">' +
          '<a href="#listening" class="btn">聽力練習</a>' +
          '<a href="#speaking" class="btn btn-secondary">口說跟讀</a>' +
        '</div>' +
      '</div>';
  }

  VLC.registerRoute('home', renderHome);
  VLC.registerRoute('courses', renderCourses);
})();
