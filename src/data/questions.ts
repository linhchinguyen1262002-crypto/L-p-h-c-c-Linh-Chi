import { Difficulty, Question, TopicId } from '../types/game';

export const BUILTIN_QUESTIONS: Question[] = [
  // ==========================================
  // 1. SỐ VÀ PHÉP TÍNH (so-va-phep-tinh)
  // ==========================================
  {
    id: 'svpt-de-1',
    topic: 'so-va-phep-tinh',
    difficulty: 'de',
    prompt: 'Số liền sau của số 49 là số nào?',
    options: ['48', '50', '51', '40'],
    correctIndex: 1,
    explanation: 'Muốn tìm số liền sau của một số, ta lấy số đó cộng thêm 1: 49 + 1 = 50.',
  },
  {
    id: 'svpt-de-2',
    topic: 'so-va-phep-tinh',
    difficulty: 'de',
    prompt: 'Số gồm 6 chục và 3 đơn vị được viết là:',
    options: ['36', '603', '63', '306'],
    correctIndex: 2,
    explanation: 'Số gồm 6 chục (chữ số hàng chục là 6) và 3 đơn vị (chữ số hàng đơn vị là 3) viết là 63.',
    visual: { type: 'blocks', tens: 6, ones: 3 },
  },
  {
    id: 'svpt-de-3',
    topic: 'so-va-phep-tinh',
    difficulty: 'de',
    prompt: 'Trong các số 38, 83, 59, 47, số nào lớn nhất?',
    options: ['38', '59', '47', '83'],
    correctIndex: 3,
    explanation: 'So sánh chữ số hàng chục: 8 > 5 > 4 > 3 nên số 83 là số lớn nhất.',
  },
  {
    id: 'svpt-de-4',
    topic: 'so-va-phep-tinh',
    difficulty: 'de',
    prompt: 'Số tròn chục liền trước của 70 là số nào?',
    options: ['60', '69', '71', '80'],
    correctIndex: 0,
    explanation: 'Các số tròn chục theo thứ tự là 50, 60, 70, 80. Vậy số tròn chục liền trước của 70 là 60.',
  },
  {
    id: 'svpt-vua-1',
    topic: 'so-va-phep-tinh',
    difficulty: 'vua',
    prompt: 'Số 305 được đọc là:',
    options: ['Ba trăm năm mươi', 'Ba trăm linh năm', 'Ba không năm', 'Ba trăm lăm'],
    correctIndex: 1,
    explanation: 'Số 305 gồm 3 trăm, 0 chục và 5 đơn vị, đọc là "Ba trăm linh năm".',
  },
  {
    id: 'svpt-vua-2',
    topic: 'so-va-phep-tinh',
    difficulty: 'vua',
    prompt: 'Số nào còn thiếu tại vị trí dấu ? trên tia số?',
    options: ['45', '50', '55', '60'],
    correctIndex: 1,
    explanation: 'Mỗi vạch cách nhau 10 đơn vị: 20, 30, 40, 50, 60. Vậy dấu ? là 50.',
    visual: { type: 'number-line', start: 20, step: 10, count: 5, highlightIndex: 3 },
  },
  {
    id: 'svpt-vua-3',
    topic: 'so-va-phep-tinh',
    difficulty: 'vua',
    prompt: 'Trong phép trừ 64 - 28 = 36, số 64 được gọi là gì?',
    options: ['Số hạng', 'Số trừ', 'Số bị trừ', 'Hiệu'],
    correctIndex: 2,
    explanation: 'Trong phép trừ: Số bị trừ - Số trừ = Hiệu. Vậy 64 là số bị trừ.',
  },
  {
    id: 'svpt-vua-4',
    topic: 'so-va-phep-tinh',
    difficulty: 'vua',
    prompt: 'Số lớn nhất có hai chữ số khác nhau là số nào?',
    options: ['99', '98', '89', '90'],
    correctIndex: 1,
    explanation: 'Số có hai chữ số lớn nhất là 99, nhưng hai chữ số phải khác nhau nên là 98.',
  },
  {
    id: 'svpt-kho-1',
    topic: 'so-va-phep-tinh',
    difficulty: 'kho',
    prompt: 'Số bé nhất có ba chữ số khác nhau viết được từ ba chữ số 4, 0, 7 là:',
    options: ['047', '407', '470', '704'],
    correctIndex: 1,
    explanation: 'Chữ số hàng trăm không thể là 0, nên ta chọn 4 ở hàng trăm, 0 ở hàng chục và 7 ở hàng đơn vị: 407.',
  },
  {
    id: 'svpt-kho-2',
    topic: 'so-va-phep-tinh',
    difficulty: 'kho',
    prompt: 'Tổng của số lớn nhất có hai chữ số và số bé nhất có một chữ số là:',
    options: ['99', '100', '109', '90'],
    correctIndex: 0,
    explanation: 'Số lớn nhất có hai chữ số là 99, số bé nhất có một chữ số là 0. Tổng là 99 + 0 = 99.',
  },
  {
    id: 'svpt-kho-3',
    topic: 'so-va-phep-tinh',
    difficulty: 'kho',
    prompt: 'Trong các số 548, 584, 485, 845, số nào có chữ số hàng chục bằng 4?',
    options: ['548 và 845', '584 và 485', 'Chỉ có 548', 'Chỉ có 485'],
    correctIndex: 0,
    explanation: 'Chữ số hàng chục là chữ số đứng ở giữa: 548 có hàng chục là 4, và 845 cũng có hàng chục là 4.',
  },
  {
    id: 'svpt-kho-4',
    topic: 'so-va-phep-tinh',
    difficulty: 'kho',
    prompt: 'Hiệu của số tròn trăm lớn nhất có ba chữ số và 400 là:',
    options: ['500', '599', '600', '499'],
    correctIndex: 0,
    explanation: 'Số tròn trăm lớn nhất có ba chữ số là 900. Ta có: 900 - 400 = 500.',
  },

  // ==========================================
  // 2. CỘNG, TRỪ (cong-tru)
  // ==========================================
  {
    id: 'ct-de-1',
    topic: 'cong-tru',
    difficulty: 'de',
    prompt: 'Kết quả của phép tính 24 + 35 là bao nhiêu?',
    options: ['58', '59', '69', '49'],
    correctIndex: 1,
    explanation: '4 cộng 5 bằng 9; 2 cộng 3 bằng 5. Vậy 24 + 35 = 59.',
  },
  {
    id: 'ct-de-2',
    topic: 'cong-tru',
    difficulty: 'de',
    prompt: 'Tính nhẩm: 80 - 30 + 10 = ?',
    options: ['40', '50', '60', '70'],
    correctIndex: 2,
    explanation: 'Thực hiện từ trái sang phải: 80 - 30 = 50, sau đó 50 + 10 = 60.',
  },
  {
    id: 'ct-de-3',
    topic: 'cong-tru',
    difficulty: 'de',
    prompt: 'Kết quả của phép tính 67 - 24 là:',
    options: ['43', '42', '33', '53'],
    correctIndex: 0,
    explanation: '7 trừ 4 bằng 3; 6 trừ 2 bằng 4. Vậy 67 - 24 = 43.',
  },
  {
    id: 'ct-de-4',
    topic: 'cong-tru',
    difficulty: 'de',
    prompt: '9 + 6 bằng bao nhiêu?',
    options: ['14', '15', '16', '13'],
    correctIndex: 1,
    explanation: 'Tách 6 thành 1 + 5. Ta có 9 + 1 = 10, rồi 10 + 5 = 15.',
  },
  {
    id: 'ct-vua-1',
    topic: 'cong-tru',
    difficulty: 'vua',
    prompt: 'Kết quả của phép cộng có nhớ 38 + 27 là:',
    options: ['55', '65', '64', '75'],
    correctIndex: 1,
    explanation: '8 + 7 = 15 viết 5 nhớ 1; 3 + 2 = 5 thêm 1 bằng 6. Kết quả là 65.',
  },
  {
    id: 'ct-vua-2',
    topic: 'cong-tru',
    difficulty: 'vua',
    prompt: 'Kết quả của phép tính 72 - 36 là:',
    options: ['46', '34', '36', '44'],
    correctIndex: 2,
    explanation: '12 trừ 6 bằng 6, nhớ 1; 7 trừ 3 rồi trừ 1 bằng 3. Kết quả là 36.',
  },
  {
    id: 'ct-vua-3',
    topic: 'cong-tru',
    difficulty: 'vua',
    prompt: 'Tính: 100 - 45 = ?',
    options: ['55', '65', '45', '50'],
    correctIndex: 0,
    explanation: '100 - 45 = 55 (vì 55 + 45 = 100).',
  },
  {
    id: 'ct-vua-4',
    topic: 'cong-tru',
    difficulty: 'vua',
    prompt: 'Phép tính nào dưới đây có kết quả bằng 52?',
    options: ['28 + 24', '70 - 28', '36 + 18', '81 - 39'],
    correctIndex: 0,
    explanation: '28 + 24 = 52. (70 - 28 = 42; 36 + 18 = 54; 81 - 39 = 42).',
  },
  {
    id: 'ct-kho-1',
    topic: 'cong-tru',
    difficulty: 'kho',
    prompt: 'Tính: 342 + 256 = ?',
    options: ['588', '598', '698', '596'],
    correctIndex: 1,
    explanation: 'Cộng lần lượt từng hàng: 2 + 6 = 8; 4 + 5 = 9; 3 + 2 = 5. Kết quả là 598.',
  },
  {
    id: 'ct-kho-2',
    topic: 'cong-tru',
    difficulty: 'kho',
    prompt: 'Tìm kết quả của biểu thức: 45 + 29 - 18 = ?',
    options: ['56', '54', '66', '46'],
    correctIndex: 0,
    explanation: '45 + 29 = 74; sau đó 74 - 18 = 56.',
  },
  {
    id: 'ct-kho-3',
    topic: 'cong-tru',
    difficulty: 'kho',
    prompt: 'Tính: 785 - 234 = ?',
    options: ['541', '551', '561', '451'],
    correctIndex: 1,
    explanation: '5 - 4 = 1; 8 - 3 = 5; 7 - 2 = 5. Kết quả là 551.',
  },
  {
    id: 'ct-kho-4',
    topic: 'cong-tru',
    difficulty: 'kho',
    prompt: 'Số thích hợp điền vào ô trống: 63 - ___ = 28 là:',
    options: ['35', '45', '34', '91'],
    correctIndex: 0,
    explanation: 'Muốn tìm số trừ, ta lấy số bị trừ trừ đi hiệu: 63 - 28 = 35.',
  },

  // ==========================================
  // 3. NHÂN, CHIA (nhan-chia)
  // ==========================================
  {
    id: 'nc-de-1',
    topic: 'nhan-chia',
    difficulty: 'de',
    prompt: 'Phép tính 2 × 6 có kết quả bằng bao nhiêu?',
    options: ['10', '12', '14', '8'],
    correctIndex: 1,
    explanation: 'Theo bảng nhân 2: 2 × 6 = 12 (bằng 2 + 2 + 2 + 2 + 2 + 2).',
  },
  {
    id: 'nc-de-2',
    topic: 'nhan-chia',
    difficulty: 'de',
    prompt: 'Kết quả của phép tính 5 × 4 là:',
    options: ['15', '25', '20', '9'],
    correctIndex: 2,
    explanation: 'Theo bảng nhân 5: 5 × 4 = 20.',
  },
  {
    id: 'nc-de-3',
    topic: 'nhan-chia',
    difficulty: 'de',
    prompt: 'Tính: 10 : 2 = ?',
    options: ['2', '4', '5', '8'],
    correctIndex: 2,
    explanation: 'Vì 2 × 5 = 10 nên 10 : 2 = 5.',
  },
  {
    id: 'nc-de-4',
    topic: 'nhan-chia',
    difficulty: 'de',
    prompt: 'Tổng 5 + 5 + 5 được viết thành phép nhân nào?',
    options: ['5 × 3', '5 × 2', '3 × 3', '5 + 3'],
    correctIndex: 0,
    explanation: 'Số 5 được lấy 3 lần nên viết thành phép nhân 5 × 3.',
  },
  {
    id: 'nc-vua-1',
    topic: 'nhan-chia',
    difficulty: 'vua',
    prompt: 'Có 35 viên bi chia đều vào 5 túi. Mỗi túi có mấy viên bi?',
    options: ['5 viên', '6 viên', '7 viên', '8 viên'],
    correctIndex: 2,
    explanation: 'Ta thực hiện phép chia: 35 : 5 = 7 (viên bi).',
  },
  {
    id: 'nc-vua-2',
    topic: 'nhan-chia',
    difficulty: 'vua',
    prompt: 'Trong phép nhân 2 × 9 = 18, số 18 được gọi là gì?',
    options: ['Thừa số', 'Tích', 'Tổng', 'Thương'],
    correctIndex: 1,
    explanation: 'Trong phép nhân: Thừa số × Thừa số = Tích. Vậy 18 là tích.',
  },
  {
    id: 'nc-vua-3',
    topic: 'nhan-chia',
    difficulty: 'vua',
    prompt: 'Thương của 16 và 2 là:',
    options: ['8', '14', '18', '32'],
    correctIndex: 0,
    explanation: 'Thương là kết quả của phép chia: 16 : 2 = 8.',
  },
  {
    id: 'nc-vua-4',
    topic: 'nhan-chia',
    difficulty: 'vua',
    prompt: 'Mỗi con gà có 2 chân. Hỏi 8 con gà có tất cả bao nhiêu chân?',
    options: ['10 chân', '14 chân', '16 chân', '18 chân'],
    correctIndex: 2,
    explanation: 'Số chân của 8 con gà là: 2 × 8 = 16 (chân).',
  },
  {
    id: 'nc-kho-1',
    topic: 'nhan-chia',
    difficulty: 'kho',
    prompt: 'Tính giá trị biểu thức: 5 × 7 + 15 = ?',
    options: ['45', '50', '55', '40'],
    correctIndex: 1,
    explanation: 'Ta tính phép nhân trước: 5 × 7 = 35, sau đó cộng 15: 35 + 15 = 50.',
  },
  {
    id: 'nc-kho-2',
    topic: 'nhan-chia',
    difficulty: 'kho',
    prompt: 'Số nào nhân với 5 thì bằng 45 : 1?',
    options: ['7', '8', '9', '10'],
    correctIndex: 2,
    explanation: '45 : 1 = 45. Vì 5 × 9 = 45 nên số cần tìm là 9.',
  },
  {
    id: 'nc-kho-3',
    topic: 'nhan-chia',
    difficulty: 'kho',
    prompt: 'Cô giáo có 20 quyển vở, cô thưởng đều cho 5 bạn học sinh giỏi, mỗi bạn nhận được mấy quyển, và nếu mỗi bạn có thêm 2 quyển nữa thì mỗi bạn có tất cả bao nhiêu quyển?',
    options: ['4 quyển', '6 quyển', '7 quyển', '5 quyển'],
    correctIndex: 1,
    explanation: 'Mỗi bạn được thưởng: 20 : 5 = 4 (quyển). Có thêm 2 quyển nữa thì mỗi bạn có: 4 + 2 = 6 (quyển).',
  },
  {
    id: 'nc-kho-4',
    topic: 'nhan-chia',
    difficulty: 'kho',
    prompt: 'Tính nhanh: 2 × 5 + 2 × 5 = ?',
    options: ['10', '15', '20', '25'],
    correctIndex: 2,
    explanation: '2 × 5 = 10, nên 10 + 10 = 20.',
  },

  // ==========================================
  // 4. GIẢI TOÁN CÓ LỜI VĂN (toan-co-loi-van)
  // ==========================================
  {
    id: 'tlv-de-1',
    topic: 'toan-co-loi-van',
    difficulty: 'de',
    prompt: 'Trên cành cây có 14 con chim, sau đó bay đến thêm 5 con chim nữa. Hỏi trên cành cây có tất cả bao nhiêu con chim?',
    options: ['9 con chim', '18 con chim', '19 con chim', '20 con chim'],
    correctIndex: 2,
    explanation: 'Số chim có tất cả là: 14 + 5 = 19 (con chim).',
  },
  {
    id: 'tlv-de-2',
    topic: 'toan-co-loi-van',
    difficulty: 'de',
    prompt: 'Lớp 2A có 34 bạn, trong đó có 14 bạn nữ. Hỏi lớp 2A có bao nhiêu bạn nam?',
    options: ['18 bạn', '20 bạn', '24 bạn', '48 bạn'],
    correctIndex: 1,
    explanation: 'Số bạn nam lớp 2A là: 34 - 14 = 20 (bạn).',
  },
  {
    id: 'tlv-de-3',
    topic: 'toan-co-loi-van',
    difficulty: 'de',
    prompt: 'Mai hái được 12 bông hoa, Hùng hái được 15 bông hoa. Hỏi cả hai bạn hái được bao nhiêu bông hoa?',
    options: ['27 bông hoa', '26 bông hoa', '28 bông hoa', '3 bông hoa'],
    correctIndex: 0,
    explanation: 'Cả hai bạn hái được: 12 + 15 = 27 (bông hoa).',
  },
  {
    id: 'tlv-de-4',
    topic: 'toan-co-loi-van',
    difficulty: 'de',
    prompt: 'Một hộp bút chì có 10 chiếc bút. An lấy ra 3 chiếc để vẽ. Hỏi trong hộp còn lại mấy chiếc bút?',
    options: ['6 chiếc', '7 chiếc', '8 chiếc', '13 chiếc'],
    correctIndex: 1,
    explanation: 'Số bút còn lại trong hộp là: 10 - 3 = 7 (chiếc).',
  },
  {
    id: 'tlv-vua-1',
    topic: 'toan-co-loi-van',
    difficulty: 'vua',
    prompt: 'Lan có 25 quả táo, mẹ cho thêm 17 quả. Hỏi Lan có tất cả bao nhiêu quả táo?',
    options: ['32', '42', '52', '62'],
    correctIndex: 1,
    explanation: 'Số quả táo Lan có tất cả là: 25 + 17 = 42 (quả táo).',
  },
  {
    id: 'tlv-vua-2',
    topic: 'toan-co-loi-van',
    difficulty: 'vua',
    prompt: 'Minh có 28 viên bi, Nam có nhiều hơn Minh 14 viên bi. Hỏi Nam có bao nhiêu viên bi?',
    options: ['14 viên', '32 viên', '42 viên', '44 viên'],
    correctIndex: 2,
    explanation: 'Nam có nhiều hơn Minh 14 viên nên số bi của Nam là: 28 + 14 = 42 (viên).',
  },
  {
    id: 'tlv-vua-3',
    topic: 'toan-co-loi-van',
    difficulty: 'vua',
    prompt: 'Bà nuôi 32 con gà, số vịt ít hơn số gà 9 con. Hỏi bà nuôi bao nhiêu con vịt?',
    options: ['23 con', '24 con', '41 con', '25 con'],
    correctIndex: 0,
    explanation: 'Số vịt ít hơn số gà 9 con nên số vịt là: 32 - 9 = 23 (con).',
  },
  {
    id: 'tlv-vua-4',
    topic: 'toan-co-loi-van',
    difficulty: 'vua',
    prompt: 'Mỗi đĩa xếp được 5 quả cam. Hỏi 6 đĩa như thế xếp được tất cả bao nhiêu quả cam?',
    options: ['11 quả', '25 quả', '30 quả', '35 quả'],
    correctIndex: 2,
    explanation: 'Số quả cam xếp được là: 5 × 6 = 30 (quả cam).',
  },
  {
    id: 'tlv-kho-1',
    topic: 'toan-co-loi-van',
    difficulty: 'kho',
    prompt: 'Sợi dây thứ nhất dài 45 cm, sợi dây thứ hai ngắn hơn sợi dây thứ nhất 18 cm. Hỏi cả hai sợi dây dài bao nhiêu xăng-ti-mét?',
    options: ['27 cm', '63 cm', '72 cm', '82 cm'],
    correctIndex: 2,
    explanation: 'Sợi dây thứ hai dài: 45 - 18 = 27 (cm). Cả hai sợi dài: 45 + 27 = 72 (cm).',
  },
  {
    id: 'tlv-kho-2',
    topic: 'toan-co-loi-van',
    difficulty: 'kho',
    prompt: 'Một cửa hàng buổi sáng bán được 125 kg gạo, buổi chiều bán được nhiều hơn buổi sáng 34 kg gạo. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
    options: ['159 kg', '91 kg', '149 kg', '169 kg'],
    correctIndex: 0,
    explanation: 'Buổi chiều bán được: 125 + 34 = 159 (kg gạo).',
  },
  {
    id: 'tlv-kho-3',
    topic: 'toan-co-loi-van',
    difficulty: 'kho',
    prompt: 'Trong vườn có 24 cây cam, số cây chanh bằng một nửa số cây cam. Hỏi trong vườn có tất cả bao nhiêu cây cam và cây chanh?',
    options: ['12 cây', '36 cây', '34 cây', '48 cây'],
    correctIndex: 1,
    explanation: 'Số cây chanh là: 24 : 2 = 12 (cây). Tổng số cây là: 24 + 12 = 36 (cây).',
  },
  {
    id: 'tlv-kho-4',
    topic: 'toan-co-loi-van',
    difficulty: 'kho',
    prompt: 'Hải có 40 nhãn vở. Hải cho em 12 nhãn vở, sau đó mẹ mua thêm cho Hải 15 nhãn vở. Hỏi bây giờ Hải có bao nhiêu nhãn vở?',
    options: ['28 nhãn vở', '43 nhãn vở', '53 nhãn vở', '33 nhãn vở'],
    correctIndex: 1,
    explanation: 'Sau khi cho em còn: 40 - 12 = 28 (nhãn vở). Mẹ mua thêm nên có: 28 + 15 = 43 (nhãn vở).',
  },

  // ==========================================
  // 5. ĐO LƯỜNG (do-luong)
  // ==========================================
  {
    id: 'dl-de-1',
    topic: 'do-luong',
    difficulty: 'de',
    prompt: '1 dm bằng bao nhiêu cm?',
    options: ['1 cm', '10 cm', '100 cm', '5 cm'],
    correctIndex: 1,
    explanation: '1 đề-xi-mét (1 dm) bằng 10 xăng-ti-mét (10 cm).',
  },
  {
    id: 'dl-de-2',
    topic: 'do-luong',
    difficulty: 'de',
    prompt: 'Đồng hồ trên hình đang chỉ mấy giờ?',
    options: ['3 giờ', '9 giờ', '12 giờ', '6 giờ'],
    correctIndex: 0,
    explanation: 'Kim ngắn chỉ số 3, kim dài chỉ số 12. Đồng hồ chỉ đúng 3 giờ.',
    visual: { type: 'clock', hour: 3, minute: 0 },
  },
  {
    id: 'dl-de-3',
    topic: 'do-luong',
    difficulty: 'de',
    prompt: 'Một tuần lễ có bao nhiêu ngày?',
    options: ['5 ngày', '6 ngày', '7 ngày', '8 ngày'],
    correctIndex: 2,
    explanation: 'Một tuần lễ có 7 ngày từ Thứ Hai đến Chủ Nhật.',
  },
  {
    id: 'dl-de-4',
    topic: 'do-luong',
    difficulty: 'de',
    prompt: 'Tính: 15 kg + 8 kg = ?',
    options: ['22 kg', '23 kg', '24 kg', '7 kg'],
    correctIndex: 1,
    explanation: '15 + 8 = 23, giữ nguyên đơn vị kg ta được 23 kg.',
  },
  {
    id: 'dl-vua-1',
    topic: 'do-luong',
    difficulty: 'vua',
    prompt: 'Đồng hồ trên hình đang chỉ mấy giờ?',
    options: ['8 giờ 15 phút', '8 giờ 30 phút', '6 giờ 40 phút', '9 giờ 30 phút'],
    correctIndex: 1,
    explanation: 'Kim ngắn chỉ qua số 8 một chút, kim dài chỉ đúng số 6 (30 phút). Vậy là 8 giờ 30 phút (8 giờ rưỡi).',
    visual: { type: 'clock', hour: 8, minute: 30 },
  },
  {
    id: 'dl-vua-2',
    topic: 'do-luong',
    difficulty: 'vua',
    prompt: 'Đổi đơn vị: 4 dm 5 cm = ... cm?',
    options: ['9 cm', '40 cm', '45 cm', '54 cm'],
    correctIndex: 2,
    explanation: '4 dm = 40 cm. Vậy 4 dm 5 cm = 40 cm + 5 cm = 45 cm.',
  },
  {
    id: 'dl-vua-3',
    topic: 'do-luong',
    difficulty: 'vua',
    prompt: 'Can thứ nhất đựng 18 lít nước, can thứ hai đựng 12 lít nước. Hỏi cả hai can đựng bao nhiêu lít nước?',
    options: ['20 lít', '28 lít', '30 lít', '6 lít'],
    correctIndex: 2,
    explanation: 'Tổng số lít nước ở cả hai can là: 18 + 12 = 30 (lít).',
  },
  {
    id: 'dl-vua-4',
    topic: 'do-luong',
    difficulty: 'vua',
    prompt: 'Nếu hôm nay là Thứ Tư ngày 10, thì Thứ Tư tuần sau là ngày bao nhiêu?',
    options: ['Ngày 16', 'Ngày 17', 'Ngày 18', 'Ngày 14'],
    correctIndex: 1,
    explanation: 'Một tuần lễ có 7 ngày nên Thứ Tư tuần sau là ngày: 10 + 7 = 17.',
  },
  {
    id: 'dl-kho-1',
    topic: 'do-luong',
    difficulty: 'kho',
    prompt: 'Đổi đơn vị: 1 km = ... m?',
    options: ['10 m', '100 m', '1000 m', '500 m'],
    correctIndex: 2,
    explanation: '1 ki-lô-mét (1 km) bằng 1000 mét (1000 m).',
  },
  {
    id: 'dl-kho-2',
    topic: 'do-luong',
    difficulty: 'kho',
    prompt: 'Mảnh vải dài 3 m, mẹ cắt đi 12 dm để may túi. Hỏi mảnh vải còn lại dài bao nhiêu đề-xi-mét?',
    options: ['18 dm', '28 dm', '9 dm', '22 dm'],
    correctIndex: 0,
    explanation: 'Đổi 3 m = 30 dm. Mảnh vải còn lại dài: 30 - 12 = 18 (dm).',
  },
  {
    id: 'dl-kho-3',
    topic: 'do-luong',
    difficulty: 'kho',
    prompt: 'Bố đi làm lúc 7 giờ sáng và về nhà lúc 5 giờ chiều. Biết 5 giờ chiều còn gọi là 17 giờ, hỏi bố đã đi làm trong bao nhiêu giờ?',
    options: ['8 giờ', '9 giờ', '10 giờ', '12 giờ'],
    correctIndex: 2,
    explanation: 'Số giờ bố đi làm là: 17 - 7 = 10 (giờ).',
  },
  {
    id: 'dl-kho-4',
    topic: 'do-luong',
    difficulty: 'kho',
    prompt: 'Một ngày có 24 giờ. Lúc 2 giờ chiều còn được gọi là mấy giờ theo cách đọc 24 giờ?',
    options: ['12 giờ', '14 giờ', '15 giờ', '16 giờ'],
    correctIndex: 1,
    explanation: 'Sau 12 giờ trưa, ta cộng thêm 2 giờ: 12 + 2 = 14 giờ.',
  },

  // ==========================================
  // 6. HÌNH HỌC (hinh-hoc)
  // ==========================================
  {
    id: 'hh-de-1',
    topic: 'hinh-hoc',
    difficulty: 'de',
    prompt: 'Hình tam giác có bao nhiêu cạnh?',
    options: ['2 cạnh', '3 cạnh', '4 cạnh', '5 cạnh'],
    correctIndex: 1,
    explanation: 'Hình tam giác có 3 đỉnh và 3 cạnh.',
    visual: { type: 'triangle', sides: [4, 5, 6], unit: 'cm' },
  },
  {
    id: 'hh-de-2',
    topic: 'hinh-hoc',
    difficulty: 'de',
    prompt: 'Hình tứ giác có mấy đỉnh và mấy cạnh?',
    options: ['3 đỉnh, 3 cạnh', '4 đỉnh, 4 cạnh', '4 đỉnh, 3 cạnh', '5 đỉnh, 5 cạnh'],
    correctIndex: 1,
    explanation: '"Tứ" nghĩa là bốn. Hình tứ giác có 4 đỉnh và 4 cạnh.',
  },
  {
    id: 'hh-de-3',
    topic: 'hinh-hoc',
    difficulty: 'de',
    prompt: 'Vật nào sau đây có dạng khối cầu?',
    options: ['Hộp phấn', 'Quả bóng đá', 'Lon sữa bò', 'Quyển sách'],
    correctIndex: 1,
    explanation: 'Quả bóng đá tròn đều mọi phía nên có dạng khối cầu.',
  },
  {
    id: 'hh-de-4',
    topic: 'hinh-hoc',
    difficulty: 'de',
    prompt: 'Đoạn thẳng AB dài 6 cm, đoạn thẳng BC dài 4 cm. Đường gấp khúc ABC dài bao nhiêu cm?',
    options: ['2 cm', '10 cm', '12 cm', '24 cm'],
    correctIndex: 1,
    explanation: 'Độ dài đường gấp khúc bằng tổng độ dài các đoạn thẳng: 6 + 4 = 10 (cm).',
    visual: { type: 'polyline', segments: [6, 4], unit: 'cm' },
  },
  {
    id: 'hh-vua-1',
    topic: 'hinh-hoc',
    difficulty: 'vua',
    prompt: 'Tính độ dài đường gấp khúc gồm 3 đoạn thẳng có độ dài lần lượt là 5 cm, 7 cm và 8 cm:',
    options: ['12 cm', '15 cm', '20 cm', '21 cm'],
    correctIndex: 2,
    explanation: 'Độ dài đường gấp khúc là: 5 + 7 + 8 = 20 (cm).',
    visual: { type: 'polyline', segments: [5, 7, 8], unit: 'cm' },
  },
  {
    id: 'hh-vua-2',
    topic: 'hinh-hoc',
    difficulty: 'vua',
    prompt: 'Chu vi của hình tam giác có độ dài các cạnh là 4 cm, 5 cm, 6 cm là:',
    options: ['14 cm', '15 cm', '16 cm', '9 cm'],
    correctIndex: 1,
    explanation: 'Tổng độ dài ba cạnh của hình tam giác là: 4 + 5 + 6 = 15 (cm).',
    visual: { type: 'triangle', sides: [4, 5, 6], unit: 'cm' },
  },
  {
    id: 'hh-vua-3',
    topic: 'hinh-hoc',
    difficulty: 'vua',
    prompt: 'Đâu là đặc điểm của hình chữ nhật?',
    options: [
      'Có 3 cạnh bằng nhau',
      'Có 4 góc vuông và 2 cạnh dài bằng nhau, 2 cạnh ngắn bằng nhau',
      'Không có góc vuông nào',
      'Có hình tròn ở giữa',
    ],
    correctIndex: 1,
    explanation: 'Hình chữ nhật là hình tứ giác đặc biệt có 4 góc vuông, 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.',
    visual: { type: 'rectangle', width: 8, height: 5, unit: 'cm' },
  },
  {
    id: 'hh-vua-4',
    topic: 'hinh-hoc',
    difficulty: 'vua',
    prompt: 'Một hộp sữa đặc hình tròn đứng có hai mặt đáy là hình tròn gọi là khối gì?',
    options: ['Khối lập phương', 'Khối cầu', 'Khối trụ', 'Khối hộp chữ nhật'],
    correctIndex: 2,
    explanation: 'Lon sữa có thân tròn và hai mặt đáy là hình tròn nên có dạng khối trụ.',
  },
  {
    id: 'hh-kho-1',
    topic: 'hinh-hoc',
    difficulty: 'kho',
    prompt: 'Đường gấp khúc ABCD gồm 3 đoạn thẳng dài bằng nhau, mỗi đoạn dài 5 cm. Độ dài đường gấp khúc ABCD là:',
    options: ['8 cm', '15 cm', '20 cm', '10 cm'],
    correctIndex: 1,
    explanation: 'Mỗi đoạn dài 5 cm và có 3 đoạn bằng nhau nên độ dài là: 5 × 3 = 15 (cm) hoặc 5 + 5 + 5 = 15 (cm).',
    visual: { type: 'polyline', segments: [5, 5, 5], unit: 'cm' },
  },
  {
    id: 'hh-kho-2',
    topic: 'hinh-hoc',
    difficulty: 'kho',
    prompt: 'Một hình chữ nhật có chiều dài 8 cm và chiều rộng 5 cm. Tổng độ dài cả 4 cạnh của hình chữ nhật đó là:',
    options: ['13 cm', '26 cm', '21 cm', '40 cm'],
    correctIndex: 1,
    explanation: 'Hình chữ nhật có 2 cạnh dài 8 cm và 2 cạnh rộng 5 cm: 8 + 5 + 8 + 5 = 26 (cm).',
    visual: { type: 'rectangle', width: 8, height: 5, unit: 'cm' },
  },
  {
    id: 'hh-kho-3',
    topic: 'hinh-hoc',
    difficulty: 'kho',
    prompt: 'Từ 3 điểm không thẳng hàng A, B, C, ta nối từng cặp điểm lại thì vẽ được bao nhiêu đoạn thẳng?',
    options: ['2 đoạn thẳng', '3 đoạn thẳng', '4 đoạn thẳng', '6 đoạn thẳng'],
    correctIndex: 1,
    explanation: 'Nối 3 điểm không thẳng hàng ta được 3 đoạn thẳng là AB, BC và AC (tạo thành một hình tam giác).',
  },
  {
    id: 'hh-kho-4',
    topic: 'hinh-hoc',
    difficulty: 'kho',
    prompt: 'Đường gấp khúc MNPQ dài 24 dm. Biết đoạn MN dài 7 dm, đoạn NP dài 8 dm. Hỏi đoạn PQ dài bao nhiêu đề-xi-mét?',
    options: ['8 dm', '9 dm', '10 dm', '15 dm'],
    correctIndex: 1,
    explanation: 'Tổng độ dài MN và NP là 7 + 8 = 15 (dm). Đoạn PQ dài: 24 - 15 = 9 (dm).',
  },

  // ==========================================
  // 7. TƯ DUY VÀ VẬN DỤNG (tu-duy-van-dung)
  // ==========================================
  {
    id: 'td-de-1',
    topic: 'tu-duy-van-dung',
    difficulty: 'de',
    prompt: 'Điền số tiếp theo vào dãy số: 2, 4, 6, 8, ...',
    options: ['9', '10', '11', '12'],
    correctIndex: 1,
    explanation: 'Mỗi số tăng thêm 2 đơn vị: 8 + 2 = 10.',
  },
  {
    id: 'td-de-2',
    topic: 'tu-duy-van-dung',
    difficulty: 'de',
    prompt: 'Điền số tiếp theo vào dãy số: 5, 10, 15, 20, ...',
    options: ['22', '24', '25', '30'],
    correctIndex: 2,
    explanation: 'Mỗi số đứng sau hơn số đứng trước 5 đơn vị: 20 + 5 = 25.',
  },
  {
    id: 'td-de-3',
    topic: 'tu-duy-van-dung',
    difficulty: 'de',
    prompt: 'Con gì có 4 chân? Nếu có 3 con mèo thì có tất cả bao nhiêu cái tai?',
    options: ['4 cái tai', '6 cái tai', '8 cái tai', '12 cái tai'],
    correctIndex: 1,
    explanation: 'Mỗi con mèo có 2 cái tai. 3 con mèo có: 2 × 3 = 6 (cái tai).',
  },
  {
    id: 'td-de-4',
    topic: 'tu-duy-van-dung',
    difficulty: 'de',
    prompt: 'Số nào cộng với 0 cũng bằng chính số đó. Vậy 27 + 0 - 0 bằng bao nhiêu?',
    options: ['0', '27', '28', '72'],
    correctIndex: 1,
    explanation: 'Số nào cộng hoặc trừ 0 đều giữ nguyên giá trị nên kết quả vẫn là 27.',
  },
  {
    id: 'td-vua-1',
    topic: 'tu-duy-van-dung',
    difficulty: 'vua',
    prompt: 'Tìm số thích hợp điền vào dấu ?: 12 + ? = 30',
    options: ['16', '18', '20', '22'],
    correctIndex: 1,
    explanation: 'Để tìm số hạng chưa biết, ta lấy tổng trừ số hạng đã biết: 30 - 12 = 18.',
  },
  {
    id: 'td-vua-2',
    topic: 'tu-duy-van-dung',
    difficulty: 'vua',
    prompt: 'Trong một hàng dọc, bạn Bình đứng thứ 5 từ trên xuống và thứ 4 từ dưới lên. Hỏi hàng đó có tất cả bao nhiêu bạn?',
    options: ['8 bạn', '9 bạn', '10 bạn', '7 bạn'],
    correctIndex: 0,
    explanation: 'Số bạn ở hàng đó là: 5 + 4 - 1 = 8 (bạn) vì bạn Bình được đếm 2 lần.',
  },
  {
    id: 'td-vua-3',
    topic: 'tu-duy-van-dung',
    difficulty: 'vua',
    prompt: 'Điền số tiếp theo vào dãy số: 1, 4, 7, 10, 13, ...',
    options: ['15', '16', '17', '18'],
    correctIndex: 1,
    explanation: 'Quy luật: mỗi số tăng thêm 3 đơn vị. Vậy số tiếp theo là 13 + 3 = 16.',
  },
  {
    id: 'td-vua-4',
    topic: 'tu-duy-van-dung',
    difficulty: 'vua',
    prompt: 'Tìm số bé nhất có hai chữ số mà tổng hai chữ số của nó bằng 9:',
    options: ['18', '27', '90', '19'],
    correctIndex: 0,
    explanation: 'Để số bé nhất, hàng chục phải nhỏ nhất có thể (là 1), vậy hàng đơn vị là 9 - 1 = 8. Số đó là 18.',
  },
  {
    id: 'td-kho-1',
    topic: 'tu-duy-van-dung',
    difficulty: 'kho',
    prompt: 'Hiện nay em 7 tuổi, anh hơn em 5 tuổi. Hỏi 3 năm nữa anh bao nhiêu tuổi?',
    options: ['12 tuổi', '15 tuổi', '10 tuổi', '14 tuổi'],
    correctIndex: 1,
    explanation: 'Hiện nay anh: 7 + 5 = 12 (tuổi). 3 năm nữa anh: 12 + 3 = 15 (tuổi).',
  },
  {
    id: 'td-kho-2',
    topic: 'tu-duy-van-dung',
    difficulty: 'kho',
    prompt: 'Có 10 bông hoa cúc và hồng. Biết số hoa hồng nhiều hơn số hoa cúc 2 bông. Hỏi có bao nhiêu bông hoa hồng?',
    options: ['4 bông', '5 bông', '6 bông', '8 bông'],
    correctIndex: 2,
    explanation: 'Ta thử: 6 hoa hồng + 4 hoa cúc = 10 bông, và 6 - 4 = 2 bông. Vậy có 6 bông hoa hồng.',
  },
  {
    id: 'td-kho-3',
    topic: 'tu-duy-van-dung',
    difficulty: 'kho',
    prompt: 'An nghĩ ra một số. Nếu lấy số đó cộng với 15 rồi trừ đi 8 thì được kết quả là 20. Số An nghĩ là số nào?',
    options: ['13', '17', '27', '15'],
    correctIndex: 0,
    explanation: 'Tính ngược từ cuối: 20 + 8 = 28; rồi 28 - 15 = 13. Thử lại: 13 + 15 - 8 = 20.',
  },
  {
    id: 'td-kho-4',
    topic: 'tu-duy-van-dung',
    difficulty: 'kho',
    prompt: 'Một phép cộng có tổng bằng 50. Nếu tăng một số hạng thêm 12 đơn vị và giữ nguyên số hạng kia thì tổng mới bằng bao nhiêu?',
    options: ['38', '50', '62', '72'],
    correctIndex: 2,
    explanation: 'Khi một số hạng tăng thêm 12 đơn vị thì tổng cũng tăng thêm 12 đơn vị: 50 + 12 = 62.',
  },
];

// ==========================================
// Helper to guarantee 10 distinct questions for ANY topic + difficulty
// ==========================================
function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeUniqueOptions(correctVal: number, deltas: number[], unit = ''): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const set = new Set<number>([correctVal]);
  for (const d of deltas) {
    const candidate = correctVal + d;
    if (candidate >= 0 && !set.has(candidate)) {
      set.add(candidate);
    }
    if (set.size === 4) break;
  }
  let fallback = 1;
  while (set.size < 4) {
    if (!set.has(correctVal + fallback)) set.add(correctVal + fallback);
    fallback++;
  }
  const values = shuffleArray(Array.from(set));
  const correctIndex = values.indexOf(correctVal) as 0 | 1 | 2 | 3;
  const options = values.map((v) => (unit ? `${v} ${unit}` : `${v}`)) as [string, string, string, string];
  return { options, correctIndex };
}

function generateDynamicQuestion(topic: TopicId, difficulty: Difficulty, seedIndex: number): Question {
  const id = `dyn-${topic}-${difficulty}-${Date.now()}-${seedIndex}`;

  if (topic === 'cong-tru') {
    if (difficulty === 'de') {
      const a = 11 + ((seedIndex * 7) % 35);
      const b = 12 + ((seedIndex * 5) % 25);
      const isAdd = seedIndex % 2 === 0;
      if (isAdd) {
        // ensure no carry for Easy
        const a1 = Math.floor(a / 10) * 10 + (a % 5);
        const b1 = Math.floor(b / 10) * 10 + (b % 4);
        const ans = a1 + b1;
        const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 2, -1]);
        return {
          id,
          topic,
          difficulty,
          prompt: `Tính kết quả của phép cộng: ${a1} + ${b1} = ?`,
          options,
          correctIndex,
          explanation: `Cộng hàng đơn vị rồi hàng chục: ${a1} + ${b1} = ${ans}.`,
        };
      }
      const big = 50 + ((seedIndex * 6) % 40);
      const small = 10 + ((seedIndex * 3) % (big % 10 === 0 ? 10 : big % 10 + 10));
      const ans = big - small;
      const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 3, -2]);
      return {
        id,
        topic,
        difficulty,
        prompt: `Tính kết quả của phép trừ: ${big} - ${small} = ?`,
        options,
        correctIndex,
        explanation: `Thực hiện phép trừ: ${big} - ${small} = ${ans}.`,
      };
    }
    if (difficulty === 'vua') {
      const a = 26 + ((seedIndex * 9) % 42);
      const b = 17 + ((seedIndex * 7) % 28);
      const isAdd = seedIndex % 2 === 0;
      if (isAdd) {
        const ans = a + b;
        const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, -2, 4]);
        return {
          id,
          topic,
          difficulty,
          prompt: `Tính phép cộng: ${a} + ${b} = ?`,
          options,
          correctIndex,
          explanation: `Đặt tính thẳng cột và nhớ sang hàng chục: ${a} + ${b} = ${ans}.`,
        };
      }
      const big = 61 + ((seedIndex * 8) % 34);
      const small = 18 + ((seedIndex * 5) % 29);
      const ans = big - small;
      const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 2, -3]);
      return {
        id,
        topic,
        difficulty,
        prompt: `Tính phép trừ: ${big} - ${small} = ?`,
        options,
        correctIndex,
        explanation: `Thực hiện phép trừ có nhớ: ${big} - ${small} = ${ans}.`,
      };
    }
    // kho: 3-digit addition/subtraction
    const a = 210 + ((seedIndex * 43) % 450);
    const b = 120 + ((seedIndex * 31) % 250);
    const isAdd = seedIndex % 2 === 0;
    if (isAdd) {
      const ans = a + b;
      const { options, correctIndex } = makeUniqueOptions(ans, [-100, 100, -10, 10]);
      return {
        id,
        topic,
        difficulty,
        prompt: `Tính: ${a} + ${b} = ?`,
        options,
        correctIndex,
        explanation: `Cộng theo từng hàng từ phải sang trái: ${a} + ${b} = ${ans}.`,
      };
    }
    const big = 560 + ((seedIndex * 37) % 380);
    const small = 120 + ((seedIndex * 29) % 240);
    const ans = big - small;
    const { options, correctIndex } = makeUniqueOptions(ans, [-100, 100, -10, 10]);
    return {
      id,
      topic,
      difficulty,
      prompt: `Tính: ${big} - ${small} = ?`,
      options,
      correctIndex,
      explanation: `Trừ theo từng hàng từ phải sang trái: ${big} - ${small} = ${ans}.`,
    };
  }

  if (topic === 'nhan-chia') {
    const base = seedIndex % 2 === 0 ? 2 : 5;
    if (difficulty === 'de') {
      const k = 2 + (seedIndex % 7);
      const ans = base * k;
      const { options, correctIndex } = makeUniqueOptions(ans, [base, -base, 2, -2]);
      return {
        id,
        topic,
        difficulty,
        prompt: `Tính nhẩm: ${base} × ${k} = ?`,
        options,
        correctIndex,
        explanation: `Theo bảng nhân ${base}: ${base} × ${k} = ${ans}.`,
      };
    }
    if (difficulty === 'vua') {
      const k = 3 + (seedIndex % 8);
      const dividend = base * k;
      const { options, correctIndex } = makeUniqueOptions(k, [1, -1, 2, 3]);
      return {
        id,
        topic,
        difficulty,
        prompt: `Kết quả của phép chia ${dividend} : ${base} là bao nhiêu?`,
        options,
        correctIndex,
        explanation: `Vì ${base} × ${k} = ${dividend} nên ${dividend} : ${base} = ${k}.`,
      };
    }
    const k = 4 + (seedIndex % 6);
    const extra = 10 + (seedIndex % 15);
    const ans = base * k + extra;
    const { options, correctIndex } = makeUniqueOptions(ans, [5, -5, 10, -2]);
    return {
      id,
      topic,
      difficulty,
      prompt: `Tính giá trị biểu thức: ${base} × ${k} + ${extra} = ?`,
      options,
      correctIndex,
      explanation: `Tính nhân trước: ${base} × ${k} = ${base * k}, rồi cộng ${extra} được ${ans}.`,
    };
  }

  if (topic === 'so-va-phep-tinh') {
    if (difficulty === 'de') {
      const n = 22 + ((seedIndex * 11) % 70);
      const askPrev = seedIndex % 2 === 0;
      const ans = askPrev ? n - 1 : n + 1;
      const { options, correctIndex } = makeUniqueOptions(ans, [-2, 2, 10, -10]);
      return {
        id,
        topic,
        difficulty,
        prompt: askPrev ? `Số liền trước của số ${n} là số nào?` : `Số liền sau của số ${n} là số nào?`,
        options,
        correctIndex,
        explanation: askPrev
          ? `Số liền trước của ${n} là ${n} - 1 = ${ans}.`
          : `Số liền sau của ${n} là ${n} + 1 = ${ans}.`,
      };
    }
    if (difficulty === 'vua') {
      const start = 10 + (seedIndex % 4) * 10;
      const step = 10;
      const highlightIndex = 2 + (seedIndex % 3);
      const ans = start + step * highlightIndex;
      const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 5, -5]);
      return {
        id,
        topic,
        difficulty,
        prompt: 'Số thích hợp thay cho dấu ? trên tia số dưới đây là:',
        options,
        correctIndex,
        explanation: `Mỗi khoảng trên tia số tăng thêm ${step} đơn vị, nên vị trí dấu ? là ${ans}.`,
        visual: { type: 'number-line', start, step, count: 5, highlightIndex },
      };
    }
    const h = 2 + (seedIndex % 7);
    const t = (seedIndex * 3) % 9;
    const o = 1 + ((seedIndex * 5) % 8);
    const ans = h * 100 + t * 10 + o;
    const { options, correctIndex } = makeUniqueOptions(ans, [10, -10, 100, 1]);
    return {
      id,
      topic,
      difficulty,
      prompt: `Số gồm ${h} trăm, ${t} chục và ${o} đơn vị được viết là:`,
      options,
      correctIndex,
      explanation: `Ghép lần lượt hàng trăm (${h}), hàng chục (${t}), hàng đơn vị (${o}) ta được số ${ans}.`,
    };
  }

  if (topic === 'toan-co-loi-van') {
    const names = ['Bình', 'Chi', 'Dũng', 'Hà', 'Khoa', 'Linh'];
    const n1 = names[seedIndex % names.length];
    const items = ['quyển vở', 'viên bi', 'bông hoa', 'cái kẹo', 'bút màu'];
    const item = items[seedIndex % items.length];
    if (difficulty === 'de') {
      const a = 12 + (seedIndex % 15);
      const b = 5 + (seedIndex % 10);
      const ans = a + b;
      const { options, correctIndex } = makeUniqueOptions(ans, [-2, 2, 10, -10], item);
      return {
        id,
        topic,
        difficulty,
        prompt: `${n1} có ${a} ${item}, bạn tặng thêm cho ${n1} ${b} ${item}. Hỏi ${n1} có tất cả bao nhiêu ${item}?`,
        options,
        correctIndex,
        explanation: `Số ${item} có tất cả là: ${a} + ${b} = ${ans} (${item}).`,
      };
    }
    if (difficulty === 'vua') {
      const a = 32 + (seedIndex % 25);
      const b = 14 + (seedIndex % 15);
      const ans = a - b;
      const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 2, -2], item);
      return {
        id,
        topic,
        difficulty,
        prompt: `Trong hộp có ${a} ${item}. Em đã dùng hết ${b} ${item}. Hỏi trong hộp còn lại bao nhiêu ${item}?`,
        options,
        correctIndex,
        explanation: `Số ${item} còn lại là: ${a} - ${b} = ${ans} (${item}).`,
      };
    }
    const a = 24 + (seedIndex % 20);
    const diff = 9 + (seedIndex % 8);
    const second = a + diff;
    const ans = a + second;
    const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, -diff, 4], item);
    return {
      id,
      topic,
      difficulty,
      prompt: `Tổ 1 góp được ${a} ${item}, Tổ 2 góp nhiều hơn Tổ 1 là ${diff} ${item}. Hỏi cả hai tổ góp được tất cả bao nhiêu ${item}?`,
      options,
      correctIndex,
      explanation: `Tổ 2 góp: ${a} + ${diff} = ${second}. Cả hai tổ góp: ${a} + ${second} = ${ans} (${item}).`,
    };
  }

  if (topic === 'do-luong') {
    if (difficulty === 'de') {
      const h = 1 + (seedIndex % 11);
      const { options, correctIndex } = makeUniqueOptions(h, [1, -1, 2, 3], 'giờ');
      return {
        id,
        topic,
        difficulty,
        prompt: 'Quan sát đồng hồ bên dưới và cho biết đồng hồ đang chỉ mấy giờ?',
        options,
        correctIndex,
        explanation: `Kim ngắn chỉ số ${h}, kim dài chỉ số 12 nên đồng hồ chỉ ${h} giờ.`,
        visual: { type: 'clock', hour: h, minute: 0 },
      };
    }
    if (difficulty === 'vua') {
      const dm = 2 + (seedIndex % 7);
      const cm = 1 + (seedIndex % 8);
      const ans = dm * 10 + cm;
      const { options, correctIndex } = makeUniqueOptions(ans, [-10, 10, 5, -2], 'cm');
      return {
        id,
        topic,
        difficulty,
        prompt: `Đổi đơn vị đo: ${dm} dm ${cm} cm = ... cm?`,
        options,
        correctIndex,
        explanation: `${dm} dm = ${dm * 10} cm. Cộng thêm ${cm} cm ta được ${ans} cm.`,
      };
    }
    const m = 2 + (seedIndex % 5);
    const cut = 5 + (seedIndex % 12);
    const ans = m * 10 - cut;
    const { options, correctIndex } = makeUniqueOptions(ans, [-5, 5, 10, -10], 'dm');
    return {
      id,
      topic,
      difficulty,
      prompt: `Cuộn dây dài ${m} m, chú thợ cắt bớt ${cut} dm. Hỏi cuộn dây còn lại dài bao nhiêu đề-xi-mét?`,
      options,
      correctIndex,
      explanation: `Đổi ${m} m = ${m * 10} dm. Phần còn lại dài: ${m * 10} - ${cut} = ${ans} (dm).`,
    };
  }

  if (topic === 'hinh-hoc') {
    if (difficulty === 'de') {
      const a = 4 + (seedIndex % 6);
      const b = 5 + (seedIndex % 7);
      const ans = a + b;
      const { options, correctIndex } = makeUniqueOptions(ans, [2, -2, 4, -1], 'cm');
      return {
        id,
        topic,
        difficulty,
        prompt: `Đường gấp khúc gồm hai đoạn thẳng dài ${a} cm và ${b} cm. Tính độ dài đường gấp khúc đó.`,
        options,
        correctIndex,
        explanation: `Độ dài đường gấp khúc là: ${a} + ${b} = ${ans} (cm).`,
        visual: { type: 'polyline', segments: [a, b], unit: 'cm' },
      };
    }
    if (difficulty === 'vua') {
      const a = 3 + (seedIndex % 5);
      const b = 4 + (seedIndex % 6);
      const c = 5 + (seedIndex % 5);
      const ans = a + b + c;
      const { options, correctIndex } = makeUniqueOptions(ans, [2, -2, 4, -3], 'cm');
      return {
        id,
        topic,
        difficulty,
        prompt: `Tính chu vi hình tam giác có độ dài 3 cạnh lần lượt là ${a} cm, ${b} cm và ${c} cm.`,
        options,
        correctIndex,
        explanation: `Chu vi hình tam giác là tổng độ dài 3 cạnh: ${a} + ${b} + ${c} = ${ans} (cm).`,
        visual: { type: 'triangle', sides: [a, b, c], unit: 'cm' },
      };
    }
    const w = 6 + (seedIndex % 6);
    const h = 3 + (seedIndex % 4);
    const ans = (w + h) * 2;
    const { options, correctIndex } = makeUniqueOptions(ans, [-4, 4, -w, 2], 'cm');
    return {
      id,
      topic,
      difficulty,
      prompt: `Một hình chữ nhật có chiều dài ${w} cm, chiều rộng ${h} cm. Tổng độ dài 4 cạnh của hình chữ nhật đó là:`,
      options,
      correctIndex,
      explanation: `Hình chữ nhật có 2 cạnh dài ${w} cm và 2 cạnh rộng ${h} cm: ${w} + ${h} + ${w} + ${h} = ${ans} (cm).`,
      visual: { type: 'rectangle', width: w, height: h, unit: 'cm' },
    };
  }

  // tu-duy-van-dung
  if (difficulty === 'de') {
    const step = 2 + (seedIndex % 3);
    const start = 2 + (seedIndex % 5);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const ans = start + step * 4;
    const { options, correctIndex } = makeUniqueOptions(ans, [-1, 1, step, -step]);
    return {
      id,
      topic,
      difficulty,
      prompt: `Tìm số tiếp theo của dãy số: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Mỗi số tăng thêm ${step} đơn vị, nên số tiếp theo là ${seq[3]} + ${step} = ${ans}.`,
    };
  }
  if (difficulty === 'vua') {
    const known = 14 + (seedIndex % 18);
    const total = 40 + (seedIndex % 25);
    const ans = total - known;
    const { options, correctIndex } = makeUniqueOptions(ans, [-2, 2, 10, -10]);
    return {
      id,
      topic,
      difficulty,
      prompt: `Tìm số thích hợp điền vào ô trống: ${known} + ___ = ${total}`,
      options,
      correctIndex,
      explanation: `Số cần tìm bằng ${total} - ${known} = ${ans}.`,
    };
  }
  const younger = 6 + (seedIndex % 4);
  const gap = 4 + (seedIndex % 5);
  const years = 2 + (seedIndex % 4);
  const ans = younger + gap + years;
  const { options, correctIndex } = makeUniqueOptions(ans, [-years, years, -2, 3], 'tuổi');
  return {
    id,
    topic,
    difficulty,
    prompt: `Năm nay em ${younger} tuổi, chị hơn em ${gap} tuổi. Hỏi ${years} năm nữa chị bao nhiêu tuổi?`,
    options,
    correctIndex,
    explanation: `Hiện nay chị ${younger + gap} tuổi. ${years} năm nữa chị ${younger + gap} + ${years} = ${ans} tuổi.`,
  };
}

export function buildRoundQuestions(
  allCustomQuestions: Question[],
  difficulty: Difficulty,
  topic: TopicId | 'all',
  count = 10
): Question[] {
  const combined = [...allCustomQuestions, ...BUILTIN_QUESTIONS];

  // Filter exact match first
  const exactMatches = combined.filter(
    (q) => q.difficulty === difficulty && (topic === 'all' || q.topic === topic)
  );

  const selected: Question[] = shuffleArray(exactMatches).slice(0, count);

  // If playing a specific topic and we have fewer than 10 exact matches, generate clean dynamic questions for that exact topic & difficulty
  if (selected.length < count) {
    const targetTopics: TopicId[] =
      topic === 'all'
        ? [
            'so-va-phep-tinh',
            'cong-tru',
            'nhan-chia',
            'toan-co-loi-van',
            'do-luong',
            'hinh-hoc',
            'tu-duy-van-dung',
          ]
        : [topic];

    let seed = Math.floor(Math.random() * 20) + 1;
    const seenPrompts = new Set(selected.map((q) => q.prompt));

    while (selected.length < count && seed < 200) {
      const chosenTopic = targetTopics[selected.length % targetTopics.length];
      const gen = generateDynamicQuestion(chosenTopic, difficulty, seed);
      if (!seenPrompts.has(gen.prompt)) {
        seenPrompts.add(gen.prompt);
        selected.push(gen);
      }
      seed++;
    }
  }

  return selected.slice(0, count);
}
