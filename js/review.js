/* 第 5 階段：複習中心（到期複習、錯題與已收藏清單、翻卡複習） */
(function() {
  'use strict';

  function buildItemMap() {
    var map = {};
    var lData = window.VLC_DATA.letters || {};
    (lData.letters || []).forEach(function(x) {
      map[x.id] = { id: x.id, typeLabel: '字母', vi: x.example_vi, title: x.ch + '（例字 ' + x.example_vi + '）', zh: x.sound + '｜' + x.example_zh };
    });
    (lData.tones || []).forEach(function(t) {
      map[t.id] = { id: t.id, typeLabel: '聲調', vi: t.sample, title: t.sample + ' — ' + t.name, zh: t.contour + '｜' + t.zh };
    });
    (window.VLC_DATA.words || []).forEach(function(w) {
      map[w.id] = { id: w.id, typeLabel: '單字', vi: w.vi, title: w.vi, zh: w.zh + (w.example_vi ? '（例：' + w.example_vi + '）' : '') };
    });
    (window.VLC_DATA.sentences || []).forEach(function(s) {
      map[s.id] = { id: s.id, typeLabel: '句型', vi: s.vi, title: s.vi, zh: s.zh };
    });
    return map;
  }

  function renderReview(container) {
    VLC.setHeaderTitle('複習中心');
    var itemMap = buildItemMap();
    var today = VLC.todayStr();
    var activeTab = 'due';

    function loadAndRender() {
      VLC.idbGetAll('progress').then(function(list) {
        var progressList = list || [];
        var dueList = progressList.filter(function(p) { return p.due && p.due <= today && itemMap[p.itemId]; });
        var wrongList = progressList.filter(function(p) { return (p.wrong || 0) > 0 && itemMap[p.itemId]; })
          .sort(function(a, b) { return (b.wrong || 0) - (a.wrong || 0); });
        var favList = progressList.filter(function(p) { return p.favorite && itemMap[p.itemId]; });

        container.innerHTML =
          '<div class="card">' +
            '<div class="stat-grid">' +
              '<div class="stat-box"><div class="stat-num">' + dueList.length + '</div><div class="stat-label">今日到期</div></div>' +
              '<div class="stat-box"><div class="stat-num">' + wrongList.length + '</div><div class="stat-label">曾答錯</div></div>' +
              '<div class="stat-box"><div class="stat-num">' + favList.length + '</div><div class="stat-label">已收藏</div></div>' +
            '</div>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn' + (activeTab === 'due' ? '' : ' btn-outline') + '" id="rv-tab-due">到期 (' + dueList.length + ')</button>' +
              '<button type="button" class="btn' + (activeTab === 'wrong' ? '' : ' btn-outline') + '" id="rv-tab-wrong">錯題 (' + wrongList.length + ')</button>' +
              '<button type="button" class="btn' + (activeTab === 'fav' ? '' : ' btn-outline') + '" id="rv-tab-fav">收藏 (' + favList.length + ')</button>' +
            '</div>' +
          '</div>' +
          '<div id="rv-content"></div>';

        document.getElementById('rv-tab-due').onclick = function() { activeTab = 'due'; loadAndRender(); };
        document.getElementById('rv-tab-wrong').onclick = function() { activeTab = 'wrong'; loadAndRender(); };
        document.getElementById('rv-tab-fav').onclick = function() { activeTab = 'fav'; loadAndRender(); };

        var listToShow = activeTab === 'due' ? dueList : (activeTab === 'wrong' ? wrongList : favList);
        renderList(document.getElementById('rv-content'), listToShow);
      });
    }

    function renderList(el, list) {
      if (!list.length) {
        var msg = activeTab === 'due' ? '目前沒有到期的複習項目，做得很好！'
          : (activeTab === 'wrong' ? '目前沒有答錯紀錄。' : '尚未收藏任何項目，可到「單字」或「句型」頁按 ☆ 收藏。');
        el.innerHTML = '<div class="card"><p class="muted">' + msg + '</p></div>';
        return;
      }

      var headerBtn = '<div class="card"><button type="button" class="btn btn-block" id="rv-start-cards">開始翻卡複習（共 ' + list.length + ' 項）</button></div>';
      var cards = list.map(function(p) {
        var it = itemMap[p.itemId];
        return '<div class="card">' +
          '<div class="word-head">' +
            '<div style="flex:1;">' +
              '<span class="badge">' + VLC.escapeHtml(it.typeLabel) + '</span>' +
              '<span class="badge">Box ' + (p.box || 1) + '</span>' +
              '<div class="vi-text" style="margin-top:6px;">' + VLC.escapeHtml(it.title) + '</div>' +
            '</div>' +
          '</div>' +
          '<p style="margin:6px 0;">' + VLC.escapeHtml(it.zh) + '</p>' +
          '<p class="muted" style="margin:0 0 8px 0;">答對 ' + (p.correct || 0) + ' 次 ｜ 答錯 ' + (p.wrong || 0) + ' 次 ｜ 下次複習：' + VLC.escapeHtml(p.due || today) + '</p>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-secondary btn-rv-play" data-vi="' + VLC.escapeHtml(it.vi) + '">🔊 播放</button>' +
            '<button type="button" class="btn btn-outline btn-rv-slow" data-vi="' + VLC.escapeHtml(it.vi) + '">🐢 慢速</button>' +
          '</div>' +
        '</div>';
      }).join('');

      el.innerHTML = headerBtn + '<div class="list-grid">' + cards + '</div>';

      document.getElementById('rv-start-cards').onclick = function() {
        startFlashcards(el, list);
      };
      el.querySelectorAll('.btn-rv-play').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      el.querySelectorAll('.btn-rv-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: true }); };
      });
    }

    function startFlashcards(el, list) {
      var idx = 0;
      var shown = false;

      function draw() {
        if (idx >= list.length) {
          el.innerHTML =
            '<div class="card">' +
              '<h2 class="card-title">本輪複習完成！</h2>' +
              '<p class="muted">已完成 ' + list.length + ' 張卡片並更新 IndexedDB 複習排程。</p>' +
              '<button type="button" class="btn btn-block" id="rv-back-list">返回複習清單</button>' +
            '</div>';
          document.getElementById('rv-back-list').onclick = loadAndRender;
          return;
        }
        var p = list[idx];
        var it = itemMap[p.itemId];
        el.innerHTML =
          '<div class="card">' +
            '<p class="muted">翻卡複習：第 ' + (idx + 1) + ' / ' + list.length + ' 張（' + VLC.escapeHtml(it.typeLabel) + '・Box ' + (p.box || 1) + '）</p>' +
            '<div class="vi-large">' + VLC.escapeHtml(it.title) + '</div>' +
            '<div class="btn-row">' +
              '<button type="button" class="btn btn-secondary" id="fc-play">🔊 播放</button>' +
              '<button type="button" class="btn btn-outline" id="fc-slow">🐢 慢速</button>' +
            '</div>' +
            (shown
              ? '<div class="alert alert-ok" style="margin-top:14px;">' + VLC.escapeHtml(it.zh) + '</div>' +
                '<div class="btn-row">' +
                  '<button type="button" class="btn btn-outline" id="fc-wrong">再複習 (答錯)</button>' +
                  '<button type="button" class="btn" id="fc-right">記得了 (答對)</button>' +
                '</div>'
              : '<button type="button" class="btn btn-block" style="margin-top:14px;" id="fc-show">顯示答案</button>'
            ) +
          '</div>';

        document.getElementById('fc-play').onclick = function() { VLC.speak(it.vi, { slow: false }); };
        document.getElementById('fc-slow').onclick = function() { VLC.speak(it.vi, { slow: true }); };

        if (!shown) {
          document.getElementById('fc-show').onclick = function() { shown = true; draw(); };
        } else {
          document.getElementById('fc-wrong').onclick = function() {
            VLC.recordAnswer(p.itemId, false, 'review_card').then(function() { idx += 1; shown = false; draw(); });
          };
          document.getElementById('fc-right').onclick = function() {
            VLC.recordAnswer(p.itemId, true, 'review_card').then(function() { idx += 1; shown = false; draw(); });
          };
        }
      }

      draw();
    }

    loadAndRender();
  }

  VLC.registerRoute('review', renderReview);
})();
