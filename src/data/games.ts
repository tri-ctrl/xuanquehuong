export const games = [
  {
    id: 'quiz',
    slug: 'rung-chuong-vang',
    icon: '🔔',
    title: 'Rung chuông vàng',
    description: 'Thử tài kiến thức về Tết Việt.',
    instructions:
      'Chọn một đáp án cho mỗi câu. Trả lời đúng cả bốn câu để rung chuông vàng.',
  },
  {
    id: 'luck',
    slug: 'hai-loc',
    icon: '🧧',
    title: 'Hái lộc đầu xuân',
    description: 'Mở bao lì xì, nhận lời chúc may mắn.',
    instructions: 'Chọn một trong tám bao lì xì để mở lời chúc dành cho bạn.',
  },
  {
    id: 'cake',
    slug: 'goi-banh-chung',
    icon: '🍃',
    title: 'Gói bánh chưng',
    description: 'Sắp xếp các bước gói bánh.',
    instructions:
      'Chọn từng bước, từ trải lá đến buộc lạt. Hãy thử lại nếu chọn nhầm.',
  },
  {
    id: 'memory',
    slug: 'tri-nho',
    icon: '🎴',
    title: 'Trí nhớ ngày Tết',
    description: 'Tìm những cặp thẻ giống nhau.',
    instructions: 'Lật hai thẻ mỗi lượt. Tìm đủ bốn cặp với ít lượt nhất.',
  },
  {
    id: 'letter',
    slug: 'xin-chu',
    icon: '🖌️',
    title: 'Xin chữ ông đồ',
    description: 'Chọn chữ gửi gắm ước nguyện đầu năm.',
    instructions:
      'Chọn điều bạn mong ước để nhận một chữ đầu xuân và lời chúc đi kèm.',
  },
  {
    id: 'draw',
    slug: 'quay-so',
    icon: '🎡',
    title: 'Quay số may mắn',
    description: 'Dành cho MC quay thưởng bằng vé giấy.',
  },
  {
    id: 'dance',
    slug: 'nhay-sap',
    icon: '🥁',
    title: 'Nhảy sạp',
    description: 'Bắt nhịp sạp tre, bước đúng lúc.',
    instructions:
      'Chạm nút Nhảy hoặc nhấn phím cách một lần mỗi khi sạp mở. Đứng yên khi sạp khép. Có 8 lần mở.',
  },
  {
    id: 'loto',
    slug: 'lo-to',
    icon: '🎱',
    title: 'Lô tô ngày Tết',
    description: 'Dành cho MC gọi số và đối chiếu vé giấy.',
  },
  {
    id: 'photo',
    slug: 'goc-anh',
    icon: '📸',
    title: 'Tết Photo Booth',
    description: 'Lồng ảnh kỷ niệm vào khung xuân.',
    instructions:
      'Chọn ảnh trên máy hoặc chụp ảnh bằng điện thoại. Chọn màu khung rồi lưu ảnh. Ảnh chỉ được xử lý trên thiết bị này.',
  },
] as const;
export const questions = [
  ['Năm 2027 là năm con gì?', ['Ngựa', 'Dê', 'Rồng'], 1],
  ['Bánh chưng thường có hình gì?', ['Vuông', 'Tròn', 'Tam giác'], 0],
  ['Hoa nào gắn với Tết miền Bắc?', ['Sen', 'Phượng', 'Đào'], 2],
  ['Lì xì mang ý nghĩa gì?', ['May mắn', 'Mua bán', 'Thi đấu'], 0],
] as const;
export const wishes = [
  'An khang thịnh vượng',
  'Vạn sự như ý',
  'Gia đình hạnh phúc',
  'Tấn tài tấn lộc',
  'Bình an mỗi ngày',
  'Sức khỏe dồi dào',
  'Xuân sang như ý',
  'Năm mới sum vầy',
];
export const ingredients = [
  'Lá dong',
  'Gạo nếp',
  'Đậu xanh',
  'Thịt',
  'Gói và buộc lạt',
];
export const letters = [
  ['Hạnh phúc', 'Phúc', 'Chúc gia đình ấm êm, sum vầy.'],
  ['May mắn', 'Lộc', 'Chúc năm mới lộc đến đầy nhà.'],
  ['Sống lâu', 'Thọ', 'Chúc ông bà sống vui, sống khỏe.'],
  ['Bình yên', 'An', 'Chúc mỗi ngày đều an lành.'],
  ['Lòng nhân ái', 'Tâm', 'Chúc lòng luôn rộng mở, yêu thương.'],
];
