/* 核心模組：路由、IndexedDB、Leitner 複習引擎、語音、資料驗證 */
(function() {
  'use strict';

  var DB_NAME = 'vlc';
  var DB_VERSION = 1;
  var db = null;

  var DEFAULT_SETTINGS = {
    accent: 'south',
    rate: 0.9,
    showZh: true,
    dailyGoal: 10
  };

  var settingsCache = Object.assign({}, DEFAULT_SETTINGS);
  var currentVoices = [];
  var viVoice = null;
  var voicesChecked = false;
  var routes = {};

  function nfc(str) {
    return typeof str === 'string' ? str.normalize('NFC') : '';
  }

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDays(dateStr, days) {
    var parts = dateStr.split('-').map(Number);
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + days);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function openDB() {
    return new Promise(function(resolve, reject) {
      if (db) return resolve(db);
      var req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function(e) {
        var database = e.target.result;
        if (!database.objectStoreNames.contains('progress')) {
          database.createObjectStore('progress', { keyPath: 'itemId' });
        }
        if (!database.objectStoreNames.contains('history')) {
          var hs = database.createObjectStore('history', { keyPath: 'id', autoIncrement: true });
          hs.createIndex('date', 'date', { unique: false });
          hs.createIndex('itemId', 'itemId', { unique: false });
        }
        if (!database.objectStoreNames.contains('settings')) {
          database.createObjectStore('settings', { keyPath: 'key' });
        }
        if (!database.objectStoreNames.contains('meta')) {
          database.createObjectStore('meta', { keyPath: 'key' });
        }
      };
      req.onsuccess = function(e) {
        db = e.target.result;
        resolve(db);
      };
      req.onerror = function() {
        reject(req.error);
      };
    });
  }

  function idbGet(storeName, key) {
    return openDB().then(function(database) {
      return new Promise(function(resolve, reject) {
        var tx = database.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).get(key);
        req.onsuccess = function() { resolve(req.result); };
        req.onerror = function() { reject(req.error); };
      });
    });
  }

  function idbGetAll(storeName) {
    return openDB().then(function(database) {
      return new Promise(function(resolve, reject) {
        var tx = database.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).getAll();
        req.onsuccess = function() { resolve(req.result || []); };
        req.onerror = function() { reject(req.error); };
      });
    });
  }

  function idbPut(storeName, value) {
    return openDB().then(function(database) {
      return new Promise(function(resolve, reject) {
        var tx = database.transaction(storeName, 'readwrite');
        var req = tx.objectStore(storeName).put(value);
        req.onsuccess = function() { resolve(req.result); };
        req.onerror = function() { reject(req.error); };
      });
    });
  }

  function idbClear(storeName) {
    return openDB().then(function(database) {
      return new Promise(function(resolve, reject) {
        var tx = database.transaction(storeName, 'readwrite');
        var req = tx.objectStore(storeName).clear();
        req.onsuccess = function() { resolve(); };
        req.onerror = function() { reject(req.error); };
      });
    });
  }

  function loadSettings() {
    return idbGet('settings', 'user').then(function(res) {
      if (res && res.value) {
        settingsCache = Object.assign({}, DEFAULT_SETTINGS, res.value);
      } else {
        settingsCache = Object.assign({}, DEFAULT_SETTINGS);
      }
      return settingsCache;
    });
  }

  function saveSettings(newSettings) {
    settingsCache = Object.assign({}, settingsCache, newSettings);
    return idbPut('settings', { key: 'user', value: settingsCache }).then(function() {
      return settingsCache;
    });
  }

  // Leitner 間隔：box 1~6 => 1, 2, 4, 7, 15, 30 天
  var BOX_INTERVALS = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 15, 6: 30 };

  function recordAnswer(itemId, isCorrect, type) {
    var today = todayStr();
    return idbGet('progress', itemId).then(function(rec) {
      var p = rec || {
        itemId: itemId,
        box: 1,
        due: today,
        correct: 0,
        wrong: 0,
        favorite: false,
        lastSeen: today
      };
      if (isCorrect) {
        p.correct += 1;
        p.box = Math.min(6, (p.box || 1) + 1);
      } else {
        p.wrong += 1;
        p.box = 1;
      }
      p.due = addDays(today, BOX_INTERVALS[p.box] || 1);
      p.lastSeen = today;
      return idbPut('progress', p);
    }).then(function() {
      return idbPut('history', {
        date: today,
        type: type || 'quiz',
        itemId: itemId,
        result: isCorrect ? 'correct' : 'wrong'
      });
    });
  }

  function toggleFavorite(itemId) {
    var today = todayStr();
    return idbGet('progress', itemId).then(function(rec) {
      var p = rec || {
        itemId: itemId,
        box: 1,
        due: today,
        correct: 0,
        wrong: 0,
        favorite: false,
        lastSeen: today
      };
      p.favorite = !p.favorite;
      return idbPut('progress', p).then(function() { return p.favorite; });
    });
  }

  function getDueItems() {
    var today = todayStr();
    return idbGetAll('progress').then(function(list) {
      return list.filter(function(p) {
        return p.due && p.due <= today;
      });
    });
  }

  function getAllProgress() {
    return idbGetAll('progress');
  }

  function getAllHistory() {
    return idbGetAll('history');
  }

  function getItemById(itemId) {
    var w = (window.VLC_DATA.words || []).find(function(x) { return x.id === itemId; });
    if (w) return { kind: 'word', data: w };
    var s = (window.VLC_DATA.sentences || []).find(function(x) { return x.id === itemId; });
    if (s) return { kind: 'sentence', data: s };
    if (window.VLC_DATA.letters && window.VLC_DATA.letters.letters) {
      var l = window.VLC_DATA.letters.letters.find(function(x) { return x.id === itemId; });
      if (l) return { kind: 'letter', data: l };
    }
    return null;
  }

  // 語音模組
  function refreshVoices() {
    if (!('speechSynthesis' in window)) {
      viVoice = null;
      voicesChecked = true;
      return;
    }
    currentVoices = window.speechSynthesis.getVoices() || [];
    viVoice = currentVoices.find(function(v) {
      return v.lang && v.lang.toLowerCase().indexOf('vi') === 0;
    }) || null;
    voicesChecked = true;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function showTtsInstallModal() {
    var existing = document.getElementById('tts-modal');
    if (existing) existing.remove();
    var div = document.createElement('div');
    div.id = 'tts-modal';
    div.className = 'tts-warning-modal';
    div.innerHTML =
      '<div class="tts-warning-box">' +
      '<h2 class="card-title">找不到越南語語音</h2>' +
      '<p>您的手機目前沒有偵測到越南語系統語音（vi-VN）。為了避免念錯發音，程式不會用其他語言代替。</p>' +
      '<p><strong>Android 下載步驟：</strong></p>' +
      '<ol>' +
      '<li>開啟手機「設定」</li>' +
      '<li>前往「系統」或「一般管理」→「文字轉語音輸出」</li>' +
      '<li>點選「Google 語音服務」旁邊的齒輪圖示</li>' +
      '<li>選擇「安裝語音資料」→ 下載「越南文（越南）」</li>' +
      '</ol>' +
      '<button type="button" class="btn btn-block" id="tts-modal-close">我知道了</button>' +
      '</div>';
    document.body.appendChild(div);
    document.getElementById('tts-modal-close').onclick = function() {
      div.remove();
    };
  }

  function speak(item, options) {
    options = options || {};
    var slow = !!options.slow;
    var text = '';
    var audioPath = null;

    if (typeof item === 'string') {
      text = nfc(item);
    } else if (item && typeof item === 'object') {
      if (item.audio) {
        var accent = settingsCache.accent || 'south';
        audioPath = item.audio[accent] || item.audio.south || item.audio.north || null;
      }
      text = nfc(item.vi || item.example_vi || '');
    }

    if (!text && !audioPath) return;

    if (audioPath) {
      var audio = new Audio(audioPath);
      audio.playbackRate = slow ? 0.75 : 1.0;
      audio.play().catch(function() {
        speakWithTTS(text, slow);
      });
      return;
    }
    speakWithTTS(text, slow);
  }

  function speakWithTTS(text, slow) {
    if (!('speechSynthesis' in window)) {
      showTtsInstallModal();
      return;
    }
    refreshVoices();
    if (!viVoice) {
      showTtsInstallModal();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(nfc(text));
      utter.lang = 'vi-VN';
      utter.voice = viVoice;
      var baseRate = Number(settingsCache.rate) || 0.9;
      utter.rate = slow ? Math.max(0.5, baseRate * 0.7) : baseRate;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      showTtsInstallModal();
    }
  }

  // 資料驗證
  function validateData() {
    var words = window.VLC_DATA.words || [];
    var sentences = window.VLC_DATA.sentences || [];
    var seenIds = {};
    var dupIds = [];
    var missingFields = [];
    var categoryCounts = {};
    var sceneCounts = {};

    words.forEach(function(w) {
      if (!w.id) missingFields.push('單字缺 id: ' + (w.vi || '未知'));
      else if (seenIds[w.id]) dupIds.push(w.id);
      else seenIds[w.id] = true;

      if (!w.vi || !w.zh || !w.category) {
        missingFields.push('單字缺欄位: ' + (w.id || '未知'));
      }
      var cat = w.category || '未分類';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    sentences.forEach(function(s) {
      if (!s.id) missingFields.push('句子缺 id: ' + (s.vi || '未知'));
      else if (seenIds[s.id]) dupIds.push(s.id);
      else seenIds[s.id] = true;

      if (!s.vi || !s.zh || !s.scene) {
        missingFields.push('句子缺欄位: ' + (s.id || '未知'));
      }
      var sc = s.scene || '未分類';
      sceneCounts[sc] = (sceneCounts[sc] || 0) + 1;
    });

    return {
      wordCount: words.length,
      sentenceCount: sentences.length,
      dupIds: dupIds,
      missingFields: missingFields,
      categoryCounts: categoryCounts,
      sceneCounts: sceneCounts
    };
  }

  // 路由
  function registerRoute(name, handler) {
    routes[name] = handler;
  }

  function navigate(hash) {
    if (location.hash === '#' + hash) {
      handleRoute();
    } else {
      location.hash = '#' + hash;
    }
  }

  function setHeaderTitle(title) {
    var el = document.getElementById('page-title');
    if (el) el.textContent = title;
  }

  function updateNavActive(routeBase) {
    var tabMap = {
      'home': 'home',
      'courses': 'courses',
      'letters': 'courses',
      'words': 'courses',
      'sentences': 'courses',
      'listening': 'courses',
      'speaking': 'courses',
      'review': 'review',
      'stats': 'settings',
      'backup': 'settings',
      'settings': 'settings'
    };
    var activeTab = tabMap[routeBase] || 'home';
    document.querySelectorAll('.nav-item').forEach(function(a) {
      if (a.dataset.tab === activeTab) a.classList.add('active');
      else a.classList.remove('active');
    });
  }

  function handleRoute() {
    var raw = (location.hash || '#home').replace(/^#/, '');
    var parts = raw.split('/');
    var routeName = parts[0] || 'home';
    var param = parts[1] ? decodeURIComponent(parts[1]) : null;
    updateNavActive(routeName);
    var main = document.getElementById('app-main');
    if (!main) return;
    window.scrollTo(0, 0);

    var handler = routes[routeName] || routes['home'];
    if (handler) {
      handler(main, param);
    } else {
      main.innerHTML = '<div class="card"><p>找不到頁面：' + routeName + '</p></div>';
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function init() {
    openDB().then(loadSettings).then(function() {
      window.addEventListener('hashchange', handleRoute);
      handleRoute();
    }).catch(function(err) {
      document.getElementById('app-main').innerHTML =
        '<div class="alert alert-err">資料庫啟動失敗：' + escapeHtml(err.message) + '</div>';
    });
  }

  window.VLC = {
    init: init,
    nfc: nfc,
    todayStr: todayStr,
    escapeHtml: escapeHtml,
    openDB: openDB,
    idbGet: idbGet,
    idbGetAll: idbGetAll,
    idbPut: idbPut,
    idbClear: idbClear,
    getSettings: function() { return Object.assign({}, settingsCache); },
    saveSettings: saveSettings,
    recordAnswer: recordAnswer,
    toggleFavorite: toggleFavorite,
    getDueItems: getDueItems,
    getAllProgress: getAllProgress,
    getAllHistory: getAllHistory,
    getItemById: getItemById,
    speak: speak,
    hasViVoice: function() { refreshVoices(); return !!viVoice; },
    validateData: validateData,
    registerRoute: registerRoute,
    navigate: navigate,
    setHeaderTitle: setHeaderTitle,
    registerDefaultCoursesPage: function() {}
  };
})();
