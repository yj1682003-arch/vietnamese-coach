/* 第 5 階段設定頁（含學習設定、語音測試、JSON 備份與還原） */
(function() {
  'use strict';

  function renderSettings(container) {
    VLC.setHeaderTitle('我的與設定');
    var s = VLC.getSettings();

    container.innerHTML =
      '<div class="card">' +
        '<h2 class="card-title">學習設定</h2>' +
        '<div class="form-group">' +
          '<label for="set-rate">語速</label>' +
          '<select id="set-rate">' +
            '<option value="0.7"' + (Number(s.rate) === 0.7 ? ' selected' : '') + '>較慢 (0.7)</option>' +
            '<option value="0.8"' + (Number(s.rate) === 0.8 ? ' selected' : '') + '>稍慢 (0.8)</option>' +
            '<option value="0.9"' + (Number(s.rate) === 0.9 ? ' selected' : '') + '>正常 (0.9)</option>' +
            '<option value="1.0"' + (Number(s.rate) === 1.0 ? ' selected' : '') + '>標準 (1.0)</option>' +
          '</select>' +
        '</div>' +

        '<div class="form-group">' +
          '<label for="set-showzh"><input id="set-showzh" type="checkbox"' + (s.showZh ? ' checked' : '') + '> 是否顯示中文</label>' +
        '</div>' +

        '<div class="form-group">' +
          '<label for="set-goal">每日目標</label>' +
          '<input id="set-goal" type="number" min="1" max="200" value="' + Number(s.dailyGoal || 10) + '">' +
        '</div>' +

        '<div class="form-group">' +
          '<label for="set-accent">口音偏好</label>' +
          '<select id="set-accent">' +
            '<option value="south"' + (s.accent === 'south' ? ' selected' : '') + '>南部口音</option>' +
            '<option value="north"' + (s.accent === 'north' ? ' selected' : '') + '>北部口音</option>' +
          '</select>' +
          '<p class="muted">說明：目前只影響文字發音提示與未來音檔；系統語音（口音未保證）不會自動切換南北越口音。</p>' +
        '</div>' +

        '<button type="button" class="btn btn-block" id="btn-save-settings">儲存設定</button>' +
        '<div id="settings-msg"></div>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">語音測試</h2>' +
        '<p class="muted">狀態：' + (VLC.hasViVoice() ? '系統語音（口音未保證）' : '尚未偵測到越南語語音') + '</p>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn" id="btn-test-tts">測試語音（Xin chào）</button>' +
          '<button type="button" class="btn btn-outline" id="btn-test-tts-slow">慢速測試</button>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h2 class="card-title">資料備份與還原（JSON）</h2>' +
        '<p class="muted">可將 IndexedDB 中的學習進度、作答紀錄、收藏與設定匯出為 JSON 檔保存，換手機或清除快取時可隨時還原。</p>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn" id="btn-export-json">匯出備份檔</button>' +
          '<button type="button" class="btn btn-outline" id="btn-import-trigger">匯入還原</button>' +
        '</div>' +
        '<input type="file" id="import-json-file" accept=".json,application/json" style="display:none;">' +
        '<div id="backup-msg"></div>' +
      '</div>';

    document.getElementById('btn-save-settings').onclick = function() {
      var rate = parseFloat(document.getElementById('set-rate').value) || 0.9;
      var showZh = document.getElementById('set-showzh').checked;
      var dailyGoal = Math.max(1, parseInt(document.getElementById('set-goal').value, 10) || 10);
      var accent = document.getElementById('set-accent').value;

      VLC.saveSettings({
        rate: rate,
        showZh: showZh,
        dailyGoal: dailyGoal,
        accent: accent
      }).then(function() {
        document.getElementById('settings-msg').innerHTML =
          '<div class="alert alert-ok">✅ 設定已儲存。</div>';
      });
    };

    document.getElementById('btn-test-tts').onclick = function() {
      VLC.speak('Xin chào', { slow: false });
    };
    document.getElementById('btn-test-tts-slow').onclick = function() {
      VLC.speak('Xin chào', { slow: true });
    };

    document.getElementById('btn-export-json').onclick = function() {
      VLC.exportAllData().then(function(data) {
        var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'vlc_backup_' + VLC.todayStr() + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        document.getElementById('backup-msg').innerHTML =
          '<div class="alert alert-ok">✅ 已匯出備份檔（含 ' + data.progress.length + ' 筆進度與 ' + data.history.length + ' 筆紀錄）。</div>';
      }).catch(function(err) {
        document.getElementById('backup-msg').innerHTML =
          '<div class="alert alert-err">❌ 匯出失敗：' + VLC.escapeHtml(err && err.message) + '</div>';
      });
    };

    var fileInput = document.getElementById('import-json-file');
    document.getElementById('btn-import-trigger').onclick = function() {
      fileInput.value = '';
      fileInput.click();
    };
    fileInput.onchange = function(e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function() {
        try {
          var parsed = JSON.parse(String(reader.result || '{}'));
          VLC.importAllData(parsed).then(function() {
            document.getElementById('backup-msg').innerHTML =
              '<div class="alert alert-ok">✅ 備份已成功還原！正在重新載入設定…</div>';
            setTimeout(function() { renderSettings(container); }, 600);
          }).catch(function(err) {
            document.getElementById('backup-msg').innerHTML =
              '<div class="alert alert-err">❌ 還原失敗：' + VLC.escapeHtml(err && err.message) + '</div>';
          });
        } catch (err) {
          document.getElementById('backup-msg').innerHTML =
            '<div class="alert alert-err">❌ JSON 格式無效：' + VLC.escapeHtml(err && err.message) + '</div>';
        }
      };
      reader.readAsText(file, 'utf-8');
    };
  }

  VLC.registerRoute('settings', renderSettings);
})();
