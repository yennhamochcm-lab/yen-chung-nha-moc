// Giao diện Happy New Year 2027. Màu, tranh, mũ và câu chữ của mùa này nằm hết trong file này.
window.GIAO_DIEN = window.GIAO_DIEN || {};
(function () {
  // Chữ số bằng bóng đèn: viền, thân màu, rồi một hàng bóng chạy dọc nét chữ.
  function so(net, x, mau, y, to) {
    return '<g transform="translate(' + x + ' ' + (y === undefined ? 282 : y) + ') scale(' + (to || 1.2) + ')" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + net + '" stroke="#0F1A40" stroke-width="42"/><path d="' + net + '" stroke="' + mau + '" stroke-width="34"/>' +
      '<path class="bong-so" d="' + net + '" stroke="#FFF6DC" stroke-width="9" stroke-dasharray="0 19"/></g>';
  }
  const HAI = 'M22 46 a30 30 0 1 1 52 22 L20 128 H82', BAY = 'M18 24 H82 L42 128';
  const MOT = 'M30 46 L56 24 V128', BA = 'M24 24 H78 L48 62 a33 33 0 1 1 -28 48', BON = 'M66 128 V24 L20 96 H88';

  function phao(x, y, r, mau) {
    let tia = '';
    for (let i = 0; i < 12; i++) tia += '<path d="M0 ' + -r * .4 + ' V' + -r + '" transform="rotate(' + i * 30 + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ')" stroke="' + mau + '" stroke-width="5" stroke-linecap="round">' + tia + '</g>';
  }
  let vach = '';
  for (let i = 0; i < 12; i++) vach += '<path d="M280 62 v' + (i % 3 ? 7 : 14) + '" transform="rotate(' + i * 30 + ' 280 134)"/>';

  // Dãy nhà xa: x, y đỉnh, rộng
  const nha = [[-30, 350, 66], [44, 312, 58], [110, 366, 72], [372, 352, 60], [440, 318, 64], [512, 362, 74]];
  let day = '', cua = '';
  nha.forEach(function (n) {
    day += '<rect x="' + n[0] + '" y="' + n[1] + '" width="' + n[2] + '" height="190" rx="6"/>';
    for (let y = n[1] + 16; y < 450; y += 28) for (let x = n[0] + 12; x < n[0] + n[2] - 14; x += 20) if ((x + y) % 3) cua += '<rect x="' + x + '" y="' + y + '" width="9" height="13" rx="2"/>';
  });

  const giay = [[24, 500, '#FFC94D'], [78, 512, '#D6336C'], [128, 498, '#6CC4F5'], [196, 512, '#D6336C'], [250, 500, '#FFC94D'], [318, 510, '#6CC4F5'], [372, 498, '#D6336C'], [430, 512, '#FFC94D'], [486, 500, '#6CC4F5'], [540, 510, '#D6336C']]
    .map(function (g, i) { return '<rect x="' + g[0] + '" y="' + g[1] + '" width="14" height="7" rx="3" fill="' + g[2] + '" transform="rotate(' + (i * 47 % 90 - 45) + ' ' + g[0] + ' ' + g[1] + ')"/>'; }).join('');

  GIAO_DIEN['nam-moi-2027'] = {
    ten: 'Happy New Year 2027',
    hieuUng: 'phao-hoa',
    chu: {
      tieuDe: 'Happy New Year 2027',
      loiMo: 'Đầu năm tặng nhau hũ yến nhỏ. Yến chưng sẵn, ngọt nhẹ, mở nắp là ăn được ngay.',
      nutDat: 'Đặt quà năm mới',
      chonHu: 'Chọn hũ nào mừng năm mới?'
    },
    mau: {
      '--thong': '#1B2A5B', '--thong-nhat': '#2E4182', '--thong-nhat-2': '#3C529B', '--nen-toi': '#121D43',
      '--go-dam': '#1B2A5B', '--chu-mo': '#D3DBF5', '--day': '#8094D6',
      '--tuyet': '#F4F6FD', '--bang': '#E0E6F8', '--bang-dam': '#CBD5F1', '--vien': '#D5DDF2', '--o-vien': '#A7B4DB',
      '--muc': '#18224A', '--muc-nhat': '#535E88',
      '--do': '#CC2B64', '--do-dam': '#B02255', '--do-tham': '#9E1C4B', '--do-tham-2': '#85153D', '--hong': '#FFE8F0', '--ky-tu': '#CC2B64',
      '--den': '#FFC94D', '--den-2': '#93D6FA', '--den-3': '#FFA3C4', '--bo': '#FFE3A6'
    },
    // Phần "Một hũ yến ra đời thế nào?": bốn số sáng đèn đứng trên kệ, pháo hoa ở góc.
    buoc: [[MOT, '#CC2B64'], [HAI, '#E9A21F'], [BA, '#CC2B64'], [BON, '#E9A21F']].map(function (b) {
      return '<svg viewBox="-6 0 112 150" aria-hidden="true">' + so(b[0], 0, b[1], 0, 1) + '</svg>';
    }),
    gocBuoc: '<svg viewBox="0 0 300 170" aria-hidden="true">' + phao(60, 104, 44, '#93D6FA') + phao(160, 62, 56, '#FFC94D') + phao(254, 116, 38, '#FFA3C4') + '</svg>',
    muChim: '<path d="M28 34 Q48 24 70 33 L54 3 Z" fill="#CC2B64" stroke="#CC2B64" stroke-width="3" stroke-linejoin="round"/><path d="M38 21 L63 19 M46 11 L58 11" stroke="#FFC94D" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="5" r="5.5" fill="#FFC94D"/>',
    muHu: '<g stroke="#7A4A2E" stroke-width="4" stroke-linejoin="round"><path d="M32 12 Q60 2 88 12 L63 -24 Z" fill="#CC2B64"/><circle cx="63" cy="-25" r="7.5" fill="#FFC94D"/></g><path d="M46 1 L79 0" stroke="#FFC94D" stroke-width="5" stroke-linecap="round"/>',
    moTaTranh: 'Số 2027 sáng đèn dưới đồng hồ điểm nửa đêm, số 0 là hũ yến đội mũ tiệc và chú chim yến đậu trên số 7',
    oHu: 'x="145" y="263" width="128" height="203"',
    oChim: 'x="426" y="180" width="114" height="114"',
    tranh:
      phao(74, 122, 62, '#FFA3C4') + phao(496, 92, 50, '#93D6FA') +
      '<g fill="#2A3C7C">' + day + '</g><g fill="#FFD67E" opacity=".75">' + cua + '</g>' +
      '<circle cx="280" cy="134" r="92" fill="#FFF4D9" stroke="#FFC94D" stroke-width="13"/><g stroke="#B98A2C" stroke-width="5" stroke-linecap="round">' + vach + '</g>' +
      '<path d="M280 134 V94" stroke="#18224A" stroke-width="11" stroke-linecap="round"/><path d="M280 146 V78" stroke="#CC2B64" stroke-width="5" stroke-linecap="round"/><circle cx="280" cy="134" r="9" fill="#18224A"/>' +
      '<path d="M-2200 516 q1900 -40 2480 -66 q560 30 2480 70 v60 h-4960 Z" fill="var(--tuyet)"/>' +
      so(HAI, 14, '#CC2B64') + so(HAI, 280, '#E9A21F') + so(BAY, 412, '#CC2B64') + '{HU}' +
      '<rect x="4" y="460" width="552" height="20" rx="10" fill="#8A5636"/><path d="M50 480 v26 M510 480 v26" stroke="#7A4A2E" stroke-width="14" stroke-linecap="round"/>' +
      giay + '<g class="chim-dau">{CHIM}</g>'
  };
})();
