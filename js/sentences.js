/* 第 4 階段：句型與情境對話瀏覽、隱藏中文跟讀、收藏、逐句播放與慢速播放 */
(function() {
  'use strict';

  function renderSentences(container) {
    VLC.setHeaderTitle('句型與情境對話');
    var sentences = window.VLC_DATA.sentences || [];
    var dialogues = window.VLC_DATA.dialogues || [];
    if (!sentences.length && !dialogues.length) {
      container.innerHTML = '<div class="alert alert-err">找不到句型與對話資料。</div>';
      return;
    }

    var cats = ['全部', '已收藏'];
    sentences.forEach(function(s) {
      if (cats.indexOf(s.cat) === -1) cats.push(s.cat);
    });

    var mode = 'sentences';
    var currentCat = '全部';
    var hideZhLocal = VLC.getSettings().showZh === false;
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
          '<button type="button" class="btn" id="s-mode-list">高頻句型</button>' +
          '<button type="button" class="btn btn-outline" id="s-mode-dlg">情境對話</button>' +
        '</div>' +
        '<div class="card" style="padding:12px 16px; margin-bottom:12px;">' +
          '<label style="display:flex; align-items:center; gap:8px; font-weight:700; cursor:pointer;">' +
            '<input type="checkbox" id="s-toggle-zh"' + (hideZhLocal ? ' checked' : '') + '> 隱藏中文（跟讀練習）' +
          '</label>' +
        '</div>' +
        '<div id="sentences-view"></div>';

      document.getElementById('s-mode-list').onclick = function() {
        mode = 'sentences';
        document.getElementById('s-mode-list').className = 'btn';
        document.getElementById('s-mode-dlg').className = 'btn btn-outline';
        renderSentenceList();
      };
      document.getElementById('s-mode-dlg').onclick = function() {
        mode = 'dialogues';
        document.getElementById('s-mode-list').className = 'btn btn-outline';
        document.getElementById('s-mode-dlg').className = 'btn';
        renderDialogueList();
      };
      document.getElementById('s-toggle-zh').onchange = function(e) {
        hideZhLocal = e.target.checked;
        if (mode === 'sentences') renderSentenceList();
        else renderDialogueList();
      };

      renderSentenceList();
    }

    function renderSentenceList() {
      var view = document.getElementById('sentences-view');
      var filtered = sentences.filter(function(s) {
        if (currentCat === '已收藏') return !!favMap[s.id];
        if (currentCat !== '全部') return s.cat === currentCat;
        return true;
      });

      view.innerHTML =
        '<div class="chip-row">' +
          cats.map(function(c) {
            return '<button type="button" class="chip-btn' + (c === currentCat ? ' active' : '') + '" data-cat="' + VLC.escapeHtml(c) + '">' +
              VLC.escapeHtml(c) +
            '</button>';
          }).join('') +
        '</div>' +
        '<div class="list-grid">' +
          (filtered.length ? filtered.map(function(s) {
            var isFav = !!favMap[s.id];
            return '<div class="card">' +
              '<div class="word-head">' +
                '<div style="flex:1;">' +
                  '<div class="vi-text">' + VLC.escapeHtml(s.vi) + '</div>' +
                  '<span class="badge">' + VLC.escapeHtml(s.cat) + '</span>' +
                '</div>' +
                '<button type="button" class="btn btn-fav' + (isFav ? ' is-fav' : '') + ' btn-s-fav" data-id="' + s.id + '">' +
                  (isFav ? '★ 已收藏' : '☆ 收藏') +
                '</button>' +
              '</div>' +
              (!hideZhLocal ? '<p style="margin:10px 0 4px 0;"><strong>中文：</strong>' + VLC.escapeHtml(s.zh) + '</p>' : '<p class="muted" style="margin:10px 0 4px 0;">（已隱藏中文，試著先聽與跟讀）</p>') +
              (s.note ? '<p class="muted" style="margin:0 0 6px 0;">提示：' + VLC.escapeHtml(s.note) + '</p>' : '') +
              '<div class="btn-row">' +
                '<button type="button" class="btn btn-s-play" data-vi="' + VLC.escapeHtml(s.vi) + '">🔊 正常播放</button>' +
                '<button type="button" class="btn btn-outline btn-s-slow" data-vi="' + VLC.escapeHtml(s.vi) + '">🐢 慢速跟讀</button>' +
              '</div>' +
            '</div>';
          }).join('') : '<div class="card"><p class="muted">目前沒有符合條件的句型。</p></div>') +
        '</div>';

      view.querySelectorAll('.chip-btn').forEach(function(btn) {
        btn.onclick = function() {
          currentCat = btn.dataset.cat;
          renderSentenceList();
        };
      });
      view.querySelectorAll('.btn-s-play').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      view.querySelectorAll('.btn-s-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: true }); };
      });
      view.querySelectorAll('.btn-s-fav').forEach(function(b) {
        b.onclick = function() {
          var id = b.dataset.id;
          VLC.toggleFavorite(id).then(function(isNowFav) {
            if (isNowFav) favMap[id] = true;
            else delete favMap[id];
            if (currentCat === '已收藏') {
              renderSentenceList();
            } else {
              b.classList.toggle('is-fav', isNowFav);
              b.textContent = isNowFav ? '★ 已收藏' : '☆ 收藏';
            }
          });
        };
      });
    }

    function renderDialogueList() {
      var view = document.getElementById('sentences-view');
      view.innerHTML =
        '<div class="list-grid">' +
          dialogues.map(function(d) {
            return '<div class="card">' +
              '<h2 class="card-title">' + VLC.escapeHtml(d.title) + ' <span class="badge">' + VLC.escapeHtml(d.cat) + '</span></h2>' +
              d.lines.map(function(ln) {
                return '<div class="word-example" style="margin-bottom:10px;">' +
                  '<div class="muted" style="font-weight:700;">' + VLC.escapeHtml(ln.spk) + '</div>' +
                  '<div style="font-size:20px; font-weight:700; color:#0b2e13;">' + VLC.escapeHtml(ln.vi) + '</div>' +
                  (!hideZhLocal ? '<div class="muted">' + VLC.escapeHtml(ln.zh) + '</div>' : '') +
                  '<div class="btn-row" style="margin-top:8px;">' +
                    '<button type="button" class="btn btn-secondary btn-d-play" data-vi="' + VLC.escapeHtml(ln.vi) + '">🔊 播放</button>' +
                    '<button type="button" class="btn btn-outline btn-d-slow" data-vi="' + VLC.escapeHtml(ln.vi) + '">🐢 慢速</button>' +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>';
          }).join('') +
        '</div>';

      view.querySelectorAll('.btn-d-play').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: false }); };
      });
      view.querySelectorAll('.btn-d-slow').forEach(function(b) {
        b.onclick = function() { VLC.speak(b.dataset.vi, { slow: true }); };
      });
    }

    loadFavs().then(renderShell);
  }

  VLC.registerRoute('sentences', renderSentences);
})();
