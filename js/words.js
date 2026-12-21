/* 第 3 階段：核心單字分類瀏覽、收藏、搜尋與單字測驗 */
(function() {
  'use strict';

  function renderWords(container) {
    VLC.setHeaderTitle('核心單字');
    var words = window.VLC_DATA.words || [];
    if (!words.length) {
      container.innerHTML = '<div class="alert alert-err">找不到單字教材資料。</div>';
      return;
    }

    var cats = ['全部', '已收藏'];
    words.forEach(function(w) {
      if (cats.indexOf(w.cat) === -1) cats.push(w.cat);
    });

    var currentCat = '全部';
    var searchText = '';
    var favMap = {};

    function loadFavs() {
      return VLC.idbGetAll('progress').then(function(list) {
        favMap = {};
        (list || []).forEach(function(p) {
          if (p.favorite) favMap[p.itemId] = true;
        });
      });
    }

    function renderShell() {
      container.innerHTML =
        '<div class="btn-row" style="margin-top:0; margin-bottom:12px;">' +
          '<button type="button" class="btn" id="w-mode-browse">瀏覽單字</button>' +
          '<button type="button" class="btn btn-secondary" id="w-mode-quiz">單字測驗 (10題)</button>' +
        '</div>' +
        '<div id="words-view"></div>';

      document.getElementById('w-mode-browse').onclick = function() {
        document.getElementById('w-mode-browse').className = 'btn';
        document.getElementById('w-mode-quiz').className = 'btn btn-secondary';
        renderBrowse();
      };
      document.getElementById('w-mode-quiz').onclick = function() {
        document.getElementById('w-mode-browse').className = 'btn btn-outline';
        document.getElementById('w-mode-quiz').className = 'btn';
        startWordQuiz();
      };

      renderBrowse();
    }

    function renderBrowse() {
      var view = document.getElementById('words-view');
      var showZh = VLC.getSettings().showZh !== false;

      view.innerHTML =
        '<div class="form-group">' +
          '<input type="search" id="word-search" placeholder="搜尋越文或中文..." value="' + VLC.escapeHtml(searchText) + '">' +
        '</div>' +
        '<div class="chip-row" id="word-cats">' +
          cats.map(function(c) {
            return '<button type="button" class="chip-btn' + (c === currentCat ? ' active' : '') + '" data-cat="' + VLC.escapeHtml(c) + '">' +
              VLC.escapeHtml(c) +
            '</button>';
          }).join('') +
        '</div>' +
        '<div id="word-list-area"></div>';

      document.getElementById('word-search').oninput = function(e) {
        searchText = e.target.value.trim().toLowerCase();
        renderListArea(showZh);
      };

      view.querySelectorAll('.chip-btn').forEach(function(btn) {
        btn.onclick = function() {
          currentCat = btn.dataset.cat;
          view.querySelectorAll('.chip-btn').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          renderListArea(showZh);
        };
      });

      renderListArea(showZh);
    }

    function renderListArea(showZh) {
      var area = document.getElementById('word-list-area');
      if (!area) return;

      var filtered = words.filter(function(w) {
        if (currentCat === '已收藏' && !favMap[w.id]) return false;
        if (currentCat !== '全部' && currentCat !== '已收藏' && w.cat !== currentCat) return false;
        if (searchText) {
          var hay = (w.vi + ' ' + w.zh + ' ' + (w.example_vi || '') + ' ' + (w.example_zh || '')).toLowerCase();
          return hay.indexOf(searchText) !== -1;
        }
        return true;
      });

      if (!filtered.length) {
        area.innerHTML = '<div class="card"><p class="muted">目前沒有符合條件的單字。</p></div>';
        return;
      }

      area.innerHTML =
        '<p class="muted" style="margin:0 0 10px 0;">顯示 ' + filtered.length + ' / ' + words.length + ' 個單字</p>' +
        '<div class="list-grid">' +
          filtered.map(function(w) {
            var isFav = !!favMap[w.id];
            return '<div class="card">' +
              '<div class="word-head">' +
                '<div>' +
                  '<div class="vi-text">' + VLC.escapeHtml(w.vi) + '</div>' +
                  '<span class="badge">' + VLC.escapeHtml(w.cat) + '</span>' +
                '</div>' +
                '<button type="button" class="btn btn-fav' + (isFav ? ' is-fav' : '') + ' btn-fav-toggle" data-id="' + w.id + '">' +
                  (isFav ? '★ 已收藏' : '☆ 收藏') +
                '</button>' +
              '</div>' +
              (showZh ? '<p style="margin:10px 0 4px 0;"><strong>中文：</strong>' + VLC.escapeHtml(w.zh) + '</p>' : '<p class="muted" style="margin:10px 0 4px 0;">（已於設定隱藏中文）</p>') +
              (w.note ? '<p class="muted" style="margin:0 0 6px 0;">提示：' + VLC.escapeHtml(w.note) + '</p>' : '') +
              '<div class="btn-row">' +
                '<button type="button" class="btn btn-w-play" data-vi="' + VLC.escapeHtml(w.vi) + '">🔊 正常</button>' +
                '<button type="button" class="btn btn-outline btn-w-slow" data-vi="' + VLC.escapeHtml(w.vi) + '">🐢 慢速</button>' +
              '</div>' +
              '<div class="word-example">' +
                '<div style="font-weight:700;">' + VLC.escapeHtml(w.example_vi) + '</div>' +
                (showZh ? '<div class="muted">' + VLC.escapeHtml(w.example_zh) + '</div>' : '') +
                '<div class="btn-row" style="margin-top:8px;">' +
                  '<button type="button" class="btn btn-secondary btn-w-ex" data-vi="' + VLC.escapeHtml(w.example_vi) + '">🔊 播放例句</button>' +
                '</div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

      area.querySelectorAll('.btn-w-play').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      area.querySelectorAll('.btn-w-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: true }); };
      });
      area.querySelectorAll('.btn-w-ex').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      area.querySelectorAll('.btn-fav-toggle').forEach(function(b) {
        b.onclick = function() {
          var id = b.dataset.id;
          VLC.toggleFavorite(id).then(function(isNowFav) {
            if (isNowFav) favMap[id] = true;
            else delete favMap[id];
            if (currentCat === '已收藏') {
              renderListArea(showZh);
            } else {
              b.classList.toggle('is-fav', isNowFav);
              b.textContent = isNowFav ? '★ 已收藏' : '☆ 收藏';
            }
          });
        };
      });
    }

    function startWordQuiz() {
      var view = document.getElementById('words-view');
      var pool = words.filter(function(w) {
        if (currentCat === '已收藏') return !!favMap[w.id];
        if (currentCat !== '全部') return w.cat === currentCat;
        return true;
      });
      if (pool.length < 4) pool = words.slice();

      var total = Math.min(10, pool.length);
      var qIdx = 0;
      var score = 0;

      function nextQ() {
        if (qIdx >= total) {
          view.innerHTML =
            '<div class="card">' +
              '<h2 class="card-title">單字測驗完成</h2>' +
              '<div class="vi-large">' + score + ' / ' + total + '</div>' +
              '<p class="muted">已將作答結果寫入 IndexedDB 複習引擎。</p>' +
              '<button type="button" class="btn btn-block" id="btn-wq-retry">再測一回</button>' +
            '</div>';
          document.getElementById('btn-wq-retry').onclick = startWordQuiz;
          return;
        }

        var target = pool[Math.floor(Math.random() * pool.length)];
        var opts = [target];
        while (opts.length < 4) {
          var cand = words[Math.floor(Math.random() * words.length)];
          if (!opts.some(function(o) { return o.id === cand.id; })) opts.push(cand);
        }
        opts.sort(function() { return Math.random() - 0.5; });

        view.innerHTML =
          '<div class="card">' +
            '<p class="muted">單字測驗：第 ' + (qIdx + 1) + ' / ' + total + ' 題</p>' +
            '<div class="vi-large">' + VLC.escapeHtml(target.vi) + '</div>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn" id="wq-play">🔊 播放發音</button>' +
              '<button type="button" class="btn btn-outline" id="wq-slow">🐢 慢速播放</button>' +
            '</div>' +
            '<div style="margin-top:14px;">' +
              opts.map(function(o) {
                return '<button type="button" class="btn btn-outline btn-block wq-opt" data-id="' + o.id + '">' +
                  VLC.escapeHtml(o.zh) +
                '</button>';
              }).join('') +
            '</div>' +
            '<div id="wq-fb"></div>' +
          '</div>';

        document.getElementById('wq-play').onclick = function() { VLC.speak(target.vi, { slow: false }); };
        document.getElementById('wq-slow').onclick = function() { VLC.speak(target.vi, { slow: true }); };
        VLC.speak(target.vi, { slow: false });

        view.querySelectorAll('.wq-opt').forEach(function(btn) {
          btn.onclick = function() {
            var chosen = words.find(function(w) { return w.id === btn.dataset.id; });
            var ok = chosen && chosen.id === target.id;
            if (ok) score += 1;
            VLC.recordAnswer(target.id, ok, 'word_quiz');
            view.querySelectorAll('.wq-opt').forEach(function(b) { b.disabled = true; });
            document.getElementById('wq-fb').innerHTML =
              '<div class="alert ' + (ok ? 'alert-ok' : 'alert-err') + '">' +
                (ok ? '✅ 答對了！' : '❌ 答錯了，已列入複習。') +
                ' <strong>' + VLC.escapeHtml(target.vi) + '</strong>：' + VLC.escapeHtml(target.zh) +
                (target.example_vi ? '<div class="muted" style="margin-top:4px;">例句：' + VLC.escapeHtml(target.example_vi) + '（' + VLC.escapeHtml(target.example_zh) + '）</div>' : '') +
              '</div>' +
              '<button type="button" class="btn btn-block" id="wq-next">下一題</button>';
            document.getElementById('wq-next').onclick = function() { qIdx += 1; nextQ(); };
          };
        });
      }

      nextQ();
    }

    loadFavs().then(renderShell);
  }

  VLC.registerRoute('words', renderWords);
})();
