import { FeedItem, LeaderboardEntry, ShopItem, RedemptionRecord } from './types';

export const AVATAR_ME = "https://lh3.googleusercontent.com/aida-public/AB6AXuCLR1r9q_vGmfCofaNv3AL9aMpfDe0bzLpkmkQ2hP38TN9DO-OLZ5UF5U74xab_lhrwMb0xwuHV0pm0YXfzs8BQj8IzBk9haN8ua3AXszE3DH5uvRnF2_QwLdBturwju_u-QVECUQNscHJ7o0f3n022mIonGDMfUzvBCt_4Aa6WDs5qji3p4Tex4IXOvXwD6XrLEqFlXVzKelXi1WPiQ0sIepxyeovDZDRZqtLQzRIBy66UFrcmu2oBsBO8ZZResn9vLXsGd83CAH8Y";
export const IMAGE_WOODEN_FISH = "https://lh3.googleusercontent.com/aida-public/AB6AXuDxq2_a5puzz0NwgL9y0UOUSqg9gyoUWO-JhDprEgG8OeSDjN_qBFoPCFRYmfb-cS8ZEJgoJmBKMXPIoIrVZu0_cWUtNB6Ej5I1wx6dJK1eYFS0mEDpLrsukMrQpBW9s34yyp0XKPJB91wy3PZNhuZhuBBk0DcmjnrW5TBbVb2Hwiic5uENcwiiCnFExObDBY-0FZxIHxa4oDpHfMUmPhd34dEmAV7kn1OMkKmznHOULXacb1EQKhIwO2yPbHaRUmX2R0lp6jExKC8e";

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Bồ Tát Lan",
    title: "Bồ Tát",
    points: 12500,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDozRzbVUF8gVjW4CzRiOBT8qZB1Y_CPaGNoYLZrll71EseyEs2wkLq-z7fY3XyW0WRgPFOexfecmMv38iBKqO5nSZUB_n0169BWrwz88msuuR4SJnB9oEJA5y4aMV_4MG-uIoDB6AIa3kx_XthvN3NjMU_4u3EkPWS3gnXupoIwkpcfOglzkI-hMkgu_NoRR77jqbuOUH2zvb4MT9BzLasVuzEwRD0rHwwdV9--BHckZGUbLJEvRcJmDPHWvi1CIaId7BxYU2hym-T",
    avatarAlt: "Bồ Tát Lan portrait",
    quote: "Vạn vật tùy tâm biến hiện"
  },
  {
    rank: 2,
    name: "Tu Sĩ Quang",
    title: "Tu Sĩ",
    points: 8420,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-CE7VaxoaJyPCXlLCOsp7LlZnjNhp_PoG5xA_dJfJzw2YL_bDSZwa92BaeYad7ZxKIUC00rH0xNLud9JGIZhibRbRC8kAczVBAPc--gVtlpQW_3mgcmI8NLVq7MN1XRqbQOLGpsaeUV_K98sCed_BEdBXm4_SbEuTYoO9Fhuh17Y3q4xjmKuPQtNnlLL25lpPhUhcsYgt1KEGtBt460pmJz0659t6idElBauOT_K9JfrIBvlaReKEJCSJC3skWfQfA-_wKbtFewJd",
    avatarAlt: "Tu Sĩ Quang portrait"
  },
  {
    rank: 3,
    name: "Cư Sĩ Minh",
    title: "Cư Sĩ",
    points: 7100,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2_2IJNVcKg4196k78YwezF5sIaI1omTx2yIacp72_nkJwHmwM9hzwC2SRoFzKnDnoU9pB4Xl1g9MAfXxTSMlYHa4v0t17nOZp6dgbd9Zw8UyiTQyW3VZu__dvtncXHp_D9v4G-vtNLeMnYbnjSwrHVffZHyYwrJcQmGZodVUTwuss_E-n-srjFS5dztnMZ8d2_qXIEyJ_zbxWAjVbJpY6tDQ55padOM4iuP9zCyvAsJRi25obBwfkljDhkGDmcPw2_0x3vrjrSIak",
    avatarAlt: "Cư Sĩ Minh portrait"
  },
  {
    rank: 4,
    name: "Thiện Nam Tùng",
    title: "Thiện Nam",
    points: 5430,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU3JBHCxmyj1rmb8lYvaUXiYiJmRz0YQJG9jM9zNY0ir2Lg3aDot_4_C1XQ3kaaKjQg2nI49zSXpyfmp4wQL5cTnLLpAC4tcBID42H1SS7lg9ZNVACOhIpVaYZFcNOBeMtkvLWufNnU-kNzUTQmNvhD84pgmuLoXeqfLwIL4PNxbmIEckI-qWV0VskA1pKuBOLdPIe4myArz6ChXm4ojrIWgu3OfYfrASf--p6b0mgo2FCys4fwXRK04QX0tUgMwmnqQqSmJGsYSlj",
    avatarAlt: "Thiện Nam Tùng avatar"
  },
  {
    rank: 5,
    name: "Tín Nữ Thảo",
    title: "Tín Nữ",
    points: 4200,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBR_icAFPVyaPh_nvgSSLuGo8FZPYKMnT_7fdKAMFrBN0d6hbhDYcpKAYWhAXBTlwsPTGHYuhuay9zLCKO7c6Oyg2mr68dqirUUq0gFkJiKNu27SnX108TX3YD9e34TijnhbaZfhTvQ1qchGqC_eR3jEwJX3Zh-MvSYz-oUNg7xrZGiUL4V70C_mGl1GN8n93SYrGrCGDB5vbyPMqDDZYHSX0goIPeFtUyoJCAaRaGXEE8CXxYdbBsfMf_dzJqmsnI2YtVs68xj94mL",
    avatarAlt: "Tín Nữ Thảo avatar"
  }
];

export const SHAME_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 99,
    name: "Vô Danh A",
    title: "Súc Sinh Đạo",
    points: -1200,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRdMHk9yJ5SbZEU9SR1oiKb6vwK9sKJjVpeqyQcyOoHeZmCLyBG2UAQCzDLH-dyfEXlx2hc4uMCTFjCelkQRSCjwDVZ9wmhoLSTkz5N5YqvMTHgpe5MU7Hs4N2NEf4no_YF9YLxlKCSF-6G4KTTEGJ8lryBtMjB2dnBRoMq2gNo-5QFmry_exTFSz1-ht5-fkfH4tO83w9RRXBad0uLQIvhI67t7IiBlQMHMLDWJZkpjYbW8x9UqWrI-BMVKMcwY98xWm1l384SE7H",
    avatarAlt: "Vô Danh A avatar",
    isKarmaWarning: true
  },
  {
    rank: 100,
    name: "Ẩn Danh B",
    title: "A Tu La",
    points: -2450,
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlpWnwFjeEtf7SA4BoPkkd4K2OrDjJdisNkrTkwSfQlbPiJcbDxks7mgHZBSPMEdZq-AGlMmRMdwyGHEYBYSJ-XHXSCfRrhDnGovEAfjHc3rsb76yCaZQwEgG6cXtbZTHNOfclS1XBsdICttZ2IENX4_wwUFB2xG5jpYXOdk_Fv-uRp1V4aVRLFMEE8aMQ1vhr-_fLX8Q57gAzlJBD80szAmD-SsM8z5a7MWEIoygAecxD__ScOy-bsrcczDP0CHuaslPzK3KbG22L",
    avatarAlt: "Ẩn Danh B avatar",
    isKarmaWarning: true
  }
];

export const INITIAL_FEED: FeedItem[] = [
  {
    id: "feed-1",
    type: "merit",
    author: "Anh A",
    actionText: "vừa gõ Mõ",
    timestampText: "2 phút trước",
    pointsText: "+1 CÔNG ĐỨC",
    pointsValue: 1,
    quoteText: "Tập trung cao độ cho dự án Q3",
    likesCount: 12,
    hasLiked: false
  },
  {
    id: "feed-2",
    type: "karma",
    author: "Chị B",
    actionText: "bị tố giác",
    timestampText: "15 phút trước",
    pointsText: "-3 ĐIỂM NGHIỆP",
    pointsValue: -3,
    quoteText: "Cắn xé đồng nghiệp trong buổi họp retro",
    confirmLabel: "Bạn có xác nhận hành vi này không?",
    isConfirmed: false,
    isRejected: false
  },
  {
    id: "feed-3",
    type: "repentance",
    author: "Anh C",
    actionText: "đang \"Sám Hối\"",
    timestampText: "45 phút trước",
    pointsText: "+5 CÔNG ĐỨC",
    pointsValue: 5,
    quoteText: "Mời trà sữa cả team vì lỡ gửi email sai định dạng lúc 12h đêm.",
    imageSrc: "https://lh3.googleusercontent.com/aida-public/AB6AXuA19dhT58b2glhZSmJ9GHZAwwAryTX3QVmBJf-mw8WBIlltva2i3tFy32eYcUghR1orfU09zFkFCI2rAYFgC5U4N9K_kSzdnDQGRWJ-OJZhk-A2f-fqI41AX1K-NfAJyjomdDhr1vgEo_rbRAsg-78Mg9N8fZ34tC-33ZwCPjxPe7ibWYcAkiZyXqoMdjdH9Tn3OGQN6bIc9RsqL1WfxnsEqt5-hEeN6beoH1745WsLvPJ0i4feIDZbBppGo2OwKSkXoewh59LfMYzG",
    imageAlt: "Team Milk Tea",
    hasVoted: false
  },
  {
    id: "feed-4",
    type: "event",
    author: "Hệ thống",
    actionText: "",
    timestampText: "",
    pointsText: "",
    pointsValue: 0,
    quoteText: "Giờ Vàng Gõ Mõ! Mọi hành động chánh niệm trong 1 giờ tới sẽ được nhân đôi Công Đức. Cả Sangha cùng nhau nỗ lực!",
    isEvent: true,
    progressText: "67% hoàn thành",
    progressPct: 67,
    minutesLeft: 40
  }
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "shop-1",
    name: "Trà Sữa Full Topping",
    description: "Một ly trà sữa giải nghiệp, ngọt ngào và thanh mát cho giờ chiều.",
    price: 500,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAOshR1sCE80vgsJrHJwmHzNRbYeK4QNU2f3KhpwAGXPqGEPFo-W2hhMmMbcxGcZpc1mj8oJTwENA656haYxIMVjVqkO4ApuCpJruwkMvemE7xtR11lWdgcRoThs3LNTjRV6PjOTiJ6BfATSLBMbrxwoOI3z_GXlx9LqPn0MX2yHSxFLs9KtCKxmkUCvepk0RpVhm2a_e9r4xGrIgPbslujLCTIEIy0z7vTEXSg7IbU3t09J_T3TUJTSs39hevlqBLRxaAsWmpdB_O",
    imageAlt: "Trà sữa Full Topping",
    category: "drink",
    tag: "PHỔ BIẾN"
  },
  {
    id: "shop-2",
    name: "Voucher Đi Muộn 30p",
    description: "Thêm 30 phút thiền định buổi sáng mà không lo bị tính muộn.",
    price: 1000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXu931HqiZ2KtwpxhMEkgfhmYh4myQeoZhBW7RTS6F5YPM-NzuOv4BaA_qDfdGOJo-nwd_dlc7ZXYRwL5vRDAzNpOMODivJ0RsqLAfgRKGdh4wesXUCrQQxaEiM1FTojvsz7OOuBMdlilqHrkDrOXjWZlGIq_T2q6fODSanQ1IAYTL6gBNtCrQP3epDBPsmlwfINXVGsRYdAdXYYeTbEK6W1Mn9vjyFSQ6ZZ3qj_Y0_9VZvEa2c54AGZAfC1QWAw_gTyc-IUJnx2_6Fh",
    imageAlt: "Voucher đi muộn 30p",
    category: "privilege",
    tag: "ĐẶC QUYỀN"
  },
  {
    id: "shop-3",
    name: "Thẻ Miễn Nghiệp",
    description: "Hủy bỏ 1 report tiêu cực từ đồng nghiệp. Sạch nghiệp tức thì.",
    price: 2000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRMNUqyXrygiKZlKraywc46FZe5po4sCT4kXF8BONzPAhxq6eeu2VhmGxA17-ofiYzdFjLcWSmaLvMFbCcjqrEBX_fSu46jY5zVvpo2o3GGCP0otCbjsNu2I_g_bBEl86iW56VVq2tkQyyOAeqNTA3JeJF0tHXK1GKMb-jx1zADip8QVOMzS3C6zkRTv3rcCOIeBtaiyEQvMas8uok_cPQqHRRKP13X9xTe0Ddz52F9rm4nYx2_H2FFZoIw0CdI3SFgVu08w2tjauf",
    imageAlt: "Thẻ Miễn Nghiệp",
    category: "item",
    tag: "THẦN THÁNH"
  },
  {
    id: "shop-4",
    name: "Gói Snack Sangha",
    description: "Hộp quà hạt thực dưỡng chia sẻ cùng đồng nghiệp lúc trà chiều.",
    price: 300,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ6VPC9Gp9aLLGz6tr-OhRWqwZaGp_CI7PQj6i82c9Wr3sM5lDz2KtnKm6UP8gZWu3iOXE_OVUozm6AjDfAR5x0b6b9tHg0XlgdZu95OPI70l8Ewy2dNJGHLchtZtBHOSb-K5VbGAoTzdr133cFRrjeyWgh9Lrp8t3wUG9YICDK4_8wepmjY-OsCjDoXBkgt-HF5FYkYoGtnAn3jz1KA-xXd8N20IsQE9hkxssIk_hr--NOdcH3fZAltMOW-VumMs_QuwXicNjaYFu",
    imageAlt: "Gói Snack Sangha",
    category: "drink"
  }
];

export const INITIAL_REDEMPTIONS: RedemptionRecord[] = [
  {
    id: "red-1",
    itemName: "Trà Sữa Full Topping",
    itemIcon: "coffee",
    dateText: "Hôm nay, 14:20",
    priceText: "500 CD",
    status: "received"
  },
  {
    id: "red-2",
    itemName: "Voucher Đi Muộn 30p",
    itemIcon: "timer",
    dateText: "12 Th08, 2023",
    priceText: "1,000 CD",
    status: "pending"
  }
];
