/* 第 4 階段教材：生活高頻句型與情境對話 */
window.VLC_DATA.sentences = window.VLC_DATA.sentences.concat([
  // 問候與自我介紹
  { id: 's001', cat: '問候與寒暄', vi: 'Xin chào, hôm nay bạn khỏe không?', zh: '你好，你今天好嗎？', note: '對長輩可將 bạn 改為 anh/chị/cô/chú' },
  { id: 's002', cat: '問候與寒暄', vi: 'Tôi khỏe, cảm ơn bạn.', zh: '我很好，謝謝你。', note: '自然禮貌的回答' },
  { id: 's003', cat: '問候與寒暄', vi: 'Tôi đang học tiếng Việt.', zh: '我正在學越南語。', note: 'đang 表示正在進行' },
  { id: 's004', cat: '問候與寒暄', vi: 'Bạn có thể nói chậm một chút không?', zh: '你可以說慢一點嗎？', note: '聽不懂時超實用' },

  // 餐飲與點餐
  { id: 's005', cat: '餐飲與點餐', vi: 'Cho tôi một ly cà phê sữa đá.', zh: '請給我一杯冰煉乳咖啡。', note: 'Cho tôi + 數量 + 品項' },
  { id: 's006', cat: '餐飲與點餐', vi: 'Làm ơn cho ít đường và ít đá.', zh: '麻煩少糖、少冰。', note: 'ít 表示「少」' },
  { id: 's007', cat: '餐飲與點餐', vi: 'Món này ngon quá!', zh: '這道菜太好吃了！', note: 'quá 置句尾表示「太…」' },
  { id: 's008', cat: '餐飲與點餐', vi: 'Em ơi, tính tiền giúp anh.', zh: '店員，請幫我結帳。', note: '南越亦常說 chị ơi / cô ơi' },

  // 購物與殺價
  { id: 's009', cat: '購物與殺價', vi: 'Cái này bao nhiêu tiền?', zh: '這個多少錢？', note: '購物最常用問句' },
  { id: 's010', cat: '購物與殺價', vi: 'Hơi đắt, bớt một chút được không?', zh: '有點貴，可以便宜一點嗎？', note: 'bớt 表示減少／殺價' },
  { id: 's011', cat: '購物與殺價', vi: 'Tôi chỉ xem thôi, cảm ơn.', zh: '我只是看看而已，謝謝。', note: '不想買時禮貌婉拒' },
  { id: 's012', cat: '購物與殺價', vi: 'Có thể trả bằng thẻ không?', zh: '可以刷卡嗎？', note: '越南路邊攤多收現金' },

  // 交通與問路
  { id: 's013', cat: '交通與問路', vi: 'Xin hỏi nhà vệ sinh ở đâu?', zh: '請問洗手間在哪裡？', note: 'Xin hỏi 表示「請問」' },
  { id: 's014', cat: '交通與問路', vi: 'Đi thẳng rồi rẽ trái ở ngã tư.', zh: '直走然後在十字路口左轉。', note: '南越常用 quẹo trái' },
  { id: 's015', cat: '交通與問路', vi: 'Từ đây đến sân bay mất bao lâu?', zh: '從這裡到機場要多久？', note: 'mất bao lâu 問花費時間' },
  { id: 's016', cat: '交通與問路', vi: 'Làm ơn chở tôi đến địa chỉ này.', zh: '麻煩載我到這個地址。', note: '搭車出示地圖時使用' }
]);

window.VLC_DATA.dialogues = [
  {
    id: 'd001',
    title: '咖啡店點餐',
    cat: '餐飲與點餐',
    lines: [
      { spk: '店員', vi: 'Chào anh! Anh muốn uống gì ạ?', zh: '先生你好！請問你想喝什麼？' },
      { spk: '我', vi: 'Cho tôi một ly cà phê sữa đá, ít đường nhé.', zh: '請給我一杯冰煉乳咖啡，少糖喔。' },
      { spk: '店員', vi: 'Dạ, anh uống ở đây hay mang về?', zh: '好的，請問內用還是外帶？' },
      { spk: '我', vi: 'Tôi mang về. Bao nhiêu tiền vậy?', zh: '我外帶。請問多少錢？' },
      { spk: '店員', vi: 'Dạ, ba mươi nghìn đồng.', zh: '好的，三萬越南盾。' }
    ]
  },
  {
    id: 'd002',
    title: '市場買東西',
    cat: '購物與殺價',
    lines: [
      { spk: '我', vi: 'Cô ơi, cái này bao nhiêu tiền?', zh: '阿姨，這個多少錢？' },
      { spk: '老闆', vi: 'Cái đó một trăm năm mươi nghìn.', zh: '那個十五萬越南盾。' },
      { spk: '我', vi: 'Hơi đắt, bớt một chút được không cô?', zh: '有點貴，可以算便宜一點嗎？' },
      { spk: '老闆', vi: 'Thôi, bớt cho bạn còn một trăm hai mươi nghìn nhé.', zh: '好啦，算你十二萬就好。' },
      { spk: '我', vi: 'Dạ, cảm ơn cô nhiều!', zh: '好的，非常謝謝阿姨！' }
    ]
  },
  {
    id: 'd003',
    title: '街頭問路',
    cat: '交通與問路',
    lines: [
      { spk: '我', vi: 'Xin lỗi, cho tôi hỏi bến xe ở đâu?', zh: '不好意思，請問公車站在哪裡？' },
      { spk: '路人', vi: 'Bạn đi thẳng khoảng năm phút, rồi rẽ phải.', zh: '你直走大約五分鐘，然後右轉。' },
      { spk: '我', vi: 'Có gần đây không ạ?', zh: '離這裡近嗎？' },
      { spk: '路人', vi: 'Rất gần, đi bộ được.', zh: '很近，走路就可以到。' },
      { spk: '我', vi: 'Cảm ơn bạn rất nhiều!', zh: '非常謝謝你！' }
    ]
  }
];
