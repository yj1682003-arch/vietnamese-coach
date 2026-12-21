/* 文法與造句教室教材（10 單元） */
window.VLC_DATA.grammar = [
  {
    "id": "g01",
    "title": "基本語序",
    "desc": "越南語基本語序為「主詞＋動詞＋受詞（SVO）」，修飾語多置於被修飾詞之後。",
    "examples": [
      {
        "vi": "Tôi uống cà phê.",
        "zh": "我喝咖啡。",
        "note": "SVO 基本結構"
      },
      {
        "vi": "Cô ấy mua sách mới.",
        "zh": "她買新書。",
        "note": "形容詞在後"
      },
      {
        "vi": "Họ ăn cơm ở nhà.",
        "zh": "他們在家吃飯。",
        "note": "地點在後"
      },
      {
        "vi": "Anh ấy thích nhạc Việt.",
        "zh": "他喜歡越南音樂。",
        "note": "類別在後"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g01_q1",
        "tokens": [
          "Tôi",
          "uống",
          "cà phê",
          "sáng"
        ],
        "answer": "Tôi uống cà phê sáng.",
        "explain": "SVO 加上時間副詞置於句尾。"
      },
      "fill": {
        "id": "g01_q2",
        "template": "cà phê ___",
        "answer": "sữa",
        "explain": "「煉乳咖啡」常見搭配為 cà phê sữa。"
      },
      "translate": {
        "id": "g01_q3",
        "zh": "我喝咖啡。",
        "accepted": [
          "tôi uống cà phê",
          "mình uống cà phê"
        ],
        "explain": "主詞可用 tôi 或較親切的 mình。"
      },
      "substitute": {
        "id": "g01_q4",
        "prompt": "替換為「我喝茶」",
        "answer": "Tôi uống trà.",
        "explain": "替換受詞為 trà。"
      }
    }
  },
  {
    "id": "g02",
    "title": "人稱代名詞",
    "desc": "越南語依年齡、關係與性別選用親屬稱謂作代名詞，如 anh、chị、em、tôi。",
    "examples": [
      {
        "vi": "Anh khỏe không?",
        "zh": "大哥／你今天好嗎？",
        "note": "對男性常用"
      },
      {
        "vi": "Chị tên là gì?",
        "zh": "姊姊／你叫什麼名字？",
        "note": "對女性常用"
      },
      {
        "vi": "Em muốn uống gì?",
        "zh": "你想喝什麼？",
        "note": "對晚輩或店員"
      },
      {
        "vi": "Tôi là người Đài Loan.",
        "zh": "我是台灣人。",
        "note": "中性自稱"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g02_q1",
        "tokens": [
          "Chị",
          "tên",
          "là",
          "gì?"
        ],
        "answer": "Chị tên là gì?",
        "explain": "疑問詞 gì 置於句尾。"
      },
      "fill": {
        "id": "g02_q2",
        "template": "___ ơi, tính tiền.",
        "answer": "Em",
        "explain": "叫店員結帳常用 em ơi。"
      },
      "translate": {
        "id": "g02_q3",
        "zh": "你想喝什麼？",
        "accepted": [
          "bạn muốn uống gì",
          "anh muốn uống gì",
          "chị muốn uống gì",
          "em muốn uống gì"
        ],
        "explain": "依對象年齡與性別替換代名詞。"
      },
      "substitute": {
        "id": "g02_q4",
        "prompt": "tôi → mình",
        "answer": "Mình thích cà phê.",
        "explain": "把 tôi 替換為較口語的 mình。"
      }
    }
  },
  {
    "id": "g03",
    "title": "肯定句",
    "desc": "肯定句直接陳述事實；強調「確實有／是」可在動詞前加 có 或 là。",
    "examples": [
      {
        "vi": "Hôm nay trời đẹp.",
        "zh": "今天天氣很好。",
        "note": "主詞＋形容詞"
      },
      {
        "vi": "Tôi có đi làm.",
        "zh": "我確實有去上班。",
        "note": "có＋動詞表強調"
      },
      {
        "vi": "Đây là quán cà phê.",
        "zh": "這是咖啡店。",
        "note": "là 用於名詞判斷"
      },
      {
        "vi": "Chúng tôi đã hiểu.",
        "zh": "我們已經了解了。",
        "note": "đã 標示已完成"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g03_q1",
        "tokens": [
          "Đây",
          "là",
          "quán",
          "cà phê."
        ],
        "answer": "Đây là quán cà phê.",
        "explain": "名詞判斷句使用 là。"
      },
      "fill": {
        "id": "g03_q2",
        "template": "Tôi ___ biết.",
        "answer": "có",
        "explain": "在動詞前加 có 表強調。"
      },
      "translate": {
        "id": "g03_q3",
        "zh": "這是咖啡店。",
        "accepted": [
          "đây là quán cà phê",
          "đây là tiệm cà phê"
        ],
        "explain": "quán 與 tiệm 皆可指店家。"
      },
      "substitute": {
        "id": "g03_q4",
        "prompt": "quán cà phê → nhà hàng",
        "answer": "Đây là nhà hàng.",
        "explain": "替換為餐廳名詞。"
      }
    }
  },
  {
    "id": "g04",
    "title": "否定句",
    "desc": "否定動詞或形容詞常用 không；否定名詞判斷句常用 không phải là。",
    "examples": [
      {
        "vi": "Tôi không uống đường.",
        "zh": "我不加糖。",
        "note": "không＋動詞"
      },
      {
        "vi": "Hôm nay không lạnh.",
        "zh": "今天不冷。",
        "note": "không＋形容詞"
      },
      {
        "vi": "Đó không phải là tôi.",
        "zh": "那不是我。",
        "note": "否定判斷句"
      },
      {
        "vi": "Tôi chưa ăn sáng.",
        "zh": "我還沒吃早餐。",
        "note": "chưa 表尚未"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g04_q1",
        "tokens": [
          "Tôi",
          "không",
          "uống",
          "đường."
        ],
        "answer": "Tôi không uống đường.",
        "explain": "否定詞 không 置於動詞前。"
      },
      "fill": {
        "id": "g04_q2",
        "template": "Đó ___ phải là sách.",
        "answer": "không",
        "explain": "否定判斷句結構為 không phải là。"
      },
      "translate": {
        "id": "g04_q3",
        "zh": "我還沒吃早餐。",
        "accepted": [
          "tôi chưa ăn sáng",
          "mình chưa ăn sáng"
        ],
        "explain": "「還沒」用 chưa。"
      },
      "substitute": {
        "id": "g04_q4",
        "prompt": "đường → đá",
        "answer": "Tôi không uống đá.",
        "explain": "替換為「不加冰」。"
      }
    }
  },
  {
    "id": "g05",
    "title": "疑問句",
    "desc": "是非問句常在句尾加 không；選擇問句用 hay；詢問價格用 bao nhiêu。",
    "examples": [
      {
        "vi": "Bạn có rảnh không?",
        "zh": "你有空嗎？",
        "note": "句尾加 không"
      },
      {
        "vi": "Uống nóng hay lạnh?",
        "zh": "喝熱的還是冰的？",
        "note": "hay 連接選項"
      },
      {
        "vi": "Cái này bao nhiêu tiền?",
        "zh": "這個多少錢？",
        "note": "bao nhiêu 問價"
      },
      {
        "vi": "Nhà vệ sinh ở đâu?",
        "zh": "洗手間在哪裡？",
        "note": "ở đâu 問地點"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g05_q1",
        "tokens": [
          "Bạn",
          "có",
          "rảnh",
          "không?"
        ],
        "answer": "Bạn có rảnh không?",
        "explain": "是非問句結構為 V + không。"
      },
      "fill": {
        "id": "g05_q2",
        "template": "Uống trà ___ cà phê?",
        "answer": "hay",
        "explain": "選擇問句使用 hay。"
      },
      "translate": {
        "id": "g05_q3",
        "zh": "這個多少錢？",
        "accepted": [
          "cái này bao nhiêu tiền",
          "cái này giá bao nhiêu"
        ],
        "explain": "問價可用 bao nhiêu tiền 或 giá bao nhiêu。"
      },
      "substitute": {
        "id": "g05_q4",
        "prompt": "trà → nước ép",
        "answer": "Uống nước ép hay cà phê?",
        "explain": "替換飲品選項。"
      }
    }
  },
  {
    "id": "g06",
    "title": "時間表達",
    "desc": "時間詞可置於句首或句尾；過去用 đã、進行用 đang、將來用 sẽ／sắp。",
    "examples": [
      {
        "vi": "Hôm nay tôi đi làm.",
        "zh": "我今天去上班。",
        "note": "hôm nay 置句首或句尾"
      },
      {
        "vi": "Tôi đang học tiếng Việt.",
        "zh": "我正在學越南語。",
        "note": "đang 表進行"
      },
      {
        "vi": "Ngày mai tôi nghỉ ngơi.",
        "zh": "我明天休息。",
        "note": "ngày mai 表明天"
      },
      {
        "vi": "Sắp tới giờ rồi.",
        "zh": "快到時間了。",
        "note": "sắp 表即將"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g06_q1",
        "tokens": [
          "Tôi",
          "đang",
          "học",
          "tiếng Việt."
        ],
        "answer": "Tôi đang học tiếng Việt.",
        "explain": "đang 置於動詞前表進行。"
      },
      "fill": {
        "id": "g06_q2",
        "template": "___ mai tôi đi chợ.",
        "answer": "Ngày",
        "explain": "「明天」為 ngày mai。"
      },
      "translate": {
        "id": "g06_q3",
        "zh": "我明天休息。",
        "accepted": [
          "ngày mai tôi nghỉ ngơi",
          "mai tôi nghỉ ngơi"
        ],
        "explain": "口語中 ngày mai 可簡稱 mai。"
      },
      "substitute": {
        "id": "g06_q4",
        "prompt": "học tiếng Việt → pha cà phê",
        "answer": "Tôi đang pha cà phê.",
        "explain": "替換進行中的動作。"
      }
    }
  },
  {
    "id": "g07",
    "title": "數量表達",
    "desc": "數量詞＋量詞＋名詞；越南語常用 nghìn 表示金額，口語常省略 đồng。",
    "examples": [
      {
        "vi": "Một ly cà phê.",
        "zh": "一杯咖啡。",
        "note": "ly／cốc 用於飲料"
      },
      {
        "vi": "Hai cái bánh mì.",
        "zh": "兩個麵包。",
        "note": "cái 為常見量詞"
      },
      {
        "vi": "Ba mươi nghìn đồng.",
        "zh": "三萬越南盾。",
        "note": "nghìn 為千"
      },
      {
        "vi": "Nhiều người đến.",
        "zh": "很多人來了。",
        "note": "nhiều 表多"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g07_q1",
        "tokens": [
          "Cho",
          "tôi",
          "một",
          "ly."
        ],
        "answer": "Cho tôi một ly.",
        "explain": "數詞＋量詞組合。"
      },
      "fill": {
        "id": "g07_q2",
        "template": "Ba mươi ___ đồng.",
        "answer": "nghìn",
        "explain": "南越亦常說 ngàn。"
      },
      "translate": {
        "id": "g07_q3",
        "zh": "一杯咖啡。",
        "accepted": [
          "một ly cà phê",
          "một cốc cà phê"
        ],
        "explain": "ly 與 cốc 皆可。"
      },
      "substitute": {
        "id": "g07_q4",
        "prompt": "một ly → hai ly",
        "answer": "Hai ly cà phê.",
        "explain": "替換數量為二。"
      }
    }
  },
  {
    "id": "g08",
    "title": "常用助詞",
    "desc": "句尾助詞調整語氣：ạ（敬語）、nhé／nha（提議）、ơi（呼喚）。",
    "examples": [
      {
        "vi": "Cảm ơn anh ạ.",
        "zh": "謝謝大哥。",
        "note": "ạ 置於句尾表尊重"
      },
      {
        "vi": "Đi thôi nhé.",
        "zh": "走吧喔。",
        "note": "nhé 帶提醒語氣"
      },
      {
        "vi": "Em ơi, cho xem thực đơn.",
        "zh": "店員，請給我看菜單。",
        "note": "ơi 用於呼喚"
      },
      {
        "vi": "Ngon quá à!",
        "zh": "太好吃了吧！",
        "note": "quá 強化驚嘆"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g08_q1",
        "tokens": [
          "Cảm ơn",
          "chị",
          "nhiều",
          "ạ."
        ],
        "answer": "Cảm ơn chị nhiều ạ.",
        "explain": "敬語助詞 ạ 置於最後。"
      },
      "fill": {
        "id": "g08_q2",
        "template": "Cô ___, cho hỏi đường.",
        "answer": "ơi",
        "explain": "呼喚對方常用 稱謂 + ơi。"
      },
      "translate": {
        "id": "g08_q3",
        "zh": "謝謝你喔。",
        "accepted": [
          "cảm ơn bạn nhé",
          "cảm ơn bạn nha"
        ],
        "explain": "nhé 與 nha 皆表親切提醒。"
      },
      "substitute": {
        "id": "g08_q4",
        "prompt": "nhé → ạ",
        "answer": "Cảm ơn bạn ạ.",
        "explain": "替換為較正式的敬語助詞。"
      }
    }
  },
  {
    "id": "g09",
    "title": "常見句型",
    "desc": "點餐用 Cho tôi + 數量 + 品項；想做用 Muốn + V；可以嗎用 được không。",
    "examples": [
      {
        "vi": "Cho tôi một ly nước.",
        "zh": "請給我一杯水。",
        "note": "點餐萬用句型"
      },
      {
        "vi": "Tôi muốn đi dạo.",
        "zh": "我想去散步。",
        "note": "muốn＋動詞"
      },
      {
        "vi": "Bớt một chút được không?",
        "zh": "可以少一點嗎？",
        "note": "徵求同意"
      },
      {
        "vi": "Xin hỏi đường đi.",
        "zh": "請問路怎麼走。",
        "note": "禮貌發問"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g09_q1",
        "tokens": [
          "Cho",
          "tôi",
          "một",
          "cà phê."
        ],
        "answer": "Cho tôi một cà phê.",
        "explain": "口語點餐可簡化量詞。"
      },
      "fill": {
        "id": "g09_q2",
        "template": "Tôi ___ uống trà.",
        "answer": "muốn",
        "explain": "muốn 表「想要」。"
      },
      "translate": {
        "id": "g09_q3",
        "zh": "我想去散步。",
        "accepted": [
          "tôi muốn đi dạo",
          "mình muốn đi dạo"
        ],
        "explain": "muốn 接動詞原形。"
      },
      "substitute": {
        "id": "g09_q4",
        "prompt": "đi dạo → nghỉ ngơi",
        "answer": "Tôi muốn nghỉ ngơi.",
        "explain": "替換動詞片語。"
      }
    }
  },
  {
    "id": "g10",
    "title": "中文轉越南文造句",
    "desc": "中翻越先抓主詞與核心動作，再補時間／地點與語氣詞；同一句常有多種自然說法。",
    "examples": [
      {
        "vi": "Tôi muốn uống cà phê ít đường.",
        "zh": "我想喝少糖咖啡。",
        "note": "主詞＋想要＋動作＋修飾"
      },
      {
        "vi": "Hôm nay bạn có đi làm không?",
        "zh": "你今天有去上班嗎？",
        "note": "時間＋主詞＋動詞＋không"
      },
      {
        "vi": "Quán này gần đây lắm.",
        "zh": "這間店離這裡很近。",
        "note": "lắm 表很"
      },
      {
        "vi": "Hẹn gặp lại bạn sau.",
        "zh": "下次再見。",
        "note": "自然道別造句"
      }
    ],
    "exercises": {
      "reorder": {
        "id": "g10_q1",
        "tokens": [
          "Quán",
          "này",
          "rất",
          "gần."
        ],
        "answer": "Quán này rất gần.",
        "explain": "rất 置於形容詞前表很。"
      },
      "fill": {
        "id": "g10_q2",
        "template": "Cà phê này ___ đường.",
        "answer": "ít",
        "explain": "ít 表「少」。"
      },
      "translate": {
        "id": "g10_q3",
        "zh": "我想喝少糖咖啡。",
        "accepted": [
          "tôi muốn uống cà phê ít đường",
          "mình muốn uống cà phê ít đường",
          "cho tôi cà phê ít đường"
        ],
        "explain": "口語點餐也可用 cho tôi + 品項。"
      },
      "substitute": {
        "id": "g10_q4",
        "prompt": "ít đường → không đường",
        "answer": "Tôi muốn uống cà phê không đường.",
        "explain": "替換為無糖。"
      }
    }
  }
];
