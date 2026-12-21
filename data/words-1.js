/* 第 3 階段教材：核心單字第 1 集（30 個高頻生活單字） */
window.VLC_DATA.words = window.VLC_DATA.words.concat([
  // 問候與禮貌
  { id: 'w001', cat: '問候與禮貌', vi: 'xin chào', zh: '你好', note: '通用禮貌問候', example_vi: 'Xin chào, tôi là người Đài Loan.', example_zh: '你好，我是台灣人。' },
  { id: 'w002', cat: '問候與禮貌', vi: 'cảm ơn', zh: '謝謝', note: '常見寫法亦可作 cám ơn', example_vi: 'Cảm ơn bạn rất nhiều.', example_zh: '非常謝謝你。' },
  { id: 'w003', cat: '問候與禮貌', vi: 'xin lỗi', zh: '對不起／不好意思', note: '道歉或借過皆可用', example_vi: 'Xin lỗi, tôi đến trễ.', example_zh: '對不起，我遲到了。' },
  { id: 'w004', cat: '問候與禮貌', vi: 'tạm biệt', zh: '再見', note: '較正式道別', example_vi: 'Tạm biệt, hẹn gặp lại!', example_zh: '再見，下次見！' },
  { id: 'w005', cat: '問候與禮貌', vi: 'không có gì', zh: '不客氣', note: '回應感謝', example_vi: 'Không có gì, bạn đừng ngại.', example_zh: '不客氣，別見外。' },
  { id: 'w006', cat: '問候與禮貌', vi: 'dạ', zh: '是／嗯（禮貌應答）', note: '南部常用，置句首表尊重', example_vi: 'Dạ, tôi hiểu rồi.', example_zh: '好的，我了解了。' },

  // 餐飲與點餐
  { id: 'w007', cat: '餐飲與點餐', vi: 'cà phê', zh: '咖啡', note: '南越口語常講 nhanh / đá', example_vi: 'Cho tôi một ly cà phê đá.', example_zh: '請給我一杯冰咖啡。' },
  { id: 'w008', cat: '餐飲與點餐', vi: 'cà phê sữa đá', zh: '越南冰煉乳咖啡', note: '經典國民飲料', example_vi: 'Tôi thích uống cà phê sữa đá.', example_zh: '我喜歡喝冰煉乳咖啡。' },
  { id: 'w009', cat: '餐飲與點餐', vi: 'phở', zh: '河粉', note: 'ph 讀作「ㄈ」', example_vi: 'Phở bò ở đây rất ngon.', example_zh: '這裡的牛肉河粉很好吃。' },
  { id: 'w010', cat: '餐飲與點餐', vi: 'nước', zh: '水／飲料', note: '雙母音 ươ', example_vi: 'Cho tôi một chai nước lọc.', example_zh: '請給我一瓶礦泉水。' },
  { id: 'w011', cat: '餐飲與點餐', vi: 'ít đường', zh: '少糖', note: '飲料點餐實用', example_vi: 'Trà này làm ít đường nhé.', example_zh: '這杯茶幫我做少糖喔。' },
  { id: 'w012', cat: '餐飲與點餐', vi: 'ngon', zh: '好吃／好喝', note: '詞尾 ng 為鼻音', example_vi: 'Món này ngon quá!', example_zh: '這道菜太好吃了！' },

  // 數字與購物
  { id: 'w013', cat: '數字與購物', vi: 'bao nhiêu tiền', zh: '多少錢', note: '購物必學問句', example_vi: 'Cái này bao nhiêu tiền?', example_zh: '這個多少錢？' },
  { id: 'w014', cat: '數字與購物', vi: 'đắt', zh: '貴', note: '北部常用 đắt，南部亦常說 mắc', example_vi: 'Cái này hơi đắt.', example_zh: '這個有點貴。' },
  { id: 'w015', cat: '數字與購物', vi: 'rẻ', zh: '便宜', note: 'hỏi 聲調', example_vi: 'Quán này bán rất rẻ.', example_zh: '這間店賣得很便宜。' },
  { id: 'w016', cat: '數字與購物', vi: 'một', zh: '一', note: '基數詞', example_vi: 'Cho tôi một cái.', example_zh: '請給我一個。' },
  { id: 'w017', cat: '數字與購物', vi: 'hai', zh: '二', note: '基數詞', example_vi: 'Chúng tôi có hai người.', example_zh: '我們有兩個人。' },
  { id: 'w018', cat: '數字與購物', vi: 'tính tiền', zh: '結帳／買單', note: '餐廳常用', example_vi: 'Em ơi, tính tiền giúp anh.', example_zh: '店員，請幫我結帳。' },

  // 時間與日常
  { id: 'w019', cat: '時間與日常', vi: 'hôm nay', zh: '今天', note: '置句首或句尾', example_vi: 'Hôm nay trời đẹp quá.', example_zh: '今天天氣真好。' },
  { id: 'w020', cat: '時間與日常', vi: 'ngày mai', zh: '明天', note: '日期表達', example_vi: 'Ngày mai tôi đi làm.', example_zh: '明天我去上班。' },
  { id: 'w021', cat: '時間與日常', vi: 'bây giờ', zh: '現在', note: 'gi 南越近「ㄧ」／北越近「ㄗ」', example_vi: 'Bây giờ là mấy giờ?', example_zh: '現在幾點？' },
  { id: 'w022', cat: '時間與日常', vi: 'ngủ ngon', zh: '晚安／睡得好', note: '睡前常用', example_vi: 'Chúc bạn ngủ ngon.', example_zh: '祝你晚安。' },
  { id: 'w023', cat: '時間與日常', vi: 'đi làm', zh: '上班', note: '動詞片語', example_vi: 'Mỗi sáng tôi đi làm sớm.', example_zh: '我每天早上都很早去上班。' },
  { id: 'w024', cat: '時間與日常', vi: 'nghỉ ngơi', zh: '休息', note: '日常常用', example_vi: 'Cuối tuần tôi muốn nghỉ ngơi.', example_zh: '週末我想要休息。' },

  // 交通與問路
  { id: 'w025', cat: '交通與問路', vi: 'ở đâu', zh: '在哪裡', note: '問地點置於名詞後', example_vi: 'Nhà vệ sinh ở đâu?', example_zh: '洗手間在哪裡？' },
  { id: 'w026', cat: '交通與問路', vi: 'rẽ trái', zh: '左轉', note: '南越常說 quẹo trái', example_vi: 'Tới ngã tư thì rẽ trái.', example_zh: '到十字路口就左轉。' },
  { id: 'w027', cat: '交通與問路', vi: 'rẽ phải', zh: '右轉', note: '南越常說 quẹo phải', example_vi: 'Đi thẳng rồi rẽ phải.', example_zh: '直走然後右轉。' },
  { id: 'w028', cat: '交通與問路', vi: 'đi thẳng', zh: '直走', note: '指路必學', example_vi: 'Bạn đi thẳng một chút.', example_zh: '你再直走一下。' },
  { id: 'w029', cat: '交通與問路', vi: 'sân bay', zh: '機場', note: 's 南越微捲舌／北越「ㄙ」', example_vi: 'Tôi muốn đi sân bay.', example_zh: '我想去機場。' },
  { id: 'w030', cat: '交通與問路', vi: 'gần', zh: '近', note: '形容距離', example_vi: 'Quán cà phê rất gần đây.', example_zh: '咖啡廳離這裡很近。' }
]);
