// LINK_APPS_SCRIPT = 'dán link /exec vào đây'
const LINK_APPS_SCRIPT = 'https://script.google.com/macros/s/AKfycbx06zekU7KtPZjVQ06-_WuMEPdVmt74-tsztsXmR0ucS_TdVo2P8CN18GND1lG7mAgp-w/exec';

// ====== THÔNG TIN CỬA HÀNG: SỬA Ở ĐÂY ======
const CUA_HANG = {
  ten: 'Nhà Mộc',
  sdt: '0908 686 922',        // số nhận cuộc gọi
  zalo: '0908 686 922',       // số Zalo, để '' nếu không dùng
  facebook: '',               // ví dụ 'https://facebook.com/tentrang'
  diaChi: '',                 // để '' thì trang không hiện địa chỉ
  gioMoCua: ''                // ví dụ '8:00 - 20:00 mỗi ngày'
};

// ====== CÁC VỊ YẾN: SỬA Ở ĐÂY ======
// gia: để '' thì trang hiện "Nhắn Nhà Mộc để hỏi giá"
// mau: màu nước yến trong hũ; topping: tao, sen, dua, gung, chia hoặc ''
const CAC_VI = [
  { ten: 'Đường phèn', mau: '#FFE7A3', topping: '', gia: '',
    loi: 'Mình là vị nguyên bản, chỉ có yến với đường phèn. Ai mới ăn yến lần đầu thì làm quen với mình trước nha!' },
  { ten: 'Táo đỏ kỷ tử', mau: '#FFC9A8', topping: 'tao', gia: '',
    loi: 'Mình có táo đỏ thái lát và vài hạt kỷ tử, nên vừa thơm vừa ngọt dịu. Ướp lạnh rồi ăn là hợp nhất.' },
  { ten: 'Hạt sen', mau: '#FFF0C9', topping: 'sen', gia: '',
    loi: 'Mình có hạt sen hầm mềm, cắn vào bùi bùi. Ăn chậm một chút để thấy đủ vị nhé.' },
  { ten: 'Lá dứa', mau: '#CDE8AE', topping: 'dua', gia: '',
    loi: 'Mình xanh nhè nhẹ và thơm mùi lá dứa, giống nồi chè của ngoại. Mở nắp ra là cả bếp biết liền!' },
  { ten: 'Gừng', mau: '#FFD98A', topping: 'gung', gia: '',
    loi: 'Mình có gừng tươi nên hơi cay và ấm. Trời mưa thì nhớ ngâm hũ vào nước ấm rồi hẵng ăn.' },
  { ten: 'Hạt chia', mau: '#E9DDF2', topping: 'chia', gia: '',
    loi: 'Mình có hạt chia nở mềm, ăn lạo xạo vui miệng. Mấy bạn nhỏ hay chọn mình lắm đó!' }
];

const DANH_MUC = ['Chuyện nhà', 'Mẹo hay', 'Khuyến mãi', 'Vị mới'];
