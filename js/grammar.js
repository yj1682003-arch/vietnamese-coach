/* 文法與造句教室模組：10 單元、可播放例句、重組/填空/中越互譯/句型替換、複習引擎整合 */
(function() {
  'use strict';

  function normalizeVi(s) {
    return String(s || '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[.,!?？。，、]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderGrammar(container) {
    VLC.setHeaderTitle('文法與造句教室');
    var units = window.VLC_DATA.grammar || [];
    if (!units.length) {
      container.innerHTML = '<div class="alert alert-err">找不到文法教材資料。</div>';
      return;
    }

    var currentIdx = 0;

    function drawUnit() {
      var u = units[currentIdx];
      var exHtml = u.examples.map(function(ex, i) {
        return '<div class="word-example" style="margin-bottom:10px;">' +
          '<div style="font-size:20px; font-weight:700; color:#0b2e13;">' + (i + 1) + '. ' + VLC.escapeHtml(ex.vi) + '</div>' +
          '<div><strong>中文：</strong>' + VLC.escapeHtml(ex.zh) + '</div>' +
          '<div class="muted">' + VLC.escapeHtml(ex.note) + '</div>' +
          '<div class="btn-row" style="margin-top:8px;">' +
            '<button type="button" class="btn btn-secondary btn-g-play" data-vi="' + VLC.escapeHtml(ex.vi) + '">🔊 播放</button>' +
            '<button type="button" class="btn btn-outline btn-g-slow" data-vi="' + VLC.escapeHtml(ex.vi) + '">🐢 慢速</button>' +
          '</div>' +
        '</div>';
      }).join('');

      var shuffledTokens = u.exercises.reorder.tokens.slice().sort(function() { return Math.random() - 0.5; });

      container.innerHTML =
        '<div class="chip-row">' +
          units.map(function(item, i) {
            return '<button type="button" class="chip-btn' + (i === currentIdx ? ' active' : '') + '" data-idx="' + i + '">' +
              (i + 1) + '. ' + VLC.escapeHtml(item.title) +
            '</button>';
          }).join('') +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">單元 ' + (currentIdx + 1) + '：' + VLC.escapeHtml(u.title) + '</h2>' +
          '<p>' + VLC.escapeHtml(u.desc) + '</p>' +
          '<h3 style="margin:14px 0 8px 0;">可播放例句（共 ' + u.examples.length + ' 句）</h3>' +
          exHtml +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">1. 句子重組</h2>' +
          '<p class="muted">點擊詞彙組成正確句子：</p>' +
          '<div id="g-reorder-picked" class="word-example" style="min-height:48px; margin-bottom:10px;"></div>' +
          '<div class="btn-row" id="g-reorder-pool">' +
            shuffledTokens.map(function(tok) {
              return '<button type="button" class="btn btn-outline g-tok">' + VLC.escapeHtml(tok) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn" id="g-reorder-check">檢查重組</button>' +
            '<button type="button" class="btn btn-outline" id="g-reorder-reset">重選</button>' +
          '</div>' +
          '<div id="g-reorder-fb"></div>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">2. 填空練習</h2>' +
          '<p class="vi-text">' + VLC.escapeHtml(u.exercises.fill.template) + '</p>' +
          '<div class="form-group">' +
            '<input type="search" id="g-fill-input" placeholder="輸入缺少的越文詞彙...">' +
          '</div>' +
          '<button type="button" class="btn btn-block" id="g-fill-check">檢查填空</button>' +
          '<div id="g-fill-fb"></div>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">3. 中越互譯（支援多種正確答案）</h2>' +
          '<p><strong>中文：</strong>' + VLC.escapeHtml(u.exercises.translate.zh) + '</p>' +
          '<div class="form-group">' +
            '<input type="search" id="g-trans-input" placeholder="輸入越南文翻譯...">' +
          '</div>' +
          '<button type="button" class="btn btn-block" id="g-trans-check">比對翻譯</button>' +
          '<div id="g-trans-fb"></div>' +
        '</div>' +

        '<div class="card">' +
          '<h2 class="card-title">4. 句型替換</h2>' +
          '<p><strong>替換指示：</strong>' + VLC.escapeHtml(u.exercises.substitute.prompt) + '</p>' +
          '<div class="form-group">' +
            '<input type="search" id="g-sub-input" placeholder="輸入替換後的越南文句子...">' +
          '</div>' +
          '<button type="button" class="btn btn-block" id="g-sub-check">檢查替換</button>' +
          '<div id="g-sub-fb"></div>' +
        '</div>';

      container.querySelectorAll('.chip-btn').forEach(function(btn) {
        btn.onclick = function() {
          currentIdx = Number(btn.dataset.idx) || 0;
          drawUnit();
        };
      });
      container.querySelectorAll('.btn-g-play').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      container.querySelectorAll('.btn-g-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: true }); };
      });

      var picked = [];
      function drawPicked() {
        document.getElementById('g-reorder-picked').textContent = picked.join(' ');
      }
      container.querySelectorAll('.g-tok').forEach(function(btn) {
        btn.onclick = function() {
          picked.push(btn.textContent);
          btn.disabled = true;
          drawPicked();
        };
      });
      document.getElementById('g-reorder-reset').onclick = function() {
        picked = [];
        drawPicked();
        container.querySelectorAll('.g-tok').forEach(function(btn) { btn.disabled = false; });
        document.getElementById('g-reorder-fb').innerHTML = '';
      };
      document.getElementById('g-reorder-check').onclick = function() {
        var ex = u.exercises.reorder;
        var ok = normalizeVi(picked.join(' ')) === normalizeVi(ex.answer);
        VLC.recordAnswer(ex.id, ok, 'grammar_reorder');
        document.getElementById('g-reorder-fb').innerHTML = ok
          ? '<div class="alert alert-ok">✅ 正確！' + VLC.escapeHtml(ex.answer) + '</div>'
          : '<div class="alert alert-err">❌ 尚未正確。參考答案：<strong>' + VLC.escapeHtml(ex.answer) + '</strong><div class="muted" style="margin-top:4px;">原因：' + VLC.escapeHtml(ex.explain) + '</div></div>';
      };

      document.getElementById('g-fill-check').onclick = function() {
        var ex = u.exercises.fill;
        var val = document.getElementById('g-fill-input').value;
        var ok = normalizeVi(val) === normalizeVi(ex.answer);
        VLC.recordAnswer(ex.id, ok, 'grammar_fill');
        document.getElementById('g-fill-fb').innerHTML = ok
          ? '<div class="alert alert-ok">✅ 正確！答案：' + VLC.escapeHtml(ex.answer) + '</div>'
          : '<div class="alert alert-err">❌ 尚未正確。正確答案：<strong>' + VLC.escapeHtml(ex.answer) + '</strong><div class="muted" style="margin-top:4px;">原因：' + VLC.escapeHtml(ex.explain) + '</div></div>';
      };

      document.getElementById('g-trans-check').onclick = function() {
        var ex = u.exercises.translate;
        var val = document.getElementById('g-trans-input').value;
        var normVal = normalizeVi(val);
        var matched = ex.accepted.some(function(a) { return normalizeVi(a) === normVal; });
        var accText = ex.accepted.join(' ／ ');
        if (matched) {
          VLC.recordAnswer(ex.id, true, 'grammar_translate');
          document.getElementById('g-trans-fb').innerHTML =
            '<div class="alert alert-ok">✅ 符合可接受答案！可接受寫法：' + VLC.escapeHtml(accText) + '</div>';
        } else {
          document.getElementById('g-trans-fb').innerHTML =
            '<div class="alert alert-warn">' +
              '<strong>未完全比對到預設寫法，請自行判斷是否達意：</strong>' +
              '<div style="margin-top:6px;">可接受答案：<strong>' + VLC.escapeHtml(accText) + '</strong></div>' +
              '<div class="muted" style="margin-top:4px;">說明：' + VLC.escapeHtml(ex.explain) + '</div>' +
              '<div class="btn-row">' +
                '<button type="button" class="btn" id="g-trans-self-ok">我認為正確（寫入答對）</button>' +
                '<button type="button" class="btn btn-outline" id="g-trans-self-err">確實有誤（寫入複習）</button>' +
              '</div>' +
            '</div>';
          document.getElementById('g-trans-self-ok').onclick = function() {
            VLC.recordAnswer(ex.id, true, 'grammar_translate');
            document.getElementById('g-trans-fb').innerHTML = '<div class="alert alert-ok">✅ 已記錄為答對。</div>';
          };
          document.getElementById('g-trans-self-err').onclick = function() {
            VLC.recordAnswer(ex.id, false, 'grammar_translate');
            document.getElementById('g-trans-fb').innerHTML = '<div class="alert alert-err">❌ 已列入複習。原因：' + VLC.escapeHtml(ex.explain) + '</div>';
          };
        }
      };

      document.getElementById('g-sub-check').onclick = function() {
        var ex = u.exercises.substitute;
        var val = document.getElementById('g-sub-input').value;
        var ok = normalizeVi(val) === normalizeVi(ex.answer);
        VLC.recordAnswer(ex.id, ok, 'grammar_substitute');
        document.getElementById('g-sub-fb').innerHTML = ok
          ? '<div class="alert alert-ok">✅ 正確！' + VLC.escapeHtml(ex.answer) + '</div>'
          : '<div class="alert alert-err">❌ 尚未正確。參考答案：<strong>' + VLC.escapeHtml(ex.answer) + '</strong><div class="muted" style="margin-top:4px;">原因：' + VLC.escapeHtml(ex.explain) + '</div></div>';
      };
    }

    drawUnit();
  }

  VLC.registerRoute('grammar', renderGrammar);
})();
