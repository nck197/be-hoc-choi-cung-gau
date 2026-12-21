// Dữ liệu học Tiếng Việt chuẩn tiền tiểu học & lớp 1 (Bộ GD&ĐT Việt Nam)
// Các câu đọc được ngắt nhịp chậm rãi (... ) phù hợp cho trẻ 2–6 tuổi chưa biết chữ nghe và nhắc theo

export const VI_LETTERS = [
  { c: 'A', low: 'a', word: 'cái áo', e: '👕', call: 'Chữ A', read: 'Chữ A... cái áo!', conf: ['Ă', 'Â'] },
  { c: 'Ă', low: 'ă', word: 'mặt trăng', e: '🌙', call: 'Chữ Á', read: 'Chữ Á... mặt trăng!', special: true, conf: ['A', 'Â'] },
  { c: 'Â', low: 'â', word: 'con gấu', e: '🐻', call: 'Chữ Ớ', read: 'Chữ Ớ... con gấu!', special: true, conf: ['A', 'Ă'] },
  { c: 'B', low: 'b', word: 'quả bóng', e: '⚽', call: 'Chữ Bờ', read: 'Chữ Bờ... quả bóng!', conf: ['D', 'Đ'] },
  { c: 'C', low: 'c', word: 'con cá', e: '🐟', call: 'Chữ Cờ', read: 'Chữ Cờ... con cá!', conf: ['O', 'G'] },
  { c: 'D', low: 'd', word: 'con dê', e: '🐐', call: 'Chữ Dờ', read: 'Chữ Dờ... con dê!', conf: ['Đ', 'B'] },
  { c: 'Đ', low: 'đ', word: 'đồng hồ', e: '⏰', call: 'Chữ Đờ', read: 'Chữ Đờ... đồng hồ!', special: true, conf: ['D', 'B'] },
  { c: 'E', low: 'e', word: 'em bé', e: '👶', call: 'Chữ E', read: 'Chữ E... em bé!', conf: ['Ê', 'C'] },
  { c: 'Ê', low: 'ê', word: 'con ếch', e: '🐸', call: 'Chữ Ê', read: 'Chữ Ê... con ếch!', special: true, conf: ['E', 'O'] },
  { c: 'G', low: 'g', word: 'con gà', e: '🐓', call: 'Chữ Gờ', read: 'Chữ Gờ... con gà!', conf: ['C', 'Q'] },
  { c: 'H', low: 'h', word: 'bông hoa', e: '🌸', call: 'Chữ Hờ', read: 'Chữ Hờ... bông hoa!', conf: ['N', 'M'] },
  { c: 'I', low: 'i', word: 'con vịt', e: '🦆', call: 'Chữ I ngắn', read: 'Chữ I ngắn... con vịt!', conf: ['Y', 'L'] },
  { c: 'K', low: 'k', word: 'cái kéo', e: '✂️', call: 'Chữ Ca', read: 'Chữ Ca... cái kéo!', conf: ['H', 'X'] },
  { c: 'L', low: 'l', word: 'chiếc lá', e: '🍃', call: 'Chữ Lờ', read: 'Chữ Lờ... chiếc lá!', conf: ['I', 'T'] },
  { c: 'M', low: 'm', word: 'con mèo', e: '🐱', call: 'Chữ Mờ', read: 'Chữ Mờ... con mèo!', conf: ['N', 'H'] },
  { c: 'N', low: 'n', word: 'cái nơ', e: '🎀', call: 'Chữ Nờ', read: 'Chữ Nờ... cái nơ!', conf: ['M', 'U'] },
  { c: 'O', low: 'o', word: 'con ong', e: '🐝', call: 'Chữ O', read: 'Chữ O... con ong!', conf: ['Ô', 'Ơ'] },
  { c: 'Ô', low: 'ô', word: 'cái ô', e: '☂️', call: 'Chữ Ô', read: 'Chữ Ô... cái ô!', special: true, conf: ['O', 'Ơ'] },
  { c: 'Ơ', low: 'ơ', word: 'quả bơ', e: '🥑', call: 'Chữ Ơ', read: 'Chữ Ơ... quả bơ!', special: true, conf: ['O', 'Ô'] },
  { c: 'P', low: 'p', word: 'đèn pin', e: '🔦', call: 'Chữ Pờ', read: 'Chữ Pờ... đèn pin!', conf: ['B', 'Q'] },
  { c: 'Q', low: 'q', word: 'hộp quà', e: '🎁', call: 'Chữ Cu', read: 'Chữ Cu... hộp quà!', conf: ['O', 'P'] },
  { c: 'R', low: 'r', word: 'con rùa', e: '🐢', call: 'Chữ Rờ', read: 'Chữ Rờ... con rùa!', conf: ['K', 'N'] },
  { c: 'S', low: 's', word: 'sư tử', e: '🦁', call: 'Chữ Sờ', read: 'Chữ Sờ... sư tử!', conf: ['X', 'C'] },
  { c: 'T', low: 't', word: 'quả táo', e: '🍎', call: 'Chữ Tờ', read: 'Chữ Tờ... quả táo!', conf: ['L', 'I'] },
  { c: 'U', low: 'u', word: 'quả đu đủ', e: '🍈', call: 'Chữ U', read: 'Chữ U... quả đu đủ!', conf: ['Ư', 'N'] },
  { c: 'Ư', low: 'ư', word: 'con cừu', e: '🐑', call: 'Chữ Ư', read: 'Chữ Ư... con cừu!', special: true, conf: ['U', 'O'] },
  { c: 'V', low: 'v', word: 'con voi', e: '🐘', call: 'Chữ Vờ', read: 'Chữ Vờ... con voi!', conf: ['U', 'Y'] },
  { c: 'X', low: 'x', word: 'xe đạp', e: '🚲', call: 'Chữ Xờ', read: 'Chữ Xờ... xe đạp!', conf: ['S', 'K'] },
  { c: 'Y', low: 'y', word: 'y tá', e: '🩺', call: 'Chữ I dài', read: 'Chữ I dài... y tá!', conf: ['I', 'V'] }
];

// 16 bài ghép vần & đánh vần chuẩn tiểu học — ngắt nhịp rõ từng âm để bé nghe và đọc theo
export const VI_SYLLABLES = [
  { id: 'ca', e: '🐟', onset: 'c', rime: 'á', word: 'cá', full: 'con cá', spell: 'Cờ... a... ca... sắc... cá! ... Con cá!', wrongs: ['ô', 'ư'] },
  { id: 'meo', e: '🐱', onset: 'm', rime: 'èo', word: 'mèo', full: 'con mèo', spell: 'Mờ... eo... meo... huyền... mèo! ... Con mèo!', wrongs: ['ua', 'ây'] },
  { id: 'nha', e: '🏠', onset: 'nh', rime: 'à', word: 'nhà', full: 'ngôi nhà', spell: 'Nhờ... a... nha... huyền... nhà! ... Ngôi nhà!', wrongs: ['ô', 'e'] },
  { id: 'ga', e: '🐓', onset: 'g', rime: 'à', word: 'gà', full: 'con gà', spell: 'Gờ... a... ga... huyền... gà! ... Con gà!', wrongs: ['ô', 'ư'] },
  { id: 'bo', e: '🐄', onset: 'b', rime: 'ò', word: 'bò', full: 'con bò', spell: 'Bờ... o... bo... huyền... bò! ... Con bò!', wrongs: ['ê', 'a'] },
  { id: 'vit', e: '🦆', onset: 'v', rime: 'ịt', word: 'vịt', full: 'con vịt', spell: 'Vờ... ít... vít... nặng... vịt! ... Con vịt!', wrongs: ['oi', 'é'] },
  { id: 'hoa', e: '🌸', onset: 'h', rime: 'oa', word: 'hoa', full: 'bông hoa', spell: 'Hờ... oa... hoa! ... Bông hoa!', wrongs: ['ư', 'é'] },
  { id: 'cho', e: '🐶', onset: 'ch', rime: 'ó', word: 'chó', full: 'con chó', spell: 'Chờ... o... cho... sắc... chó! ... Con chó!', wrongs: ['à', 'ê'] },
  { id: 'tao', e: '🍎', onset: 't', rime: 'áo', word: 'táo', full: 'quả táo', spell: 'Tờ... ao... tao... sắc... táo! ... Quả táo!', wrongs: ['ôi', 'ư'] },
  { id: 'xe', e: '🚗', onset: 'x', rime: 'e', word: 'xe', full: 'chiếc xe', spell: 'Xờ... e... xe! ... Chiếc xe!', wrongs: ['ô', 'a'] },
  { id: 'tho', e: '🐰', onset: 'th', rime: 'ỏ', word: 'thỏ', full: 'con thỏ', spell: 'Thờ... o... tho... hỏi... thỏ! ... Con thỏ!', wrongs: ['ư', 'ê'] },
  { id: 'rua', e: '🐢', onset: 'r', rime: 'ùa', word: 'rùa', full: 'con rùa', spell: 'Rờ... ua... rua... huyền... rùa! ... Con rùa!', wrongs: ['á', 'ơi'] },
  { id: 'cua', e: '🦀', onset: 'c', rime: 'ua', word: 'cua', full: 'con cua', spell: 'Cờ... ua... cua! ... Con cua!', wrongs: ['ó', 'ê'] },
  { id: 'la', e: '🍃', onset: 'l', rime: 'á', word: 'lá', full: 'chiếc lá', spell: 'Lờ... a... la... sắc... lá! ... Chiếc lá!', wrongs: ['ô', 'ư'] },
  { id: 'ngua', e: '🐴', onset: 'ng', rime: 'ựa', word: 'ngựa', full: 'con ngựa', spell: 'Ngờ... ưa... ngưa... nặng... ngựa! ... Con ngựa!', wrongs: ['ô', 'á'] },
  { id: 'no', e: '🎀', onset: 'n', rime: 'ơ', word: 'nơ', full: 'cái nơ', spell: 'Nờ... ơ... nơ! ... Cái nơ!', wrongs: ['á', 'u'] }
];

// 14 bài luyện nhận biết 6 thanh điệu Tiếng Việt
export const VI_TONES = [
  { id: 't_ca', e: '🐟', base: 'ca', word: 'cá', toneName: 'dấu sắc', full: 'con cá', wrongs: ['cà', 'cả'] },
  { id: 't_meo', e: '🐱', base: 'meo', word: 'mèo', toneName: 'dấu huyền', full: 'con mèo', wrongs: ['méo', 'mẻo'] },
  { id: 't_tho', e: '🐰', base: 'tho', word: 'thỏ', toneName: 'dấu hỏi', full: 'con thỏ', wrongs: ['thò', 'thọ'] },
  { id: 't_ngua', e: '🐴', base: 'ngưa', word: 'ngựa', toneName: 'dấu nặng', full: 'con ngựa', wrongs: ['ngửa', 'ngứa'] },
  { id: 't_mu', e: '🧢', base: 'mu', word: 'mũ', toneName: 'dấu ngã', full: 'cái mũ', wrongs: ['mù', 'mú'] },
  { id: 't_sua', e: '🥛', base: 'sưa', word: 'sữa', toneName: 'dấu ngã', full: 'hộp sữa', wrongs: ['sửa', 'sứa'] },
  { id: 't_gau', e: '🐻', base: 'gâu', word: 'gấu', toneName: 'dấu sắc', full: 'con gấu', wrongs: ['gầu', 'gẩu'] },
  { id: 't_tao', e: '🍎', base: 'tao', word: 'táo', toneName: 'dấu sắc', full: 'quả táo', wrongs: ['tào', 'tảo'] },
  { id: 't_dua', e: '🥥', base: 'dưa', word: 'dừa', toneName: 'dấu huyền', full: 'quả dừa', wrongs: ['dứa', 'dưa'] },
  { id: 't_thom', e: '🍍', base: 'dưa', word: 'dứa', toneName: 'dấu sắc', full: 'quả dứa', wrongs: ['dừa', 'dưa'] },
  { id: 't_bo', e: '🐄', base: 'bo', word: 'bò', toneName: 'dấu huyền', full: 'con bò', wrongs: ['bó', 'bỏ'] },
  { id: 't_ga', e: '🐓', base: 'ga', word: 'gà', toneName: 'dấu huyền', full: 'con gà', wrongs: ['gá', 'gả'] },
  { id: 't_cho', e: '🐶', base: 'cho', word: 'chó', toneName: 'dấu sắc', full: 'con chó', wrongs: ['chò', 'chỏ'] },
  { id: 't_nho', e: '🍇', base: 'nho', word: 'nho', toneName: 'không dấu', full: 'chùm nho', wrongs: ['nhỏ', 'nhớ'] }
];
