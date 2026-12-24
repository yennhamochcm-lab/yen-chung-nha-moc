// Nối trang GitHub với Apps Script. Không cần sửa file này.
function duLieuGitHub() {
  return {
    cuaHang: CUA_HANG,
    cacVi: CAC_VI,
    danhMuc: DANH_MUC,
    baiMo: new URLSearchParams(location.search).get('bai') || '',
    url: new URL('./', location.href).href
  };
}

// Thay cho google.script.run, vì trang không nằm trong Apps Script.
goi = async function (ten, ...thamSo) {
  if (!LINK_APPS_SCRIPT) {
    if (ten === 'layDanhSachBai') return [];
    throw new Error('Trang chưa nối với Apps Script. Hãy dán link web app vào file cau-hinh.js.');
  }
  let tra;
  try {
    // Gửi dạng chữ thường để trình duyệt không hỏi trước (Apps Script không trả lời OPTIONS).
    const r = await fetch(LINK_APPS_SCRIPT, { method: 'POST', body: JSON.stringify({ ham: ten, thamSo: thamSo }) });
    tra = await r.json();
  } catch (e) {
    throw new Error('Chưa kết nối được với Apps Script. Bạn kiểm tra mạng và link web app nhé.');
  }
  if (tra.loi) throw new Error(tra.loi);
  return tra.kq;
};
