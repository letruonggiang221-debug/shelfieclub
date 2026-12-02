// Nội dung site Shelfie Club. Sửa file này rồi chạy `node src/build.js` để sinh lại HTML.

const site = {
  name: "Shelfie Club",
  domain: "shelfieclub.store",
  url: "https://shelfieclub.store",
  tagline: "Review mỹ phẩm, nước hoa & sáp thơm thật lòng",
  description:
    "Shelfie Club review chi tiết mỹ phẩm, nước hoa và sáp thơm: ảnh thật, video, điểm số, ưu nhược điểm và lời khuyên có nên mua hay không.",
  email: "hello@shelfieclub.store",
  author: "Shelfie Club",
};

const categories = [
  {
    slug: "my-pham",
    name: "Mỹ phẩm",
    short: "Skincare, trang điểm, chống nắng",
    description:
      "Serum, kem dưỡng, kem chống nắng, son... Mỗi bài review dùng thật ít nhất 2 tuần trước khi chấm điểm.",
    cover: "cosmetics-pink.jpg",
    icon: "✨",
  },
  {
    slug: "nuoc-hoa",
    name: "Nước hoa",
    short: "Nam, nữ, unisex",
    description:
      "Tầng hương, độ lưu hương, độ tỏa, dịp dùng và so sánh giữa các phiên bản EDT, EDP, Parfum.",
    cover: "perfume-spray.jpg",
    icon: "🌸",
  },
  {
    slug: "sap-thom",
    name: "Sáp thơm & nến",
    short: "Wax melts, nến thơm, sáp handmade",
    description:
      "Độ tỏa mùi trong phòng, thời gian dùng, giá mỗi giờ đốt và cách dùng cho đúng.",
    cover: "candle-eucalyptus.jpg",
    icon: "🕯️",
  },
];

// rating: 0–5 (nửa điểm được). video: ID YouTube. Ảnh nằm trong assets/img.
const reviews = [
  // ---------------- NƯỚC HOA ----------------
  {
    slug: "bleu-de-chanel-edp",
    category: "nuoc-hoa",
    brand: "Chanel",
    name: "Bleu de Chanel Eau de Parfum",
    title: "Review Bleu de Chanel EDP: chai nước hoa nam “an toàn” nhất có đáng tiền?",
    excerpt:
      "Mùi gỗ – cam chanh sạch sẽ, lưu hương 8–10 tiếng, hợp đi làm lẫn hẹn hò. Đắt nhưng khó chê.",
    date: "2026-11-28",
    rating: 4.5,
    price: "3.200.000 – 3.900.000đ / 100ml",
    hero: "bleu-de-chanel.jpg",
    gallery: ["bleu-de-chanel.jpg", "perfume-spray.jpg", "perfume-black-gold.jpg"],
    videos: ["HK6Zz_5_zPQ", "yaCjiHfgBvQ"],
    scores: { "Mùi hương": 4.5, "Lưu hương": 4.5, "Độ tỏa": 4, "Giá / giá trị": 3.5, "Thiết kế": 5 },
    specs: {
      "Nhóm hương": "Gỗ thơm – cam chanh",
      "Hương đầu": "Bưởi, chanh vàng, bạc hà, tiêu hồng",
      "Hương giữa": "Gừng, nhục đậu khấu, hoa nhài, iso E super",
      "Hương cuối": "Hương trầm, gỗ tuyết tùng, gỗ đàn hương, hoắc hương",
      "Nồng độ": "Eau de Parfum",
      "Năm ra mắt": "2014",
      "Dịp dùng": "Đi làm, hẹn hò, tiệc tối",
    },
    pros: [
      "Mùi sạch, sang, gần như không ai ghét",
      "Lưu hương 8–10 tiếng trên da, cả ngày trên áo",
      "Hợp cả 4 mùa, dùng được từ 20 đến 50 tuổi",
      "Chai thủy tinh đen nặng tay, nắp nam châm rất đã",
    ],
    cons: [
      "Quá phổ biến, dễ “đụng hàng” ở văn phòng",
      "Giá cao, 50ml mua lẻ khá chát",
      "Độ tỏa 2 tiếng đầu khá mạnh, xịt 2 nhát là đủ",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Bleu de Chanel ra mắt bản EDT năm 2010, bản EDP năm 2014 và Parfum năm 2018. Bản EDP là bản cân bằng nhất: ấm hơn EDT, nhưng không quá nặng gỗ như Parfum. Đây cũng là bản mình dùng hết hai chai 100ml trong ba năm qua nên review này là trải nghiệm dài hạn.",
          "Chai 100ml mua chính hãng tại Việt Nam dao động 3,2–3,9 triệu tùy thời điểm khuyến mãi. Hàng xách tay rẻ hơn khoảng 20% nhưng cần chọn nơi uy tín vì Bleu là chai bị làm giả nhiều nhất.",
        ],
      },
      {
        h: "Mùi hương thực tế",
        p: [
          "10 phút đầu là cam chanh tươi pha bạc hà, rất “sáng”. Sau 30 phút gừng và hương trầm nổi lên, mùi chuyển sang ấm, hơi cay. Từ tiếng thứ 2 trở đi là lớp gỗ tuyết tùng – đàn hương mịn, đây mới là mùi mà người đối diện nhớ về bạn.",
          "So với EDT, EDP ít chua hơn, ngọt gỗ hơn và bám lâu hơn khoảng 2 tiếng. So với Parfum, EDP tươi hơn và dễ xịt ban ngày hơn.",
        ],
      },
      {
        h: "Lưu hương & độ tỏa",
        p: [
          "Thử ở Sài Gòn 32°C: xịt 2 nhát cổ + 1 nhát cổ tay lúc 7h sáng, 15h vẫn ngửi rõ khi cúi xuống, 18h còn mùi gỗ nhẹ trên áo. Độ tỏa mạnh trong 2 tiếng đầu (người ngồi cách 1m ngửi thấy), sau đó thu lại thành vòng 30–50cm.",
          "Mùa lạnh Hà Nội, 3 nhát là hợp lý. Mùa nóng chỉ nên 2 nhát vì hương trầm gặp mồ hôi hơi gắt.",
        ],
      },
    ],
    verdict:
      "Nếu anh em chỉ mua một chai nước hoa nam để dùng mọi dịp, Bleu de Chanel EDP vẫn là câu trả lời ít rủi ro nhất. Trừ điểm vì giá và vì quá nhiều người dùng. Ai muốn khác biệt hơn hãy xem Dior Sauvage Elixir hoặc Versace Eros.",
    bestFor: "Dân văn phòng, người mới chơi nước hoa, quà tặng.",
  },
  {
    slug: "versace-eros-edt",
    category: "nuoc-hoa",
    brand: "Versace",
    name: "Versace Eros Eau de Toilette",
    title: "Review Versace Eros EDT: ngọt bạc hà – vani, chai “sát gái” giá mềm",
    excerpt:
      "Mùi ngọt mát rất bắt mũi, tỏa mạnh, giá chỉ bằng một nửa Bleu. Hợp đi chơi tối hơn đi làm.",
    date: "2026-11-24",
    rating: 4,
    price: "1.700.000 – 2.300.000đ / 100ml",
    hero: "versace-eros.jpg",
    gallery: ["versace-eros.jpg", "perfume-clear.jpg", "perfume-silver-cap.jpg"],
    videos: ["JIodraYbv-E", "gZBCj0Bk9Vw"],
    scores: { "Mùi hương": 4, "Lưu hương": 4, "Độ tỏa": 4.5, "Giá / giá trị": 4.5, "Thiết kế": 4 },
    specs: {
      "Nhóm hương": "Phương Đông – hương thơm ngọt (fougère)",
      "Hương đầu": "Bạc hà, táo xanh, chanh vàng",
      "Hương giữa": "Đậu tonka, phong lữ, hổ phách",
      "Hương cuối": "Vani, gỗ tuyết tùng, rêu sồi, cỏ hương bài",
      "Nồng độ": "Eau de Toilette",
      "Năm ra mắt": "2012",
      "Dịp dùng": "Đi chơi tối, hẹn hò, club",
    },
    pros: [
      "Ngọt mát, trẻ trung, phái nữ phản hồi rất tốt",
      "Độ tỏa thuộc hàng mạnh nhất phân khúc",
      "Giá dễ chịu, hay sale sâu dịp 11/11, Black Friday",
      "Chai xanh ngọc đầu Medusa nhìn rất “Versace”",
    ],
    cons: [
      "Ngọt vani khá gắt khi trời nóng, xịt nhiều dễ gây nhức đầu",
      "Không hợp môi trường văn phòng kín",
      "Hương đầu bạc hà bay nhanh, sau 1 tiếng chỉ còn vani – tonka",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Eros là chai bán chạy nhất của Versace và là một trong ba chai nam được mua nhiều nhất tại Việt Nam cùng Bleu de Chanel và Dior Sauvage. Dòng Eros có EDT (2012), EDP (2020) và Parfum (2021). Bài này review bản EDT gốc, chai 100ml dùng được 8 tháng.",
        ],
      },
      {
        h: "Mùi hương thực tế",
        p: [
          "Xịt lên là bạc hà mát lạnh pha táo xanh, kiểu kẹo cao su cao cấp. Khoảng 20 phút sau tonka và vani lên, mùi chuyển ngọt ấm. Phần ngọt này chính là lý do Eros được gọi là chai “sát gái”: ngọt nhưng vẫn nam tính nhờ lớp gỗ và rêu sồi bên dưới.",
          "Ở phòng máy lạnh, Eros thơm rất đẹp. Ở ngoài trời 35°C, vani hơi ngấy, nên chỉ xịt 1–2 nhát.",
        ],
      },
      {
        h: "Lưu hương & độ tỏa",
        p: [
          "Trên da 6–7 tiếng, trên áo đến hôm sau. Độ tỏa rất mạnh trong 3 tiếng đầu: xịt 3 nhát là cả thang máy biết bạn vừa đi qua. Đây là điểm cộng khi đi chơi tối, nhưng là điểm trừ khi đi làm.",
        ],
      },
    ],
    verdict:
      "Eros EDT là chai đáng tiền nhất nếu bạn thích mùi ngọt mát trẻ trung và hay đi chơi tối. Nếu cần chai đi làm hằng ngày, chọn Bleu de Chanel hoặc Eros bản EDP ấm và kín hơn.",
    bestFor: "Nam 20–30 tuổi, đi chơi tối, hẹn hò.",
  },
  {
    slug: "marc-jacobs-daisy-edt",
    category: "nuoc-hoa",
    brand: "Marc Jacobs",
    name: "Marc Jacobs Daisy Eau de Toilette",
    title: "Review Marc Jacobs Daisy: chai nước hoa nữ “hoa cúc” dễ thương, nhẹ nhàng cho đi học đi làm",
    excerpt:
      "Hương hoa trái tươi mát, nhẹ, không nồng. Lưu hương chỉ 4–5 tiếng nhưng bù lại rất dễ dùng và chai cực đẹp.",
    date: "2026-11-20",
    rating: 4,
    price: "1.900.000 – 2.600.000đ / 100ml",
    hero: "marc-jacobs-daisy.jpg",
    gallery: ["marc-jacobs-daisy.jpg", "perfume-clear.jpg", "perfume-spray.jpg"],
    videos: ["LoDEqIT24lE", "iEVzezAgmH4"],
    scores: { "Mùi hương": 4, "Lưu hương": 3, "Độ tỏa": 3.5, "Giá / giá trị": 4, "Thiết kế": 5 },
    specs: {
      "Nhóm hương": "Hoa cỏ – trái cây",
      "Hương đầu": "Dâu rừng, lá violet, bưởi hồng",
      "Hương giữa": "Hoa dành dành, hoa violet, hoa nhài",
      "Hương cuối": "Xạ hương trắng, vani, gỗ",
      "Nồng độ": "Eau de Toilette",
      "Năm ra mắt": "2007",
      "Dịp dùng": "Đi học, đi làm, ban ngày",
    },
    pros: [
      "Mùi sạch, tươi, trẻ trung, không gây khó chịu cho người xung quanh",
      "Nắp hoa cúc là một trong những thiết kế chai nổi tiếng nhất",
      "Giá hợp lý cho chai nữ của thương hiệu thời trang",
      "Dòng Daisy có rất nhiều bản (Love, Dream, Wild) để thử tiếp",
    ],
    cons: [
      "Lưu hương ngắn, phải mang theo xịt lại buổi chiều",
      "Mùi khá “đại trà”, ít cá tính",
      "Hương đầu dâu hơi ngọt với người thích hương sạch",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Daisy ra mắt năm 2007 và đến giờ vẫn nằm trong top nước hoa nữ bán chạy toàn cầu. Lý do rất đơn giản: mùi dễ chịu, chai đẹp, giá vừa phải. Mình dùng hết chai 50ml trong 5 tháng, chủ yếu xịt đi làm buổi sáng.",
        ],
      },
      {
        h: "Mùi hương thực tế",
        p: [
          "Mở đầu là dâu rừng pha lá violet xanh mát, không hề ngọt gắt. Sau 15 phút hoa violet và hoa dành dành lên, mùi mềm và “phấn” nhẹ. Hương cuối là xạ hương trắng sạch như quần áo vừa giặt. Tổng thể là mùi của một cô gái gọn gàng, dễ mến, không có ý định gây chú ý.",
        ],
      },
      {
        h: "Lưu hương & độ tỏa",
        p: [
          "Điểm yếu lớn nhất: 4–5 tiếng trên da, tỏa nhẹ trong vòng 30cm. Mình xịt lại một lần lúc 13h thì thơm đến tối. Chai 100ml vì thế hết nhanh hơn các chai EDP cùng giá. Nếu cần lưu hương dài, Daisy Eau So Fresh hoặc Daisy Love EDP bám tốt hơn.",
        ],
      },
    ],
    verdict:
      "Daisy là lựa chọn an toàn cho bạn nữ mới dùng nước hoa hoặc làm quà tặng. Chấp nhận lưu hương ngắn để đổi lấy mùi dễ chịu và chai để bàn trang điểm rất đẹp.",
    bestFor: "Nữ 18–28 tuổi, dùng ban ngày, quà tặng.",
  },
  {
    slug: "valentino-uomo-born-in-roma",
    category: "nuoc-hoa",
    brand: "Valentino",
    name: "Valentino Uomo Born in Roma EDT",
    title: "Review Valentino Uomo Born in Roma: oải hương – vani hiện đại, chai nam đáng mua nhất tầm 2 triệu",
    excerpt:
      "Mùi ấm ngọt kiểu Ý, hợp thời trang, chai đinh tán rất ngầu. Tỏa vừa phải nên đi làm được, lưu hương 7 tiếng.",
    date: "2026-11-15",
    rating: 4.5,
    price: "2.000.000 – 2.700.000đ / 100ml",
    hero: "valentino-born-in-roma.jpg",
    gallery: ["valentino-born-in-roma.jpg", "perfume-black-gold.jpg", "perfume-silver-cap.jpg"],
    videos: ["uSHGqp-0f54", "9sfebb9Xg6Y"],
    scores: { "Mùi hương": 4.5, "Lưu hương": 4, "Độ tỏa": 4, "Giá / giá trị": 4.5, "Thiết kế": 4.5 },
    specs: {
      "Nhóm hương": "Phương Đông – hương thơm (fougère)",
      "Hương đầu": "Gừng, xô thơm, tiêu đen",
      "Hương giữa": "Oải hương, phong lữ, cỏ hương bài",
      "Hương cuối": "Vani, đậu tonka, hổ phách",
      "Nồng độ": "Eau de Toilette",
      "Năm ra mắt": "2019",
      "Dịp dùng": "Đi làm, đi chơi, mùa lạnh",
    },
    pros: [
      "Mùi vừa ấm vừa sạch, khác biệt với Bleu và Eros",
      "Độ tỏa vừa phải, xịt 3 nhát đi làm không ai phàn nàn",
      "Giá tốt so với chất lượng, hay có khuyến mãi",
      "Chai thủy tinh đinh tán Rockstud đặc trưng của Valentino",
    ],
    cons: [
      "Trời nóng vani hơi ngọt, hợp mùa lạnh hơn",
      "Hương giữa oải hương có người thấy hơi “xà phòng”",
      "Nhiều bản mở rộng (Intense, Extradose, Ruby) dễ gây rối khi chọn",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Born in Roma là dòng nước hoa đưa Valentino trở lại bản đồ nước hoa nam từ 2019. Bản Uomo EDT gốc có mùi oải hương – vani với lớp gừng cay ở đầu, tạo cảm giác hiện đại hơn các chai fougère cổ điển. Mình dùng chai 100ml được 6 tháng, chủ yếu buổi tối và mùa lạnh.",
        ],
      },
      {
        h: "Mùi hương thực tế",
        p: [
          "Mở đầu gừng và tiêu đen cay nhẹ, kèm xô thơm xanh. Sau 20 phút oải hương sạch lên, pha cỏ hương bài khói nhẹ. Từ tiếng thứ 2, vani và tonka bao lấy mọi thứ, mùi ấm, mềm và hơi ngọt nhưng không ngấy như Eros. Đây là mùi của áo khoác len, cà phê và tối cuối tuần.",
        ],
      },
      {
        h: "Lưu hương & độ tỏa",
        p: [
          "Trên da 6–7 tiếng, trên áo 1–2 ngày. Độ tỏa vừa phải: 2 tiếng đầu người ngồi cạnh ngửi thấy, sau đó thu lại gần da. Vì tỏa không quá mạnh nên đi làm dùng thoải mái, khác với Eros.",
        ],
      },
    ],
    verdict:
      "Nếu đã có Bleu hoặc Sauvage và muốn chai thứ hai ấm hơn, khác biệt hơn, Born in Roma là lựa chọn mình giới thiệu nhiều nhất năm nay. Giá tốt, mùi đẹp, chai đẹp.",
    bestFor: "Nam 22–35 tuổi, mùa lạnh, đi làm lẫn đi chơi.",
  },

  // ---------------- MỸ PHẨM ----------------
  {
    slug: "the-ordinary-niacinamide-10-zinc-1",
    category: "my-pham",
    brand: "The Ordinary",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    title: "Review The Ordinary Niacinamide 10% + Zinc 1%: serum 250k giảm dầu, mờ thâm có thật sự hiệu quả?",
    excerpt:
      "Dùng 8 tuần: da bớt bóng dầu rõ sau 2 tuần, thâm mụn mờ chậm hơn. Kết cấu hơi nhớt, nhưng giá quá tốt.",
    date: "2026-11-26",
    rating: 4,
    price: "220.000 – 290.000đ / 30ml",
    hero: "the-ordinary.jpg",
    gallery: ["the-ordinary.jpg", "serum-dropper.jpg", "serum-shelf.jpg"],
    videos: ["iHCLVi3pMP0", "apRFI8a7CMc"],
    scores: { "Hiệu quả": 4, "Kết cấu": 3, "Thành phần": 4.5, "Giá / giá trị": 5, "Bao bì": 3.5 },
    specs: {
      "Loại sản phẩm": "Serum",
      "Thành phần chính": "Niacinamide 10%, Zinc PCA 1%",
      "Hợp da": "Da dầu, hỗn hợp, da mụn nhẹ",
      "Không hợp": "Da khô, da rất nhạy cảm (nồng độ cao)",
      "Dung tích": "30ml (có bản 60ml)",
      "Dùng khi": "Sáng và tối, sau toner, trước kem dưỡng",
      "Thời gian thử": "8 tuần",
    },
    pros: [
      "Giảm bóng dầu rõ sau 2 tuần, lỗ chân lông nhìn mịn hơn",
      "Không mùi, không cồn, không hương liệu",
      "Giá rẻ nhất trong nhóm niacinamide nồng độ cao",
      "Dùng được cả sáng lẫn tối, kết hợp tốt với chống nắng",
    ],
    cons: [
      "Kết cấu nhớt, hơi vón khi thoa chồng nhiều lớp",
      "10% là nồng độ cao, da nhạy cảm có thể đỏ, châm chích vài ngày đầu",
      "Mờ thâm chậm, cần 6–8 tuần mới thấy",
      "Chai ống hút thủy tinh dễ vỡ khi mang đi",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Đây là sản phẩm bán chạy nhất của The Ordinary và là serum được hỏi nhiều nhất trên Shelfie Club. Niacinamide (vitamin B3) giúp kiểm soát dầu, củng cố hàng rào da và làm sáng thâm; Zinc PCA hỗ trợ giảm dầu và kháng khuẩn nhẹ. Nồng độ 10% cao hơn mức 2–5% thường thấy, nên hiệu quả nhanh nhưng cũng dễ kích ứng hơn.",
        ],
      },
      {
        h: "Trải nghiệm 8 tuần",
        p: [
          "Da mình hỗn hợp thiên dầu, vùng chữ T bóng từ trưa. Tuần 1–2: thoa 3–4 giọt sáng tối, cảm giác hơi châm chích 2 ngày đầu rồi hết. Đến cuối tuần 2 vùng mũi giảm bóng rõ, giấy thấm dầu dùng ít hơn một nửa. Tuần 4: mụn ẩn vùng cằm giảm, thâm mụn cũ sáng nhẹ. Tuần 8: thâm mờ khoảng 40–50% theo ảnh chụp cùng điều kiện ánh sáng, không hết hẳn.",
          "Kết cấu là điểm trừ: dạng gel nhớt, nếu thoa nhiều hoặc chồng ngay kem chống nắng sẽ vón. Cách khắc phục: dùng 2–3 giọt, chờ 1 phút rồi mới thoa bước tiếp.",
        ],
      },
      {
        h: "Ai nên mua, ai nên tránh",
        p: [
          "Nên mua: da dầu, hỗn hợp, mụn nhẹ, ngân sách dưới 300k. Nên tránh: da khô, da đang bong tróc, đang dùng tretinoin liều cao. Nếu da nhạy cảm, bắt đầu bằng niacinamide 5% (Good Molecules, Paula's Choice) rồi mới lên 10%.",
        ],
      },
    ],
    verdict:
      "Hiệu quả giảm dầu xứng đáng 5 sao với mức giá này; trừ điểm vì kết cấu và tốc độ mờ thâm. Chai nên có trong routine của bất kỳ bạn nào da dầu, với điều kiện kiên nhẫn ít nhất 6 tuần.",
    bestFor: "Da dầu, hỗn hợp, sinh viên và người mới bắt đầu skincare.",
  },
  {
    slug: "lancome-labsolu-rouge",
    category: "my-pham",
    brand: "Lancôme",
    name: "Lancôme L'Absolu Rouge Cream",
    title: "Review son Lancôme L'Absolu Rouge Cream: dưỡng ẩm, lên màu chuẩn, có đáng 1 triệu?",
    excerpt:
      "Chất son kem mượt, không khô môi, màu 196 French Touch rất hợp da châu Á. Lưu màu 4 tiếng, cần dặm sau khi ăn.",
    date: "2026-11-18",
    rating: 4,
    price: "950.000 – 1.150.000đ / 3.4g",
    hero: "lancome-lipstick.jpg",
    gallery: ["lancome-lipstick.jpg", "lipstick-smears.jpg", "lipsticks-assorted.jpg"],
    videos: ["Iq6sdpmeqoA", "kMfeVFiuzx0"],
    scores: { "Màu sắc": 4.5, "Độ mượt": 5, "Lưu màu": 3, "Giá / giá trị": 3.5, "Bao bì": 4.5 },
    specs: {
      "Loại sản phẩm": "Son thỏi dạng kem (cream)",
      "Chất son": "Kem bóng nhẹ, dưỡng ẩm",
      "Màu thử": "196 French Touch, 176 Ma Grenadille",
      "Lưu màu": "3–4 tiếng, không bền sau khi ăn",
      "Mùi": "Hương hoa nhẹ, bay sau vài phút",
      "Trọng lượng": "3.4g",
      "Thời gian thử": "6 tuần",
    },
    pros: [
      "Chất son mượt, có dưỡng, môi khô thoa vẫn đẹp",
      "Bảng màu rộng, màu đỏ cam và hồng đất rất hợp da vàng",
      "Vỏ son đen vàng sang, nắp nam châm chắc",
      "Thoa một lớp lên đủ màu, không cần tô nhiều lần",
    ],
    cons: [
      "Lưu màu ngắn, ăn uống xong phải dặm lại",
      "Chất kem dễ lem ra ngoài viền môi nếu không dùng chì kẻ",
      "Giá cao hơn son matte cùng hãng có cùng độ bền màu",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "L'Absolu Rouge là dòng son biểu tượng của Lancôme với ba chất: Cream (kem dưỡng), Matte (lì) và Drama Ink (kem lì dạng lỏng). Bài này review bản Cream vì đây là bản hợp môi khô và hợp mùa lạnh nhất. Mình dùng hai màu trong 6 tuần, thoa 4–5 lần/tuần.",
        ],
      },
      {
        h: "Màu sắc & chất son",
        p: [
          "196 French Touch là đỏ cam ánh san hô, lên môi tươi nhưng không chói, hợp cả tông da sáng và da ngăm. 176 Ma Grenadille là hồng đất dùng đi làm hằng ngày. Chất son trượt mượt, thoa một lớp là lên đủ màu, cảm giác như có lớp dầu dưỡng bên trong nên môi mềm cả ngày.",
          "Điểm cần lưu ý: vì là son kem bóng nhẹ nên dễ lem. Mình dùng kèm chì kẻ môi cùng tông thì giải quyết được.",
        ],
      },
      {
        h: "Độ bền màu",
        p: [
          "Thoa 8h sáng, uống cà phê 9h là mất khoảng 30% màu ở lòng môi, viền môi vẫn giữ. Ăn trưa xong gần như phải thoa lại. Tính ra lưu màu 3–4 tiếng, bình thường với son dưỡng dạng kem nhưng kém son matte và son kem lì.",
        ],
      },
    ],
    verdict:
      "Mua nếu bạn ưu tiên cảm giác thoa và môi không khô, chấp nhận dặm lại sau bữa ăn. Nếu cần lưu màu cả ngày, chọn L'Absolu Rouge Drama Ink cùng hãng hoặc các dòng son kem lì Hàn Quốc giá bằng một phần ba.",
    bestFor: "Môi khô, đi làm, đi tiệc, thích son thỏi cao cấp.",
  },
  {
    slug: "cerave-moisturizing-cream",
    category: "my-pham",
    brand: "CeraVe",
    name: "CeraVe Moisturizing Cream",
    title: "Review CeraVe Moisturizing Cream: hũ kem dưỡng “quốc dân” cho da khô, dùng cả mặt lẫn body",
    excerpt:
      "Ceramide + hyaluronic acid, không mùi, không cồn. Dưỡng ẩm tốt, phục hồi da sau treatment, nhưng hơi nặng với da dầu.",
    date: "2026-11-10",
    rating: 4.5,
    price: "350.000 – 520.000đ / 340g",
    hero: "cream-smear.jpg",
    gallery: ["cream-smear.jpg", "cream-jar-hand.jpg", "lotion-tube.jpg"],
    videos: ["Lo3eS0qmxvk", "hWNyM1Crogs"],
    scores: { "Hiệu quả": 4.5, "Kết cấu": 4, "Thành phần": 5, "Giá / giá trị": 5, "Bao bì": 3.5 },
    specs: {
      "Loại sản phẩm": "Kem dưỡng ẩm mặt và toàn thân",
      "Thành phần chính": "3 ceramide thiết yếu, hyaluronic acid, công nghệ MVE",
      "Hợp da": "Da khô, da nhạy cảm, da đang phục hồi",
      "Không hợp": "Da dầu mụn (dễ bí nếu thoa dày)",
      "Dung tích": "340g (có bản 50ml, 454g)",
      "Mùi": "Không mùi",
      "Thời gian thử": "3 tháng",
    },
    pros: [
      "Dưỡng ẩm bền 8–10 tiếng, da không căng rát buổi sáng",
      "Không hương liệu, không cồn, không paraben, hợp da nhạy cảm",
      "Hũ 340g dùng cho cả mặt và body, tính ra rất rẻ",
      "Phục hồi tốt khi da bong tróc vì retinol hoặc BHA",
    ],
    cons: [
      "Kết cấu đặc, thoa mặt mùa nóng hơi bí với da dầu",
      "Hũ mở nắp lấy tay dễ nhiễm khuẩn, nên dùng thìa",
      "Hàng giả, hàng kém chất lượng xuất hiện nhiều trên sàn thương mại điện tử",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "CeraVe Moisturizing Cream là hũ kem được bác sĩ da liễu khuyên dùng nhiều nhất cho da khô và da đang tổn thương hàng rào. Công nghệ MVE giải phóng ceramide từ từ trong 24 tiếng. Mình dùng hũ 340g trong 3 tháng, buổi tối cho mặt và sau khi tắm cho body.",
        ],
      },
      {
        h: "Trải nghiệm",
        p: [
          "Kem màu trắng đặc, không mùi, mất khoảng 1–2 phút để thấm, sau đó da mềm và có lớp màng mỏng không nhờn. Buổi sáng dậy da không căng, không bong vảy ở khóe mũi như trước. Tuần dùng tretinoin bị đỏ bong, thoa dày lớp này 3 tối là dịu.",
          "Với da hỗn hợp, mùa nóng mình chỉ thoa vùng má, tránh vùng chữ T. Da dầu mụn nên chọn CeraVe PM Lotion mỏng nhẹ hơn.",
        ],
      },
      {
        h: "Cách mua đúng hàng",
        p: [
          "Hàng chính hãng Việt Nam do L'Oréal phân phối, tem phụ tiếng Việt, hũ nhựa nắp xanh. Giá dưới 300k cho hũ 340g gần như chắc chắn là hàng không rõ nguồn gốc. Mua ở nhà thuốc lớn, Guardian, Watsons hoặc gian hàng chính hãng trên sàn.",
        ],
      },
    ],
    verdict:
      "Hũ kem dưỡng đáng mua nhất phân khúc dưới 500k cho da khô và da nhạy cảm. Da dầu hãy chọn bản lotion. Đây là sản phẩm mình luôn có sẵn một hũ trong nhà.",
    bestFor: "Da khô, da nhạy cảm, người đang dùng retinol/BHA, dùng body.",
  },
  {
    slug: "anessa-perfect-uv-sunscreen-skincare-milk",
    category: "my-pham",
    brand: "Anessa (Shiseido)",
    name: "Anessa Perfect UV Sunscreen Skincare Milk SPF50+ PA++++",
    title: "Review kem chống nắng Anessa Perfect UV Skincare Milk: chống nước, không bóng, đáng từng đồng?",
    excerpt:
      "Kem chống nắng Nhật bán chạy nhất tại Việt Nam. Màng lọc mạnh, càng đổ mồ hôi càng bám, finish khô ráo. Hơi khô với da khô.",
    date: "2026-11-05",
    rating: 4.5,
    price: "550.000 – 750.000đ / 60ml",
    hero: "lotion-hands.jpg",
    gallery: ["lotion-hands.jpg", "lotion-tube.jpg", "cosmetics-pink.jpg"],
    videos: ["kr12zDqenUE", "zMBfBCTYdWA"],
    scores: { "Bảo vệ": 5, "Kết cấu": 4.5, "Thành phần": 4, "Giá / giá trị": 4, "Bao bì": 4 },
    specs: {
      "Loại sản phẩm": "Kem chống nắng dạng sữa (milk)",
      "Chỉ số": "SPF50+ PA++++",
      "Màng lọc": "Vật lý + hóa học (hybrid)",
      "Hợp da": "Da dầu, hỗn hợp, da thường, hoạt động ngoài trời",
      "Không hợp": "Da rất khô, da nhạy cảm với cồn",
      "Dung tích": "60ml",
      "Tẩy trang": "Cần tẩy trang dầu hoặc sữa rửa mặt mạnh",
    },
    pros: [
      "Công nghệ Auto Repair: gặp mồ hôi, nước, nhiệt độ màng chống nắng càng đều",
      "Finish khô ráo, không bóng, không bệt khi đánh phấn lên",
      "Không nâng tông, không vệt trắng trên da ngăm",
      "Chai nhỏ 60ml bỏ túi tiện mang đi",
    ],
    cons: [
      "Có cồn, da khô thấy hơi căng nếu không dưỡng ẩm kỹ trước",
      "Mùi cồn nhẹ lúc mới thoa",
      "Giá cao, 60ml dùng cả mặt lẫn tay hết trong 5–6 tuần",
      "Phải tẩy trang kỹ, nếu không dễ bí",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Anessa vàng là kem chống nắng Nhật số 1 tại Việt Nam nhiều năm liền. Bản Skincare Milk phiên bản mới có thêm thành phần dưỡng da và công nghệ Auto Repair, cải thiện điểm trừ “khô” của các đời trước. Mình dùng chai 60ml trong 6 tuần, bao gồm 2 lần đi biển.",
        ],
      },
      {
        h: "Trải nghiệm",
        p: [
          "Kem dạng sữa lỏng, lắc trước khi dùng, thoa rất nhanh và thấm trong 30 giây. Sau 2 phút da khô ráo như không thoa gì, lên phấn cực mượt. Đi biển 4 tiếng, bôi lại 1 lần, không hề cháy nắng, trong khi bạn đi cùng dùng kem phổ thông thì đỏ vai.",
          "Da khô ở vùng má hơi căng vào cuối ngày, khắc phục bằng cách thoa serum HA và kem dưỡng mỏng trước. Tẩy trang cần dầu hoặc nước tẩy trang mạnh vì kem bám rất tốt.",
        ],
      },
      {
        h: "So sánh nhanh",
        p: [
          "So với Skin Aqua UV Moisture Gel (150k): Anessa bám tốt hơn hẳn khi đổ mồ hôi, nhưng Skin Aqua dịu hơn cho da khô và rẻ hơn 4 lần. So với La Roche-Posay Anthelios UVMune 400: LRP không cồn, hợp da nhạy cảm hơn nhưng finish hơi bóng.",
        ],
      },
    ],
    verdict:
      "Kem chống nắng tốt nhất mình từng dùng cho ngày nắng gắt, đi biển, chơi thể thao. Da khô hoặc nhạy cảm với cồn hãy cân nhắc bản Mild Milk (màu bạc) hoặc La Roche-Posay.",
    bestFor: "Da dầu, hỗn hợp, hoạt động ngoài trời, đi biển.",
  },

  // ---------------- SÁP THƠM & NẾN ----------------
  {
    slug: "yankee-candle-wax-melts-clean-cotton",
    category: "sap-thom",
    brand: "Yankee Candle",
    name: "Yankee Candle Wax Melts – Clean Cotton",
    title: "Review sáp thơm Yankee Candle Wax Melts Clean Cotton: mùi vải sạch, tỏa cả phòng 25m²",
    excerpt:
      "Miếng sáp 22g đốt được 8 tiếng, mùi quần áo vừa giặt rất dễ chịu, hợp phòng ngủ. Cần đèn xông sáp riêng.",
    date: "2026-11-30",
    rating: 4.5,
    price: "90.000 – 130.000đ / miếng 22g",
    hero: "wax-block.jpg",
    gallery: ["wax-block.jpg", "wax-tray.jpg", "candle-marble.jpg"],
    videos: ["NzeMbP2sXSg", "FdqPpsS8oVU"],
    scores: { "Mùi hương": 4.5, "Độ tỏa": 4.5, "Thời gian dùng": 4, "Giá / giá trị": 4, "Bao bì": 4 },
    specs: {
      "Loại sản phẩm": "Sáp thơm dạng miếng (wax melt / tart)",
      "Trọng lượng": "22g / miếng",
      "Thời gian tỏa hương": "Khoảng 8 tiếng mỗi miếng",
      "Mùi": "Clean Cotton: vải sạch, hoa trắng, xạ hương nhẹ",
      "Cách dùng": "Đặt lên đèn xông sáp điện hoặc đèn nến tealight",
      "Phù hợp": "Phòng ngủ, phòng làm việc 15–25m²",
      "Mùi khác đã thử": "Midsummer's Night, Black Cherry, Vanilla Cupcake",
    },
    pros: [
      "Mùi vải sạch rất dễ chịu, không ngọt gắt, ai cũng dùng được",
      "Tỏa khắp phòng 25m² sau 15 phút bật đèn",
      "Không khói, không lửa nếu dùng đèn điện, an toàn hơn nến",
      "Giá mỗi giờ thơm rẻ hơn nến thơm cùng hãng",
    ],
    cons: [
      "Phải mua thêm đèn xông sáp (150–400k)",
      "Sau 6–8 tiếng mùi nhạt dần, phải thay sáp, gỡ sáp cũ hơi lích kích",
      "Hàng ở Việt Nam chủ yếu xách tay, giá chênh nhiều giữa các shop",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Wax melt là miếng sáp thơm không bấc, đặt lên đèn xông để sáp tan và tỏa hương. Ưu điểm so với nến: không khói, không muội, chia nhỏ liều, đổi mùi dễ. Yankee Candle là hãng wax melt phổ biến nhất, mỗi miếng 22g. Mình thử 6 mùi trong 2 tháng, bài này tập trung vào Clean Cotton, mùi mình mua lại nhiều nhất.",
        ],
      },
      {
        h: "Mùi hương & độ tỏa",
        p: [
          "Clean Cotton là mùi quần áo trắng vừa phơi nắng: hoa trắng nhẹ, xạ hương sạch, một chút cam chanh. Trong phòng ngủ 18m² dùng đèn điện 25W, 10 phút là mùi lan khắp phòng, đậm vừa phải, không nhức đầu. Phòng khách 30m² thì mùi nhạt hơn, nên dùng 1,5 miếng.",
          "Mùi giữ đậm trong 5–6 tiếng đầu, sau 8 tiếng chỉ còn thoang thoảng. Mỗi miếng mình thường dùng 2 tối, mỗi tối 4 tiếng.",
        ],
      },
      {
        h: "Mẹo dùng",
        p: [
          "Dùng đèn điện có công tắc hẹn giờ để tránh quên. Thay sáp bằng cách bật đèn 1–2 phút cho mềm đáy rồi lấy ra, hoặc để sáp nguội cứng rồi dùng dây lót silicon. Không đổ sáp vào bồn rửa vì sẽ nghẹt ống.",
        ],
      },
    ],
    verdict:
      "Nếu muốn phòng lúc nào cũng thơm mùi sạch mà không lo lửa, Yankee wax melts Clean Cotton cộng một chiếc đèn xông điện là bộ đôi đáng đầu tư nhất. Mùi Midsummer's Night cho nam và Black Cherry cho ai thích ngọt cũng rất đáng thử.",
    bestFor: "Phòng ngủ, phòng làm việc, người thích mùi sạch không ngọt.",
  },
  {
    slug: "bath-body-works-mahogany-teakwood-3-wick",
    category: "sap-thom",
    brand: "Bath & Body Works",
    name: "Bath & Body Works Mahogany Teakwood 3-Wick Candle",
    title: "Review nến thơm Bath & Body Works Mahogany Teakwood: mùi gỗ sang “kiểu khách sạn 5 sao”",
    excerpt:
      "Nến 3 bấc 411g, đốt 25–45 tiếng, mùi gỗ gụ – gỗ tếch rất nam tính. Tỏa mạnh, thích hợp phòng khách rộng.",
    date: "2026-11-22",
    rating: 4.5,
    price: "550.000 – 750.000đ / 411g (sale còn 350k)",
    hero: "candle-jar-match.jpg",
    gallery: ["candle-jar-match.jpg", "candle-dark.jpg", "candle-closeup.jpg"],
    videos: ["GfwdS0VxKT4", "iwEbvWni3Mw"],
    scores: { "Mùi hương": 5, "Độ tỏa": 5, "Thời gian dùng": 4, "Giá / giá trị": 4, "Bao bì": 4.5 },
    specs: {
      "Loại sản phẩm": "Nến thơm 3 bấc",
      "Trọng lượng": "411g (14.5 oz)",
      "Thời gian đốt": "25–45 tiếng (hãng công bố)",
      "Mùi": "Gỗ gụ, gỗ tếch, oải hương, phong lữ",
      "Phù hợp": "Phòng khách, phòng làm việc 25–40m²",
      "Sáp": "Sáp pha (paraffin + thực vật)",
      "Lưu ý": "Đốt lần đầu 3–4 tiếng để sáp tan đều mặt",
    },
    pros: [
      "Mùi gỗ ấm, sang, thường được so sánh với mùi khách sạn và cửa hàng Abercrombie",
      "3 bấc tỏa rất mạnh, phòng 35m² thơm sau 20 phút",
      "Hay sale 50% tại Mỹ, hàng về Việt Nam dịp cuối năm giá tốt",
      "Hũ thủy tinh và nắp nặng tay, để bàn đẹp",
    ],
    cons: [
      "Mùi mạnh, phòng ngủ nhỏ dễ bị ngộp",
      "Đốt sai cách (dưới 2 tiếng/lần) sẽ bị lõm giữa, phí sáp",
      "Giá chính hãng tại Việt Nam cao, hàng xách tay dễ gặp hàng giả",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Mahogany Teakwood là mùi bán chạy nhất lịch sử Bath & Body Works và là nến được hỏi nhiều nhất trong mục sáp thơm của Shelfie Club. Mùi gỗ gụ pha gỗ tếch, có chút oải hương và phong lữ làm mềm. Mình đốt hết hũ 411g trong 6 tuần, mỗi tối 2–3 tiếng ở phòng khách 32m².",
        ],
      },
      {
        h: "Mùi hương & độ tỏa",
        p: [
          "Lúc chưa đốt, mùi đã rất đậm khi mở nắp. Đốt 15 phút, phòng khách thơm mùi gỗ ấm kiểu sảnh khách sạn; 30 phút sau mùi lan ra cả hành lang. Mùi nam tính nhưng khách nữ đến nhà đều khen. Với phòng ngủ 15m², mình chỉ đốt 1 tiếng rồi tắt là đủ thơm đến sáng.",
        ],
      },
      {
        h: "Thời gian đốt & cách đốt đúng",
        p: [
          "Tổng mình đốt được khoảng 38 tiếng, trong khoảng 25–45 tiếng hãng công bố. Lần đầu đốt 4 tiếng để sáp tan đều hết mặt, tránh lõm giữa. Cắt bấc còn 5mm trước mỗi lần đốt để không bị khói đen. Không đốt quá 4 tiếng mỗi lần vì hũ nóng và mùi bị gắt.",
        ],
      },
    ],
    verdict:
      "Nến thơm mùi gỗ đáng mua nhất nếu nhà bạn có phòng khách rộng và thích mùi ấm, nam tính. Nhớ canh sale, giá mua được dưới 400k là rất hời.",
    bestFor: "Phòng khách, phòng làm việc rộng, quà tặng cho nam.",
  },
  {
    slug: "diptyque-baies-candle",
    category: "sap-thom",
    brand: "Diptyque",
    name: "Diptyque Baies Scented Candle 190g",
    title: "Review nến thơm Diptyque Baies: mùi lý chua đen – hoa hồng, nến “đắt nhất mà đáng nhất”",
    excerpt:
      "Nến 190g giá gần 2 triệu, đốt 60 tiếng, mùi quả mọng tươi pha hoa hồng rất tinh tế. Tỏa vừa, đúng kiểu nến cao cấp.",
    date: "2026-11-12",
    rating: 4,
    price: "1.800.000 – 2.100.000đ / 190g",
    hero: "candle-glass-table.jpg",
    gallery: ["candle-glass-table.jpg", "amber-jars.jpg", "candle-marble.jpg"],
    videos: ["Q8D9tLsLO4A", "4OqeuY28LVU"],
    scores: { "Mùi hương": 5, "Độ tỏa": 3.5, "Thời gian dùng": 4.5, "Giá / giá trị": 3, "Bao bì": 5 },
    specs: {
      "Loại sản phẩm": "Nến thơm 1 bấc",
      "Trọng lượng": "190g (có bản 70g và 600g)",
      "Thời gian đốt": "Khoảng 60 tiếng",
      "Mùi": "Lá lý chua đen, quả mọng, hoa hồng Bulgaria",
      "Phù hợp": "Phòng ngủ, phòng làm việc 15–25m²",
      "Sáp": "Sáp pha, bấc cotton",
      "Xuất xứ": "Pháp",
    },
    pros: [
      "Mùi tinh tế, tươi mà không ngọt, không giống bất kỳ nến phổ thông nào",
      "Cháy sạch, gần như không khói, không muội đen trên thành hũ",
      "60 tiếng đốt, nếu đốt 2 tiếng/tối thì dùng được 1 tháng",
      "Hũ thủy tinh nhãn oval để lại dùng cắm bút, đựng đồ rất đẹp",
    ],
    cons: [
      "Giá gần 2 triệu, tính ra 30k mỗi giờ đốt",
      "Độ tỏa vừa phải, phòng trên 25m² sẽ thấy nhạt",
      "Hàng giả rất nhiều, tem và hộp làm giống đến 90%",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Baies (tiếng Pháp: quả mọng) là mùi bán chạy nhất của Diptyque từ 1983 và thường xuyên nằm trong danh sách nến thơm đáng mua nhất thế giới. Mình được tặng hũ 190g và đốt hết trong 5 tuần ở phòng ngủ 18m².",
        ],
      },
      {
        h: "Mùi hương & độ tỏa",
        p: [
          "Mùi lý chua đen xanh, hơi chua, pha hoa hồng mềm phía sau. Không ngọt, không nồng, rất “Pháp”. Đốt 30 phút phòng 18m² thơm nhẹ nhàng, không bao giờ ngộp; tắt nến mùi còn lưu đến sáng. Đây là điểm khác biệt với Bath & Body Works: Diptyque tỏa êm hơn nhưng tinh hơn.",
        ],
      },
      {
        h: "Có đáng tiền không?",
        p: [
          "Tính ra khoảng 30.000đ mỗi giờ đốt, gấp 3 lần Bath & Body Works. Bạn trả tiền cho mùi và cảm giác cao cấp, không phải cho độ tỏa. Mua chính hãng tại Diptyque Việt Nam hoặc các đại lý lớn; nến giá dưới 1 triệu gần như chắc chắn là giả.",
        ],
      },
    ],
    verdict:
      "Xứng đáng là nến “tự thưởng” hoặc quà tặng cao cấp. Nếu ưu tiên tỏa mạnh và giá, Bath & Body Works hoặc Yankee vẫn hợp lý hơn cho dùng hằng ngày.",
    bestFor: "Quà tặng, phòng ngủ, người thích mùi tinh tế không ngọt.",
  },
  {
    slug: "sap-thom-handmade-tinh-dau",
    category: "sap-thom",
    brand: "Handmade",
    name: "Sáp thơm handmade tinh dầu (dạng khay / treo)",
    title: "Review sáp thơm handmade tinh dầu: giá 30–80k có thơm được như hàng hãng?",
    excerpt:
      "Thử 5 shop sáp thơm handmade trên sàn: mùi thật, tỏa nhẹ, hợp tủ quần áo và xe hơi. Phòng rộng thì không đủ.",
    date: "2026-11-08",
    rating: 3.5,
    price: "30.000 – 80.000đ / miếng 40–60g",
    hero: "wax-pour.jpg",
    gallery: ["wax-pour.jpg", "wax-tray.jpg", "candle-eucalyptus.jpg"],
    videos: ["FPX4lOTbTVc", "tx9PhhMyB9I"],
    scores: { "Mùi hương": 3.5, "Độ tỏa": 3, "Thời gian dùng": 4, "Giá / giá trị": 4.5, "Bao bì": 3.5 },
    specs: {
      "Loại sản phẩm": "Sáp thơm đậu nành / sáp ong pha tinh dầu, dạng treo hoặc khay",
      "Trọng lượng": "40–60g / miếng",
      "Thời gian tỏa hương": "2–4 tuần (treo), 6–8 tiếng/lần xông (khay)",
      "Mùi phổ biến": "Oải hương, sả chanh, bạc hà, quế cam, hoa hồng",
      "Phù hợp": "Tủ quần áo, xe hơi, bàn làm việc, nhà vệ sinh",
      "Nguồn mua": "Shopee, TikTok Shop, các xưởng handmade",
      "Thời gian thử": "6 tuần, 5 shop khác nhau",
    },
    pros: [
      "Giá rẻ, mùi tinh dầu tự nhiên, nhẹ, không hắc",
      "Dạng treo không cần đèn, treo tủ đồ hay xe hơi rất tiện",
      "Hoa khô trang trí đẹp, làm quà nhỏ phù hợp",
      "Có thể đặt mùi riêng, độ đậm riêng",
    ],
    cons: [
      "Độ tỏa yếu, phòng trên 12m² gần như không thấy mùi",
      "Chất lượng rất khác nhau giữa các shop, mùi tinh dầu pha hương liệu rẻ dễ gây nhức đầu",
      "Hoa khô mốc nếu để nơi ẩm",
      "Sáp mềm, trời nóng để trong xe dễ chảy",
    ],
    sections: [
      {
        h: "Tổng quan",
        p: [
          "Sáp thơm handmade là mặt hàng bán chạy trên Shopee và TikTok Shop, giá chỉ bằng một phần ba wax melt ngoại. Mình mua từ 5 shop có đánh giá trên 4.8 sao, mỗi shop 2 mùi, thử ở tủ quần áo, xe hơi và phòng làm việc 12m² trong 6 tuần.",
        ],
      },
      {
        h: "Kết quả thử",
        p: [
          "Trong tủ quần áo: cả 5 shop đều thơm tốt, quần áo có mùi oải hương hoặc sả chanh nhẹ sau 2 ngày, giữ được 3–4 tuần. Trong xe hơi: mùi rõ trong 2 tuần đầu, sau đó nhạt; 2/5 shop sáp bị mềm chảy khi đậu xe ngoài nắng. Trong phòng 12m²: chỉ 2/5 shop có mùi thoang thoảng, còn lại gần như không thấy.",
          "Dạng khay xông đèn: tỏa tốt hơn dạng treo nhưng vẫn yếu hơn Yankee, mùi tan nhanh sau 4–5 tiếng.",
        ],
      },
      {
        h: "Cách chọn shop uy tín",
        p: [
          "Ưu tiên shop ghi rõ loại sáp (đậu nành, sáp ong), tỉ lệ tinh dầu (8–10% là tốt), có ảnh xưởng thật. Tránh shop mô tả “hương nước hoa Chanel, Dior” vì thường dùng hương liệu tổng hợp rẻ. Đọc đánh giá có ảnh về độ thơm sau 2 tuần, không chỉ đánh giá lúc mới nhận.",
        ],
      },
    ],
    verdict:
      "Đáng mua cho tủ quần áo, xe hơi và làm quà nhỏ. Để thơm cả phòng thì vẫn cần wax melt hoặc nến có độ tỏa mạnh. Chọn đúng shop quan trọng hơn chọn mùi.",
    bestFor: "Tủ quần áo, xe hơi, bàn làm việc, quà tặng nhỏ.",
  },
];

module.exports = { site, categories, reviews };
