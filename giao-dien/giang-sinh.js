// Giao diện Giáng sinh. Màu, tranh, mũ và câu chữ của mùa này nằm hết trong file này.
window.GIAO_DIEN = window.GIAO_DIEN || {};
GIAO_DIEN['giang-sinh'] = {
  ten: 'Giáng sinh',
  hieuUng: 'tuyet',
  chu: {
    tieuDe: 'Noel này, tặng nhau hũ yến nhỏ',
    loiMo: 'Yến chưng sẵn trong hũ thuỷ tinh, ngọt nhẹ, mở nắp là ăn được ngay.',
    nutDat: 'Đặt quà Noel',
    chonHu: 'Chọn hũ nào làm quà?'
  },
  mau: {
    '--thong': '#0E3A30', '--thong-nhat': '#1E5444', '--thong-nhat-2': '#2A6A57', '--nen-toi': '#0A2C25',
    '--go-dam': '#0E3A30', '--chu-mo': '#D5E6DF', '--day': '#7FAE9D',
    '--tuyet': '#F3F8F6', '--bang': '#DCEBE4', '--bang-dam': '#C6DCD2', '--vien': '#D3E2DB', '--o-vien': '#A9C2B8',
    '--muc': '#12302A', '--muc-nhat': '#4F6A62',
    '--do': '#CF2E39', '--do-dam': '#B3222D', '--do-tham': '#A51F29', '--do-tham-2': '#8D1821', '--hong': '#FFE9EA', '--ky-tu': '#CF2E39',
    '--den': '#FFC95C', '--den-2': '#8FE0C0', '--den-3': '#FF9DA1', '--bo': '#FFE3A6'
  },
  muChim: '<path d="M26 32 Q32 5 58 6 Q74 7 77 21 Q68 17 64 23 L68 32 Z" fill="#CF2E39"/><rect x="21" y="27" width="52" height="10" rx="5" fill="#fff" stroke="#DCEBE4" stroke-width="1.5"/><circle cx="77" cy="22" r="6" fill="#fff" stroke="#DCEBE4" stroke-width="1.5"/>',
  muHu: '<g stroke="#7A4A2E" stroke-width="4" stroke-linejoin="round"><path d="M26 14 Q36 -30 72 -29 Q100 -28 107 2 Q92 -8 86 0 L94 14 Z" fill="#CF2E39"/><rect x="17" y="6" width="86" height="17" rx="8.5" fill="#fff"/><circle cx="107" cy="3" r="8" fill="#fff"/></g>',
  moTaTranh: 'Căn nhà gỗ phủ tuyết đêm Noel, hũ yến đội mũ đỏ bên cửa sổ sáng đèn và chú chim yến đậu trên mái',
  // {HU} và {CHIM} được thay bằng hũ yến, chim yến đội mũ của giao diện này.
  oHu: 'x="222" y="312" width="116" height="146"',
  oChim: 'x="368" y="86" width="116" height="116"',
  tranh:
    '<defs><symbol id="cay-thong" viewBox="0 0 100 160"><rect x="43" y="132" width="14" height="28" fill="#7A4A2E"/><g fill="#2A7A5F" stroke="#2A7A5F" stroke-width="8" stroke-linejoin="round"><path d="M50 62 L92 134 H8 Z"/><path d="M50 34 L82 94 H18 Z"/><path d="M50 8 L72 54 H28 Z"/></g><path d="M50 4 L64 32 q-7 7 -14 0 q-7 7 -14 0 Z" fill="#F3F8F6" stroke="#F3F8F6" stroke-width="6" stroke-linejoin="round"/></symbol></defs>' +
    '<circle cx="478" cy="74" r="34" fill="#FFE3A6"/>' +
    '<use href="#cay-thong" x="-34" y="238" width="150" height="240"/><use href="#cay-thong" x="452" y="270" width="130" height="208"/>' +
    '<g class="hoi" fill="none" stroke="#D5E6DF" stroke-width="10" stroke-linecap="round"><path d="M171 92 q-15 -17 0 -32 t0 -32"/><path d="M195 86 q-12 -14 0 -26"/></g>' +
    '<rect x="158" y="120" width="48" height="90" fill="#8A5636"/><rect x="150" y="108" width="64" height="20" rx="10" fill="#F3F8F6"/>' +
    '<path d="M-2200 508 q1900 -40 2480 -66 q560 30 2480 70 v60 h-4960 Z" fill="#F3F8F6"/>' +
    '<rect x="116" y="236" width="328" height="246" rx="10" fill="#C98F63"/>' +
    '<path d="M118 286 h324 M118 336 h324 M118 386 h324 M118 436 h324" stroke="#B07A50" stroke-width="5"/>' +
    '<path d="M80 254 L280 104 L480 254 Z" fill="#CF2E39" stroke="#CF2E39" stroke-width="28" stroke-linejoin="round"/>' +
    '<path d="M280 84 L402 176 q-4 26 -26 12 q-10 28 -34 8 q-14 30 -36 2 q-14 26 -36 0 q-16 30 -40 2 q-20 18 -32 -8 q-24 12 -40 -16 Z" fill="#F3F8F6" stroke="#F3F8F6" stroke-width="14" stroke-linejoin="round"/>' +
    '<path d="M84 270 q49 34 98 0 q49 34 98 0 q49 34 98 0 q49 34 98 0" fill="none" stroke="#0A2620" stroke-width="4"/>' +
    '<g class="bong-den"><circle cx="108" cy="288" r="9" fill="#FFC95C"/><circle cx="156" cy="288" r="9" fill="#8FE0C0"/><circle cx="206" cy="288" r="9" fill="#FF8A8F"/><circle cx="254" cy="288" r="9" fill="#FFC95C"/><circle cx="306" cy="288" r="9" fill="#8FE0C0"/><circle cx="354" cy="288" r="9" fill="#FF8A8F"/><circle cx="404" cy="288" r="9" fill="#FFC95C"/><circle cx="452" cy="288" r="9" fill="#8FE0C0"/></g>' +
    '<circle cx="280" cy="388" r="84" fill="#7A4A2E"/><circle cx="280" cy="388" r="71" fill="#FFD67E"/>{HU}' +
    '<rect x="186" y="452" width="188" height="18" rx="9" fill="#7A4A2E"/><path d="M190 452 q94 -16 180 0 Z" fill="#F3F8F6" stroke="#F3F8F6" stroke-width="6" stroke-linejoin="round"/>' +
    '<g><rect x="62" y="438" width="74" height="60" rx="8" fill="#FFC95C"/><path d="M93 438 h12 v60 h-12 Z" fill="#CF2E39"/><path d="M99 438 q-30 -28 -30 -6 q4 10 30 6 q26 4 30 -6 q0 -22 -30 6" fill="none" stroke="#CF2E39" stroke-width="7" stroke-linejoin="round"/></g>' +
    '<g><rect x="418" y="452" width="60" height="50" rx="8" fill="#CF2E39"/><path d="M443 452 h10 v50 h-10 Z" fill="#F3F8F6"/><path d="M448 452 q-24 -24 -24 -5 q3 8 24 5 q21 3 24 -5 q0 -19 -24 5" fill="none" stroke="#F3F8F6" stroke-width="6" stroke-linejoin="round"/></g>' +
    '<g class="chim-dau">{CHIM}</g>'
};
