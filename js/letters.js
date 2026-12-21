/* 第 2 階段：字母、組合音、六聲調、聲調聽辨與字母測驗 */
(function() {
  'use strict';

  function renderLetters(container) {
    VLC.setHeaderTitle('字母與六聲調');
    var data = window.VLC_DATA.letters;
    if (!data) {
      container.innerHTML = '<div class="alert alert-err">找不到字母教材資料。</div>';
      return;
    }

    container.innerHTML =
      '<div class="alert alert-warn">' +
        '<strong>發音與口音說明：</strong>系統語音念單一字母容易念錯，點擊播放會<strong>改念例字</strong>；' +
        '南部口語中 <strong>hỏi (̉)</strong> 與 <strong>ngã (˜)</strong> 通常不分；' +
        '<strong>d、gi、v</strong> 等字母南北讀法不同。' +
      '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn" id="tab-vowels">母音</button>' +
        '<button type="button" class="btn btn-outline" id="tab-cons">子音</button>' +
        '<button type="button" class="btn btn-outline" id="tab-combos">組合音</button>' +
        '<button type="button" class="btn btn-outline" id="tab-tones">六聲調</button>' +
      '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-secondary" id="tab-tone-quiz">聲調聽辨 (10題)</button>' +
        '<button type="button" class="btn btn-secondary" id="tab-letter-quiz">字母測驗 (10題)</button>' +
      '</div>' +
      '<div id="letters-view" style="margin-top:16px;"></div>';

    var view = document.getElementById('letters-view');
    var tabButtons = [
      'tab-vowels', 'tab-cons', 'tab-combos',
      'tab-tones', 'tab-tone-quiz', 'tab-letter-quiz'
    ];

    function setActiveTab(activeId) {
      tabButtons.forEach(function(id) {
        var btn = document.getElementById(id);
        if (!btn) return;
        if (id === activeId) {
          btn.classList.remove('btn-outline');
          btn.classList.remove('btn-secondary');
          btn.classList.add('btn');
        } else if (id === 'tab-tone-quiz' || id === 'tab-letter-quiz') {
          btn.classList.remove('btn');
          btn.classList.add('btn-secondary');
        } else {
          btn.classList.remove('btn');
          btn.classList.add('btn-outline');
        }
      });
    }

    function showLetters(filterType, activeId) {
      setActiveTab(activeId);
      var list = data.letters.filter(function(x) { return x.type === filterType; });
      view.innerHTML =
        '<div class="card"><p class="muted">' + filterType + '共 ' + list.length + ' 個（點擊卡片播放例字並查看說明）</p></div>' +
        '<div class="letter-grid">' +
          list.map(function(x) {
            return '<button type="button" class="letter-chip" data-id="' + x.id + '">' +
              '<span>' + VLC.escapeHtml(x.ch) + '</span>' +
              '<small>' + VLC.escapeHtml(x.example_vi) + '</small>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="letter-detail" style="margin-top:14px;"></div>';

      view.querySelectorAll('.letter-chip').forEach(function(btn) {
        btn.onclick = function() {
          view.querySelectorAll('.letter-chip').forEach(function(c) { c.classList.remove('active'); });
          btn.classList.add('active');
          var item = list.find(function(x) { return x.id === btn.dataset.id; });
          if (!item) return;
          VLC.speak(item.example_vi, { slow: false });
          document.getElementById('letter-detail').innerHTML =
            '<div class="card">' +
              '<div class="vi-large">' + VLC.escapeHtml(item.ch) + ' → ' + VLC.escapeHtml(item.example_vi) + '</div>' +
              '<p><strong>類型：</strong>' + VLC.escapeHtml(item.type) + ' ｜ <strong>字母名稱：</strong>' + VLC.escapeHtml(item.name) + '</p>' +
              '<p><strong>常見讀音：</strong>' + VLC.escapeHtml(item.sound) + '</p>' +
              '<p><strong>例字中文：</strong>' + VLC.escapeHtml(item.example_zh) + '</p>' +
              (item.note ? '<p class="badge badge-warn">' + VLC.escapeHtml(item.note) + '</p>' : '') +
              '<div class="btn-row">' +
                '<button type="button" class="btn" id="btn-ex-normal">🔊 正常念例字</button>' +
                '<button type="button" class="btn btn-outline" id="btn-ex-slow">🐢 慢速念例字</button>' +
              '</div>' +
            '</div>';
          document.getElementById('btn-ex-normal').onclick = function() { VLC.speak(item.example_vi, { slow: false }); };
          document.getElementById('btn-ex-slow').onclick = function() { VLC.speak(item.example_vi, { slow: true }); };
        };
      });
    }

    function showCombos() {
      setActiveTab('tab-combos');
      view.innerHTML =
        '<div class="card"><p class="muted">常見組合子音與雙母音（共 ' + data.combos.length + ' 組，播放例字）</p></div>' +
        '<div class="list-grid">' +
          data.combos.map(function(c) {
            return '<div class="card">' +
              '<div class="vi-text">' + VLC.escapeHtml(c.ch) + ' — 例字：' + VLC.escapeHtml(c.example_vi) + '</div>' +
              '<p><strong>讀音：</strong>' + VLC.escapeHtml(c.sound) + '</p>' +
              '<p><strong>中文意思：</strong>' + VLC.escapeHtml(c.example_zh) + '</p>' +
              '<div class="btn-row">' +
                '<button type="button" class="btn btn-play-c" data-ex="' + VLC.escapeHtml(c.example_vi) + '">🔊 播放例字</button>' +
                '<button type="button" class="btn btn-outline btn-play-c-slow" data-ex="' + VLC.escapeHtml(c.example_vi) + '">🐢 慢速</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      view.querySelectorAll('.btn-play-c').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.ex, { slow: false }); };
      });
      view.querySelectorAll('.btn-play-c-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.ex, { slow: true }); };
      });
    }

    function showTones() {
      setActiveTab('tab-tones');
      view.innerHTML =
        '<div class="alert alert-warn">六聲調比較（ma / má / mà / mả / mã / mạ）：詞義依地區與語境可能有差異；南部口語中 hỏi 與 ngã 通常不分。</div>' +
        '<div class="list-grid">' +
          data.tones.map(function(t) {
            return '<div class="card">' +
              '<div class="vi-text">' + VLC.escapeHtml(t.sample) + ' <span class="badge">' + VLC.escapeHtml(t.name) + '</span></div>' +
              '<p><strong>符號：</strong>' + VLC.escapeHtml(t.mark) + '</p>' +
              '<div class="tone-chart">音高走向：' + VLC.escapeHtml(t.contour) + '</div>' +
              '<p><strong>詞義：</strong>' + VLC.escapeHtml(t.zh) + '</p>' +
              '<div class="btn-row">' +
                '<button type="button" class="btn btn-play-t" data-ex="' + VLC.escapeHtml(t.sample) + '">🔊 播放</button>' +
                '<button type="button" class="btn btn-outline btn-play-t-slow" data-ex="' + VLC.escapeHtml(t.sample) + '">🐢 慢速</button>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      view.querySelectorAll('.btn-play-t').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.ex, { slow: false }); };
      });
      view.querySelectorAll('.btn-play-t-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.ex, { slow: true }); };
      });
    }

    function startToneQuiz() {
      setActiveTab('tab-tone-quiz');
      var tones = data.tones;
      var total = 10;
      var qIdx = 0;
      var score = 0;

      function nextQ() {
        if (qIdx >= total) {
          view.innerHTML =
            '<div class="card">' +
              '<h2 class="card-title">聲調聽辨測驗完成</h2>' +
              '<div class="vi-large">' + score + ' / ' + total + '</div>' +
              '<p class="muted">已將作答結果寫入複習引擎。</p>' +
              '<button type="button" class="btn btn-block" id="btn-tq-retry">再做一回</button>' +
            '</div>';
          document.getElementById('btn-tq-retry').onclick = startToneQuiz;
          return;
        }
        var target = tones[Math.floor(Math.random() * tones.length)];
        var opts = [target];
        while (opts.length < 4) {
          var cand = tones[Math.floor(Math.random() * tones.length)];
          if (!opts.some(function(o) { return o.id === cand.id; })) opts.push(cand);
        }
        opts.sort(function() { return Math.random() - 0.5; });

        view.innerHTML =
          '<div class="card">' +
            '<p class="muted">聲調聽辨測驗：第 ' + (qIdx + 1) + ' / ' + total + ' 題</p>' +
            '<div class="alert alert-warn">若系統語音無法清楚分辨 hỏi (̉) 與 ngã (˜)，屬正常現象，請結合聲調符號與音高走向判斷。</div>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn" id="tq-play">🔊 播放聲音</button>' +
              '<button type="button" class="btn btn-outline" id="tq-slow">🐢 慢速播放</button>' +
            '</div>' +
            '<div style="margin-top:14px;">' +
              opts.map(function(o) {
                return '<button type="button" class="btn btn-outline btn-block tq-opt" data-id="' + o.id + '">' +
                  VLC.escapeHtml(o.sample) + ' — ' + VLC.escapeHtml(o.name) +
                '</button>';
              }).join('') +
            '</div>' +
            '<div id="tq-fb"></div>' +
          '</div>';

        document.getElementById('tq-play').onclick = function() { VLC.speak(target.sample, { slow: false }); };
        document.getElementById('tq-slow').onclick = function() { VLC.speak(target.sample, { slow: true }); };
        VLC.speak(target.sample, { slow: false });

        view.querySelectorAll('.tq-opt').forEach(function(btn) {
          btn.onclick = function() {
            var chosen = tones.find(function(t) { return t.id === btn.dataset.id; });
            var ok = chosen && chosen.id === target.id;
            if (ok) score += 1;
            VLC.recordAnswer(target.id, ok, 'tone_quiz');
            view.querySelectorAll('.tq-opt').forEach(function(b) { b.disabled = true; });
            var diffText = ok
              ? '正解：<strong>' + VLC.escapeHtml(target.sample) + '</strong>（' + VLC.escapeHtml(target.name) + '），音高：' + VLC.escapeHtml(target.contour)
              : '您選的是 <strong>' + VLC.escapeHtml(chosen.name) + '</strong>（' + VLC.escapeHtml(chosen.contour) + '）；' +
                '正解是 <strong>' + VLC.escapeHtml(target.name) + '</strong>（' + VLC.escapeHtml(target.contour) + '）。';
            document.getElementById('tq-fb').innerHTML =
              '<div class="alert ' + (ok ? 'alert-ok' : 'alert-err') + '">' +
                (ok ? '✅ 答對了！' : '❌ 答錯了，已列入複習。') + ' ' + diffText +
              '</div>' +
              '<button type="button" class="btn btn-block" id="tq-next">下一題</button>';
            document.getElementById('tq-next').onclick = function() { qIdx += 1; nextQ(); };
          };
        });
      }
      nextQ();
    }

    function startLetterQuiz() {
      setActiveTab('tab-letter-quiz');
      var letters = data.letters;
      var total = 10;
      var qIdx = 0;
      var score = 0;

      function nextQ() {
        if (qIdx >= total) {
          view.innerHTML =
            '<div class="card">' +
              '<h2 class="card-title">字母測驗完成</h2>' +
              '<div class="vi-large">' + score + ' / ' + total + '</div>' +
              '<p class="muted">已將作答結果寫入複習引擎。</p>' +
              '<button type="button" class="btn btn-block" id="btn-lq-retry">再做一回</button>' +
            '</div>';
          document.getElementById('btn-lq-retry').onclick = startLetterQuiz;
          return;
        }
        var target = letters[Math.floor(Math.random() * letters.length)];
        var opts = [target];
        while (opts.length < 4) {
          var cand = letters[Math.floor(Math.random() * letters.length)];
          if (!opts.some(function(o) { return o.id === cand.id; })) opts.push(cand);
        }
        opts.sort(function() { return Math.random() - 0.5; });

        view.innerHTML =
          '<div class="card">' +
            '<p class="muted">字母測驗：第 ' + (qIdx + 1) + ' / ' + total + ' 題</p>' +
            '<p>請選出例字「<strong>' + VLC.escapeHtml(target.example_vi) + '</strong>（' + VLC.escapeHtml(target.example_zh) + '）」對應的字母：</p>' +
            '<button type="button" class="btn btn-outline btn-block" id="lq-play">🔊 播放例字</button>' +
            '<div style="margin-top:10px;">' +
              opts.map(function(o) {
                return '<button type="button" class="btn btn-outline btn-block lq-opt" data-id="' + o.id + '">' +
                  VLC.escapeHtml(o.ch) + '（' + VLC.escapeHtml(o.type) + '・' + VLC.escapeHtml(o.sound) + '）' +
                '</button>';
              }).join('') +
            '</div>' +
            '<div id="lq-fb"></div>' +
          '</div>';

        document.getElementById('lq-play').onclick = function() { VLC.speak(target.example_vi, { slow: false }); };

        view.querySelectorAll('.lq-opt').forEach(function(btn) {
          btn.onclick = function() {
            var chosen = letters.find(function(l) { return l.id === btn.dataset.id; });
            var ok = chosen && chosen.id === target.id;
            if (ok) score += 1;
            VLC.recordAnswer(target.id, ok, 'letter_quiz');
            view.querySelectorAll('.lq-opt').forEach(function(b) { b.disabled = true; });
            var diffText = ok
              ? '正解：<strong>' + VLC.escapeHtml(target.ch) + '</strong>（例字 ' + VLC.escapeHtml(target.example_vi) + '）'
              : '您選的是 <strong>' + VLC.escapeHtml(chosen.ch) + '</strong>（' + VLC.escapeHtml(chosen.sound) + '）；' +
                '正解是 <strong>' + VLC.escapeHtml(target.ch) + '</strong>（' + VLC.escapeHtml(target.sound) + '）。';
            document.getElementById('lq-fb').innerHTML =
              '<div class="alert ' + (ok ? 'alert-ok' : 'alert-err') + '">' +
                (ok ? '✅ 答對了！' : '❌ 答錯了，已列入複習。') + ' ' + diffText +
              '</div>' +
              '<button type="button" class="btn btn-block" id="lq-next">下一題</button>';
            document.getElementById('lq-next').onclick = function() { qIdx += 1; nextQ(); };
          };
        });
      }
      nextQ();
    }

    document.getElementById('tab-vowels').onclick = function() { showLetters('母音', 'tab-vowels'); };
    document.getElementById('tab-cons').onclick = function() { showLetters('子音', 'tab-cons'); };
    document.getElementById('tab-combos').onclick = showCombos;
    document.getElementById('tab-tones').onclick = showTones;
    document.getElementById('tab-tone-quiz').onclick = startToneQuiz;
    document.getElementById('tab-letter-quiz').onclick = startLetterQuiz;

    showLetters('母音', 'tab-vowels');
  }

  VLC.registerRoute('letters', renderLetters);
})();
