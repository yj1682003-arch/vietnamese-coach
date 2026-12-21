/* 聽力與錄音跟讀模組：聽句選意測驗、麥克風錄音跟讀（MediaRecorder）與本機回放 */
(function() {
  'use strict';

  function renderListenSpeak(container) {
    VLC.setHeaderTitle('聽力與錄音跟讀');
    var mode = 'listen';
    var mediaRecorder = null;
    var chunks = [];
    var currentBlobUrl = null;
    var streamRef = null;

    function stopStream() {
      if (streamRef) {
        streamRef.getTracks().forEach(function(t) { t.stop(); });
        streamRef = null;
      }
    }

    function renderShell() {
      container.innerHTML =
        '<div class="btn-row" style="margin-top:0; margin-bottom:12px;">' +
          '<button type="button" class="btn' + (mode === 'listen' ? '' : ' btn-outline') + '" id="ls-tab-listen">🎧 聽力測驗</button>' +
          '<button type="button" class="btn' + (mode === 'speak' ? '' : ' btn-outline') + '" id="ls-tab-speak">🎙️ 錄音跟讀</button>' +
        '</div>' +
        '<div id="ls-view"></div>';

      document.getElementById('ls-tab-listen').onclick = function() {
        stopStream();
        mode = 'listen';
        renderShell();
      };
      document.getElementById('ls-tab-speak').onclick = function() {
        mode = 'speak';
        renderShell();
      };

      var view = document.getElementById('ls-view');
      if (mode === 'listen') renderListenQuiz(view);
      else renderShadowing(view);
    }

    function renderListenQuiz(view) {
      var sentences = window.VLC_DATA.sentences || [];
      if (sentences.length < 4) {
        view.innerHTML = '<div class="alert alert-err">句型資料不足，無法進行聽力測驗。</div>';
        return;
      }
      var total = Math.min(10, sentences.length);
      var qIdx = 0;
      var score = 0;

      function nextQ() {
        if (qIdx >= total) {
          view.innerHTML =
            '<div class="card">' +
              '<h2 class="card-title">聽力測驗完成</h2>' +
              '<div class="vi-large">' + score + ' / ' + total + '</div>' +
              '<p class="muted">已將作答結果寫入 IndexedDB 複習引擎。</p>' +
              '<button type="button" class="btn btn-block" id="ls-retry">再測一回</button>' +
            '</div>';
          document.getElementById('ls-retry').onclick = function() { renderListenQuiz(view); };
          return;
        }

        var target = sentences[Math.floor(Math.random() * sentences.length)];
        var opts = [target];
        while (opts.length < 4) {
          var cand = sentences[Math.floor(Math.random() * sentences.length)];
          if (!opts.some(function(o) { return o.id === cand.id; })) opts.push(cand);
        }
        opts.sort(function() { return Math.random() - 0.5; });

        view.innerHTML =
          '<div class="card">' +
            '<p class="muted">聽力測驗：第 ' + (qIdx + 1) + ' / ' + total + ' 題（先聽音檔，再選正確中文意思）</p>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn" id="lq-audio-play">🔊 播放題目</button>' +
              '<button type="button" class="btn btn-outline" id="lq-audio-slow">🐢 慢速播放</button>' +
            '</div>' +
            '<div style="margin-top:14px;">' +
              opts.map(function(o) {
                return '<button type="button" class="btn btn-outline btn-block ls-opt" data-id="' + o.id + '">' +
                  VLC.escapeHtml(o.zh) +
                '</button>';
              }).join('') +
            '</div>' +
            '<div id="ls-fb"></div>' +
          '</div>';

        document.getElementById('lq-audio-play').onclick = function() { VLC.speak(target.vi, { slow: false }); };
        document.getElementById('lq-audio-slow').onclick = function() { VLC.speak(target.vi, { slow: true }); };
        VLC.speak(target.vi, { slow: false });

        view.querySelectorAll('.ls-opt').forEach(function(btn) {
          btn.onclick = function() {
            var ok = btn.dataset.id === target.id;
            if (ok) score += 1;
            VLC.recordAnswer(target.id, ok, 'listening_quiz');
            view.querySelectorAll('.ls-opt').forEach(function(b) { b.disabled = true; });
            document.getElementById('ls-fb').innerHTML =
              '<div class="alert ' + (ok ? 'alert-ok' : 'alert-err') + '">' +
                (ok ? '✅ 答對了！' : '❌ 答錯了，已列入複習。') +
                '<div style="margin-top:6px;"><strong>原文：</strong>' + VLC.escapeHtml(target.vi) + '</div>' +
                '<div><strong>中文：</strong>' + VLC.escapeHtml(target.zh) + '</div>' +
              '</div>' +
              '<button type="button" class="btn btn-block" id="ls-next">下一題</button>';
            document.getElementById('ls-next').onclick = function() { qIdx += 1; nextQ(); };
          };
        });
      }

      nextQ();
    }

    function renderShadowing(view) {
      var sentences = window.VLC_DATA.sentences || [];
      if (!sentences.length) {
        view.innerHTML = '<div class="alert alert-err">找不到句型資料。</div>';
        return;
      }
      var idx = 0;

      function drawCard() {
        var s = sentences[idx];
        var supported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
        view.innerHTML =
          '<div class="card">' +
            '<p class="muted">錄音跟讀：第 ' + (idx + 1) + ' / ' + sentences.length + ' 句（' + VLC.escapeHtml(s.cat) + '）</p>' +
            '<div class="vi-large" style="font-size:24px;">' + VLC.escapeHtml(s.vi) + '</div>' +
            '<p style="text-align:center;">' + VLC.escapeHtml(s.zh) + '</p>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn btn-secondary" id="sh-play">🔊 示範發音</button>' +
              '<button type="button" class="btn btn-outline" id="sh-slow">🐢 慢速示範</button>' +
            '</div>' +
            (supported
              ? '<div class="btn-row" style="margin-top:12px;">' +
                  '<button type="button" class="btn" id="sh-rec-start">🎙️ 開始錄音</button>' +
                  '<button type="button" class="btn btn-outline" id="sh-rec-stop" disabled>⏹ 停止錄音</button>' +
                '</div>' +
                '<div id="sh-rec-status" class="muted" style="margin-top:8px;">錄音僅暫存於本機記憶體供立即回放比對，不會上傳。</div>' +
                '<div id="sh-audio-wrap" style="margin-top:10px;"></div>'
              : '<div class="alert alert-warn" style="margin-top:12px;">目前瀏覽器不支援麥克風錄音（MediaRecorder），請改用 HTTPS 網站與新版 Chrome。</div>'
            ) +
            '<div class="btn-row" style="margin-top:14px;">' +
              '<button type="button" class="btn btn-outline" id="sh-prev">⬅ 上一句</button>' +
              '<button type="button" class="btn btn-outline" id="sh-next">下一句 ➡</button>' +
            '</div>' +
          '</div>';

        document.getElementById('sh-play').onclick = function() { VLC.speak(s.vi, { slow: false }); };
        document.getElementById('sh-slow').onclick = function() { VLC.speak(s.vi, { slow: true }); };
        document.getElementById('sh-prev').onclick = function() {
          stopStream();
          idx = (idx - 1 + sentences.length) % sentences.length;
          drawCard();
        };
        document.getElementById('sh-next').onclick = function() {
          stopStream();
          idx = (idx + 1) % sentences.length;
          drawCard();
        };

        if (supported) {
          var btnStart = document.getElementById('sh-rec-start');
          var btnStop = document.getElementById('sh-rec-stop');
          var statusEl = document.getElementById('sh-rec-status');
          var audioWrap = document.getElementById('sh-audio-wrap');

          btnStart.onclick = function() {
            navigator.mediaDevices.getUserMedia({ audio: true }).then(function(stream) {
              streamRef = stream;
              chunks = [];
              mediaRecorder = new MediaRecorder(stream);
              mediaRecorder.ondataavailable = function(e) {
                if (e.data && e.data.size > 0) chunks.push(e.data);
              };
              mediaRecorder.onstop = function() {
                var blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'audio/webm' });
                if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
                currentBlobUrl = URL.createObjectURL(blob);
                audioWrap.innerHTML = '<audio controls src="' + currentBlobUrl + '" style="width:100%;"></audio>';
                statusEl.textContent = '✅ 錄音完成，請按播放聽自己的發音！';
                stopStream();
              };
              mediaRecorder.start();
              btnStart.disabled = true;
              btnStop.disabled = false;
              statusEl.textContent = '🔴 錄音中... 請跟著唸出越南文句子';
            }).catch(function(err) {
              statusEl.textContent = '❌ 無法取得麥克風權限：' + (err && err.message ? err.message : '請確認瀏覽器授權');
            });
          };

          btnStop.onclick = function() {
            if (mediaRecorder && mediaRecorder.state === 'recording') {
              mediaRecorder.stop();
            }
            btnStart.disabled = false;
            btnStop.disabled = true;
          };
        }
      }

      drawCard();
    }

    renderShell();
  }

  VLC.registerRoute('listen', renderListenSpeak);
})();
