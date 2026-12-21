/* 設定與「我的」頁面 */
(function() {
  'use strict';

  function renderSettings(container) {
    VLC.setHeaderTitle('我的與設定');
    var s = VLC.getSettings();
    var v = VLC.validateData();

    var catHtml = Object.keys(v.categoryCounts).map(function(k) {
      return '<li>' + VLC.escapeHtml(k) + '：' + v.categoryCounts[k] + ' 字</li>';
    }).join('');
    var sceneHtml = Object.keys(v.sceneCounts).map(function(k) {
      return '<li>' + VLC.escapeHtml(k) + '：' + v.sceneCounts[k] + ' 句</li>';
    }).join('');

    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">學習統計與資料</h2>' +
        '<div class="btn-row">' +
          '<a href="#stats" class="btn">查看學習統計</a>' +
          '<a href="#backup" class="btn btn-secondary">備份與還原</a>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">偏好設定</h2>' +
        '<div class="form-group">' +
          '<label for="set-rate">語音速度（目前：' + s.rate + '）</label>' +
          '<select id="set-rate">' +
            '<option value="0.7"' + (s.rate == 0.7 ? ' selected' : '') + '>較慢 (0.7)</option>' +
            '<option value="0.8"' + (s.rate == 0.8 ? ' selected' : '') + '>稍慢 (0.8)</option>' +
            '<option value="0.9"' + (s.rate == 0.9 ? ' selected' : '') + '>正常 (0.9)</option>' +
            '<option value="1.0"' + (s.rate == 1.0 ? ' selected' : '') + '>標準 (1.0)</option>' +
          '</select>' +
        '</div>' +

        '<div class="form-group">' +
          '<label for="set-goal">每日學習目標（題/張）</label>' +
          '<input id="set-goal" type="number" min="1" max="200" value="' + s.dailyGoal + '">' +
        '</div>' +

        '<div class="form-group">' +
          '<label for="set-accent">口音偏好</label>' +
          '<select id="set-accent">' +
            '<option value="south"' + (s.accent === 'south' ? ' selected' : '') + '>南部口音提示（南越）</option>' +
            '<option value="north"' + (s.accent === 'north' ? ' selected' : '') + '>北部口音提示（北越）</option>' +
          '</select>' +
          '<p class="muted">說明：目前系統語音（口音未保證）僅提供手機內建聲音；此選項只影響文字發音提示與未來補上的 MP3 音檔。</p>' +
        '</div>' +

        '<div class="form-group">' +
          '<label><input id="set-showzh" type="checkbox"' + (s.showZh ? ' checked' : '') + '> 預設顯示中文翻譯</label>' +
        '</div>' +

        '<button type="button" class="btn btn-block" id="btn-save-settings">儲存設定</button>' +
        '<div id="settings-msg"></div>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">語音測試</h2>' +
        '<p class="muted">狀態：' + (VLC.hasViVoice() ? '系統語音可用（口音未保證）' : '尚未偵測到越南語語音') + '</p>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn" id="btn-test-tts">播放測試（Xin chào）</button>' +
          '<button type="button" class="btn btn-outline" id="btn-test-tts-slow">慢速測試</button>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">教材資料檢查 (validateData)</h2>' +
        '<p>單字總數：<strong>' + v.wordCount + '</strong> ｜ 句子總數：<strong>' + v.sentenceCount + '</strong></p>' +
        '<p>重複 ID：' + (v.dupIds.length ? VLC.escapeHtml(v.dupIds.join(', ')) : '無 ✅') + '</p>' +
        '<p>缺少欄位：' + (v.missingFields.length ? VLC.escapeHtml(v.missingFields.join('; ')) : '無 ✅') + '</p>' +
        '<p><strong>單字分類數量：</strong></p><ul>' + (catHtml || '<li>無</li>') + '</ul>' +
        '<p><strong>句子情境數量：</strong></p><ul>' + (sceneHtml || '<li>無</li>') + '</ul>' +
      '</div>';

    document.getElementById('btn-save-settings').onclick = function() {
      var rate = parseFloat(document.getElementById('set-rate').value) || 0.9;
      var goal = Math.max(1, parseInt(document.getElementById('set-goal').value, 10) || 10);
      var accent = document.getElementById('set-accent').value;
      var showZh = document.getElementById('set-showzh').checked;
      VLC.saveSettings({ rate: rate, dailyGoal: goal, accent: accent, showZh: showZh }).then(function() {
        document.getElementById('settings-msg').innerHTML =
          '<div class="alert alert-ok">✅ 設定已儲存！</div>';
      });
    };

    document.getElementById('btn-test-tts').onclick = function() {
      VLC.speak('Xin chào', { slow: false });
    };
    document.getElementById('btn-test-tts-slow').onclick = function() {
      VLC.speak('Xin chào', { slow: true });
    };
  }

  VLC.registerRoute('settings', renderSettings);
})();
