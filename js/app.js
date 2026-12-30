/**
- ============================================================================
- PHẦN 1: CẤU HÌNH GOOGLE SHEET CHÍNH THỨC
- ============================================================================
- Khi có thêm sheet mới (VD: THONG_BAO, PHAN_NHOM, THUC_DON...), chỉ cần thêm
- 1 dòng vào DEFAULT_SHEETS với type: "generic" — web sẽ tự động hiển thị!
 */
const DEFAULT_SHEET_ID = "19CoRPOydrG4G4HbXO9rdGLfcGz2Mm2FQgotKMFJH-2o";

const DEFAULT_SHEETS = [
  {
    id: "schedule",
    sheetName: "KHUNG_CHUONG_TRINH",
    label: "Chương trình",
    shortLabel: "Lịch trình",
    icon: "calendar-clock",
    type: "schedule"
  },
  {
    id: "rules",
    sheetName: "NOI_QUY",
    label: "Nội quy khóa tu",
    shortLabel: "Nội quy",
    icon: "scroll-text",
    type: "rules"
  },
  {
    id: "items",
    sheetName: "VAT-DUNG-CAN-THIET",
    label: "Vật dụng cần thiết",
    shortLabel: "Vật dụng",
    icon: "backpack",
    type: "items"
  },
  {
    id: "zalo",
    sheetName: "ZALO_GROUP",
    label: "Nhóm Zalo",
    shortLabel: "Nhóm Zalo",
    icon: "message-circle",
    type: "zalo"
  },
  {
    id: "map",
    sheetName: "SO_DO_CHUA",
    label: "Sơ đồ chùa",
    shortLabel: "Sơ đồ",
    icon: "map",
    type: "map"
  },
  {
    id: "directions",
    sheetName: "DUONG_DEN_CHUA",
    label: "Đường đến chùa",
    shortLabel: "Đường đi",
    icon: "navigation",
    type: "directions"
  },
  {
    id: "feedback",
    sheetName: "GOP_Y",
    label: "Góp ý, tâm sự",
    shortLabel: "Góp ý",
    icon: "message-square-heart",
    type: "feedback"
  }
];

/**
 * Google Form nhận góp ý, tâm sự: https://forms.gle/5eLP9nHvDQWkyJ7c9
 * Nếu đổi form hoặc xóa/tạo lại câu hỏi thì phải cập nhật lại các mã entry bên dưới.
 */
const FEEDBACK_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSc_z_9_Rs8dsXucTw8Pjr7V7gqyHzmwuZvdlUb5mP6beEjoKw/formResponse",
  viewUrl: "https://forms.gle/5eLP9nHvDQWkyJ7c9",
  senderEntry: "entry.927145794",
  messageEntry: "entry.572408347"
};

/**
- Đường dẫn ảnh sơ đồ chùa:
- Ảnh flycam thật kèm số thứ tự và chú giải. Muốn đổi ảnh thì thay file này,
- hoặc ghi đường dẫn URL ảnh công khai. Nếu ảnh lỗi, web hiện sơ đồ vẽ SVG dự phòng.
 */
const TEMPLE_MAP_IMAGE_URL = "assets/so-do-chua.jpg";

/**
- Cấu hình hướng dẫn đường đến chùa bằng video Google Drive:
- - Sau khi có video trên Google Drive, bật quyền chia sẻ
-   "Bất kỳ ai có đường liên kết đều có thể xem" (Viewer).
- - Dán đường dẫn Drive vào trường `driveUrl` bên dưới — trang web sẽ tự động
-   chuyển sang trình phát nhúng (/preview) tương thích máy tính và điện thoại.
- - Bạn có thể thêm nhiều mục vào mảng `videos` nếu có nhiều lộ trình khác nhau.
 */
const DIRECTIONS_CONFIG = {
  placeName: "Tự Viện Phước Duyên",
  address: "8/60 Phạm Tu, Phường Kim Long, TP. Huế",
  coordinates: "16.4596993, 107.5408373",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=16.4596993,107.5408373",
  videos: [
    {
      id: "main",
      title: "Video hướng dẫn đường đến Tự Viện Phước Duyên",
      subtitle: "Lộ trình di chuyển chi tiết vào cổng chùa dành cho khóa sinh",
      duration: "",
      driveUrl: "https://drive.google.com/file/d/1fA_GZhnHoG2H_ptEjMtsE12OC-8i9Anf/view?usp=sharing",
      // Khuyên dùng trên điện thoại: tải video (MP4, H.264 + AAC) lên cùng web rồi ghi
      // đường dẫn vào đây, ví dụ "assets/duong-den-chua.mp4". Để trống thì dùng Google Drive.
      videoUrl: ""
    }
  ]
};

/**
- ============================================================================
- PHẦN 2: DỮ LIỆU DỰ PHÒNG (FALLBACK_DATA) & ĐỊA ĐIỂM SƠ ĐỒ (TEMPLE_LOCATIONS)
- ============================================================================
- Dữ liệu này hiển thị tức thì trước khi Google Sheet tải xong hoặc khi
- trình duyệt không kết nối được tới Google Sheets.
 */
const FALLBACK_DATA = {
  KHUNG_CHUONG_TRINH: [
    { "STT": "1", "Ngày": "2027-01-02", "Giờ bắt đầu": "17:30", "Giờ kết thúc": "18:30", "Tên hoạt động": "Dược thực", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "Thời gian dùng cơm: 17h30 – 18h30. Địa điểm: khu vực bếp.\nCác bạn vui lòng sắp xếp đến dùng cơm đúng khung giờ quy định." },
    { "STT": "2", "Ngày": "2027-01-02", "Giờ bắt đầu": "18:30", "Giờ kết thúc": "19:00", "Tên hoạt động": "Báo danh, sinh hoạt nhóm", "Ghi chú": "Cất hành lý", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "3", "Ngày": "2027-01-02", "Giờ bắt đầu": "19:00", "Giờ kết thúc": "20:30", "Tên hoạt động": "Khai khóa, Pháp thoại", "Ghi chú": "Có chương trình riêng", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "4", "Ngày": "2027-01-02", "Giờ bắt đầu": "20:30", "Giờ kết thúc": "22:00", "Tên hoạt động": "Sinh hoạt nhóm", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "6", "Ngày": "2027-01-02", "Giờ bắt đầu": "22:00", "Giờ kết thúc": "04:00", "Tên hoạt động": "Chỉ tịnh", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "7", "Ngày": "2027-01-03", "Giờ bắt đầu": "04:00", "Giờ kết thúc": "05:00", "Tên hoạt động": "Ngồi thiền, tụng kinh", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "8", "Ngày": "2027-01-03", "Giờ bắt đầu": "05:00", "Giờ kết thúc": "06:00", "Tên hoạt động": "Chấp tác, vệ sinh cá nhân", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "9", "Ngày": "2027-01-03", "Giờ bắt đầu": "06:00", "Giờ kết thúc": "07:00", "Tên hoạt động": "Tảo thực", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "10", "Ngày": "2027-01-03", "Giờ bắt đầu": "07:00", "Giờ kết thúc": "10:30", "Tên hoạt động": "Cùng nấu bằng tâm thương", "Ghi chú": "", "Nổi bật": "TRUE", "Chuẩn bị": "Các nhóm chủ động phân công nhiệm vụ cho từng thành viên, bao gồm: đi chợ, quay dựng video, cắm hoa và chuẩn bị nội dung thuyết trình để trình bày trước Thầy và Ban Giám khảo chấm điểm." },
    { "STT": "11", "Ngày": "2027-01-03", "Giờ bắt đầu": "10:30", "Giờ kết thúc": "12:00", "Tên hoạt động": "Thọ trai, chấm điểm", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "12", "Ngày": "2027-01-03", "Giờ bắt đầu": "12:00", "Giờ kết thúc": "12:30", "Tên hoạt động": "Chấp tác", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "13", "Ngày": "2027-01-03", "Giờ bắt đầu": "12:30", "Giờ kết thúc": "13:30", "Tên hoạt động": "Chỉ tịnh", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "14", "Ngày": "2027-01-03", "Giờ bắt đầu": "13:30", "Giờ kết thúc": "14:00", "Tên hoạt động": "Thức chúng, vệ sinh cá nhân", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "15", "Ngày": "2027-01-03", "Giờ bắt đầu": "14:00", "Giờ kết thúc": "15:00", "Tên hoạt động": "Sinh hoạt theo nhóm", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "Các nhóm sinh hoạt theo chương trình nhóm đã chuẩn bị trước" },
    { "STT": "16", "Ngày": "2027-01-03", "Giờ bắt đầu": "15:00", "Giờ kết thúc": "16:00", "Tên hoạt động": "Pháp thoại", "Ghi chú": "", "Nổi bật": "FALSE", "Chuẩn bị": "" },
    { "STT": "17", "Ngày": "2027-01-03", "Giờ bắt đầu": "16:00", "Giờ kết thúc": "18:00", "Tên hoạt động": "Bế mạc", "Ghi chú": "", "Nổi bật": "TRUE", "Chuẩn bị": "" }
  ],
  NOI_QUY: [
    { "STT": "1", "Nội dung": "Luôn cung kính, nghe lời Quý Thầy; nghe theo hiệu lệnh, nhắc nhở của các bạn trong Ban tổ chức (BTC)." },
    { "STT": "2", "Nội dung": "Khi nghe hiệu lệnh tập trung thì lập tức tập trung theo chúng, ngay thẳng, trật tự." },
    { "STT": "3", "Nội dung": "Hoan hỷ, hòa nhã, yêu thương và giúp đỡ bạn đồng tu." },
    { "STT": "4", "Nội dung": "Giữ oai nghi lúc đi, đứng, nằm, ngồi." },
    { "STT": "5", "Nội dung": "Không sử dụng điện thoại di động, ipad, máy tính và các vật dụng điện tử khác." },
    { "STT": "6", "Nội dung": "Không hút thuốc hay sử dụng các chất kích thích." },
    { "STT": "7", "Nội dung": "Bảo vệ cảnh quan khuôn viên chùa. Không xả rác bừa bãi, để đồ đạc (bồ đoàn, tọa cụ, chén, dĩa, vật dụng trong chùa, dụng cụ trong nhà vệ sinh…) vào lại vị trí cũ sau khi sử dụng." },
    { "STT": "8", "Nội dung": "Không ăn ngủ phi thời. Giờ nghe giảng, tu tập, ăn cơm, chỉ tịnh phải giữ im lặng." },
    { "STT": "9", "Nội dung": "Nam nữ tuyệt đối không được ngồi riêng tâm sự, không được qua lại khu vực của nhau vào thời khóa chỉ tịnh." },
    { "STT": "10", "Nội dung": "Không được ra khỏi phạm vi chùa trong suốt thời gian khóa tu khi không có sự đồng ý của BTC." },
    { "STT": "11", "Nội dung": "Không được cười đùa gây mất trật tự." },
    { "STT": "12", "Nội dung": "Không lớn tiếng nói lời thô tục, tranh cãi và đánh nhau." },
    { "STT": "13", "Nội dung": "Ngủ dậy phải xếp mùng mền, chiếu gối gọn gàng và ngay ngắn." },
    { "STT": "14", "Nội dung": "Không được tự ý bẻ cành, hái quả trong khuôn viên chùa." }
  ],
  "VAT-DUNG-CAN-THIET": [
    { "STT": "1", "Vật dụng": "Pháp phục / Quần áo kín đáo", "Ghi chú": "Mang theo đồ lam hoặc quần áo dài tay, lịch sự, thoải mái phù hợp sinh hoạt tại tự viện." },
    { "STT": "2", "Vật dụng": "Đồ vệ sinh cá nhân", "Ghi chú": "Bàn chải, kem đánh răng, khăn mặt, sữa tắm... (dùng cho sinh hoạt 1 ngày 1 đêm)." },
    { "STT": "3", "Vật dụng": "Giấy tờ tùy thân (CCCD)", "Ghi chú": "Mang theo để BTC kiểm tra, đối chiếu thông tin khi làm thủ tục ghi danh." },
    { "STT": "4", "Vật dụng": "Thuốc đặc trị / Thuốc cá nhân", "Ghi chú": "Chủ động mang theo đầy đủ thuốc theo chỉ định của bác sĩ (nếu có) hoặc dầu gió, thuốc cá nhân." },
    { "STT": "5", "Vật dụng": "Dép quai hậu / Giày thể thao", "Ghi chú": "Thuận tiện di chuyển và tham gia các hoạt động ngoài trời, thiền hành." },
    { "STT": "6", "Vật dụng": "Áo khoác mỏng", "Ghi chú": "Dùng giữ ấm vào buổi tối hoặc sáng sớm khi ngồi thiền, thiền hành." },
    { "STT": "7", "Vật dụng": "Bình nước cá nhân", "Ghi chú": "Giúp bổ sung nước suốt khóa tu và hạn chế sử dụng chai nhựa dùng một lần." },
    { "STT": "8", "Vật dụng": "Khẩu trang", "Ghi chú": "Chuẩn bị dự phòng để bảo vệ sức khỏe khi sinh hoạt tập trung." },
    { "STT": "9", "Vật dụng": "Sổ tay và bút", "Ghi chú": "Dùng ghi chép trong giờ pháp thoại, viết lời ước nguyện và cảm niệm khóa tu." },
    { "STT": "10", "Vật dụng": "Túi đựng đồ cá nhân / Túi vải", "Ghi chú": "Dùng đựng quần áo, vật dụng gọn gàng khi nhận chúng và cất hành lý." }
  ],
  ZALO_GROUP: [
    { "Tên nhóm": "Nhóm Chung Khóa Tu", "Trưởng nhóm": "", "Mô tả": "Nhóm chung của BTC và toàn bộ khóa sinh khóa tu “Cùng Chánh Tâm Một Ngày Một Đêm An Lạc”.", "Ghi chú": "Bắt buộc tham gia", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Chánh Tâm Nhỏ", "Trưởng nhóm": "Minh Châu", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Chánh Tâm Nhỏ.", "Ghi chú": "", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Tâm An", "Trưởng nhóm": "Trà My", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Tâm An.", "Ghi chú": "", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Hít Thở Mỉm Cười", "Trưởng nhóm": "Giản Đơn", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Hít Thở Mỉm Cười.", "Ghi chú": "", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Nắng Yêu Thương", "Trưởng nhóm": "", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Nắng Yêu Thương.", "Ghi chú": "", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Thích Yêu Thương", "Trưởng nhóm": "", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Thích Yêu Thương.", "Ghi chú": "", "Link Zalo": "" },
    { "Tên nhóm": "Nhóm Tương Sinh", "Trưởng nhóm": "Mỹ Chân", "Mô tả": "Nhóm sinh hoạt dành cho khóa sinh thuộc chúng Tương Sinh.", "Ghi chú": "", "Link Zalo": "" }
  ]
};

/** Danh sách tọa độ và thông tin 12 khu vực trên sơ đồ Tự Viện Phước Duyên */
const TEMPLE_LOCATIONS = [
  { code: "1", group: "blue", x: 690, y: 668, title: "Cổng chùa", detail: "Lối vào chính và khu vực đón tiếp khóa sinh" },
  { code: "2", group: "blue", x: 685, y: 468, title: "Chánh Điện & Như Lai Thiền Đường", detail: "Tầng 1: Như Lai Thiền Đường (Lớp học) • Tầng 2: Chánh Điện" },
  { code: "3", group: "blue", x: 650, y: 405, title: "Hậu tổ", detail: "Tầng 2: Hậu tổ" },
  { code: "4", group: "blue", x: 574, y: 262, title: "Điện thánh", detail: "Tầng 2: Điện thánh" },
  { code: "5", group: "blue", x: 568, y: 472, title: "Rạp Văn Phòng", detail: "Khu vực sân trước Văn Phòng" },
  { code: "6", group: "amber", x: 498, y: 375, title: "Văn Phòng & Tịnh Quang", detail: "Tầng 1: Văn Phòng • Tầng 2: Tịnh Quang" },
  { code: "7", group: "amber", x: 312, y: 474, title: "Hồ Tâm", detail: "Khu tiểu cảnh giữa sân gạch" },
  { code: "8", group: "amber", x: 112, y: 458, title: "Khu nhà 8", detail: "Hầm: Tầng hầm • Tầng 2: Tịnh Nhân • Tầng 3: Thư viện" },
  { code: "8-1", group: "amber", x: 208, y: 525, title: "Phòng lớn", detail: "Tầng 1: Phòng lớn" },
  { code: "8-2", group: "amber", x: 199, y: 478, title: "Phòng nhỏ 1", detail: "Tầng 1: Phòng nhỏ 1" },
  { code: "8-3", group: "amber", x: 190, y: 432, title: "Phòng nhỏ 2", detail: "Tầng 1: Phòng nhỏ 2" },
  { code: "9", group: "amber", x: 345, y: 274, title: "Cầu bưởi", detail: "Hành lang nối nhà 8 và Văn Phòng" },
  { code: "10", group: "amber", x: 238, y: 174, title: "Bến tre", detail: "Khu vực cây xanh phía sau nhà 8" },
  { code: "11", group: "green", x: 836, y: 242, title: "Bếp & Đoàn quán", detail: "Tầng 1: Bếp • Tầng 2: Đoàn quán" },
  { code: "12", group: "green", x: 906, y: 344, title: "Bếp & Lớp học Anh văn", detail: "Tầng 1: Bếp • Tầng 2: Lớp học Anh văn" }
];

/**
- ============================================================================
- PHẦN 3: TRẠNG THÁI ỨNG DỤNG (APP STATE)
- ============================================================================
 */
const appState = {
  activeTabId: DEFAULT_SHEETS[0].id,
  sheetData: {},
  scheduleDayFilter: "ALL",
  scheduleSearch: "",
  rulesLargeText: false,
  mapSearch: "",
  mapImageFailed: false,
  activeVideoId: DIRECTIONS_CONFIG.videos[0].id,
  directionsAspect: "16:9",
  isSwitchingTab: false,
  moreMenuOpen: false,
  tabSwitchTimer: null
};

/**
- ============================================================================
- PHẦN 4: TIỆN ÍCH CHUNG (UTILS)
- ============================================================================
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeKey(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]/g, "");
}

/** Nhớ kết quả chuẩn hóa tên cột để không phải tính lại cho từng ô */
const normalizedKeyCache = new Map();
function getNormalizedKey(key) {
  let normalized = normalizedKeyCache.get(key);
  if (normalized === undefined) {
    normalized = normalizeKey(key);
    normalizedKeyCache.set(key, normalized);
  }
  return normalized;
}

function getCellText(row, key) {
  const val = row[key];
  return val === undefined || val === null ? "" : String(val).trim();
}

/**
- Tìm giá trị cột linh hoạt dựa theo danh sách từ khóa tên cột.
- Lưu ý: bản viết trước của hàm này làm treo trang trên Chrome 159 (lỗi JIT) khi đọc
- dữ liệu từ Google Sheet. Nếu sửa hàm, hãy thử lại trên Chrome với dữ liệu thật.
 */
function getField(row, possibleKeys) {
  if (!row || typeof row !== "object") return "";
  for (let i = 0; i < possibleKeys.length; i++) {
    const text = getCellText(row, possibleKeys[i]);
    if (text) return text;
  }
  const targets = possibleKeys.map((key) => getNormalizedKey(key));
  const keys = Object.keys(row);
  for (let i = 0; i < keys.length; i++) {
    if (targets.includes(getNormalizedKey(keys[i]))) {
      const text = getCellText(row, keys[i]);
      if (text) return text;
    }
  }
  return "";
}

function isTruthyFlag(val) {
  const s = String(val || "").trim().toLowerCase();
  return s === "true" || s === "1" || s === "có" || s === "yes" || s === "x";
}

/** Định dạng ngày từ YYYY-MM-DD hoặc DD/MM/YYYY sang DD/MM/YYYY */
function formatDateVN(dateStr) {
  const s = String(dateStr || "").trim();
  if (!s) return "";
  const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[3].padStart(2, "0")}/${isoMatch[2].padStart(2, "0")}/${isoMatch[1]}`;
  }
  const gvizMatch = s.match(/^Date\((\d{4}),\s*(\d{1,2}),\s*(\d{1,2})\)/);
  if (gvizMatch) {
    const d = String(Number(gvizMatch[3])).padStart(2, "0");
    const m = String(Number(gvizMatch[2]) + 1).padStart(2, "0");
    return `${d}/${m}/${gvizMatch[1]}`;
  }
  return s;
}

/** Định dạng giờ từ H:mm, HH:mm hoặc HH:mm:ss sang HHhmm (VD: 7:00 -> 07h00) */
function formatTimeVN(timeStr) {
  const s = String(timeStr || "").trim();
  const m = s.match(/^(\d{1,2})[:hH](\d{2})/);
  return m ? `${m[1].padStart(2, "0")}h${m[2]}` : s;
}

/** Chuyển ngày + giờ thành đối tượng Date (giờ địa phương) */
function parseDateTime(dateStr, timeStr) {
  const dVN = formatDateVN(dateStr);
  const dm = dVN.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!dm) return null;
  const day = Number(dm[1]);
  const month = Number(dm[2]) - 1;
  const year = Number(dm[3]);

  const tm = String(timeStr || "").trim().match(/^(\d{1,2})[:hH](\d{2})/);
  const hour = tm ? Number(tm[1]) : 0;
  const minute = tm ? Number(tm[2]) : 0;
  return new Date(year, month, day, hour, minute, 0);
}

/** Hiển thị thông báo dạng Toast (không dùng alert) */
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const styles = {
    success: "bg-sage-800 text-white border-sage-600",
    error: "bg-red-800 text-white border-red-600",
    info: "bg-lotus-900 text-white border-lotus-700"
  };
  const toast = document.createElement("div");
  toast.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2 transition-all duration-300 ${styles[type] || styles.info}`;
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-8px)";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/** Sao chép văn bản an toàn (hỗ trợ cả iframe) */
function copyText(text, successMessage = "Đã sao chép đường dẫn!") {
  try {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showToast(successMessage, "success");
  } catch (err) {
    showToast("Không thể sao chép tự động, bạn vui lòng chọn và copy thủ công.", "error");
  }
}

/**
- ============================================================================
- PHẦN 5: ĐỌC DỮ LIỆU TRỰC TIẾP TỪ GOOGLE SHEETS (GVIZ JSON)
- ============================================================================
 */
async function fetchGoogleSheet(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${DEFAULT_SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const text = await response.text();
  const startIdx = text.indexOf("{");
  const endIdx = text.lastIndexOf("}");
  if (startIdx === -1 || endIdx === -1) {
    throw new Error("Định dạng dữ liệu không hợp lệ");
  }
  const json = JSON.parse(text.substring(startIdx, endIdx + 1));
  if (!json.table || !json.table.cols) {
    return [];
  }

  const cols = json.table.cols.map((c, idx) => (c.label || c.id || `Cột ${idx + 1}`).trim());
  const rows = (json.table.rows || []).map((r) => {
    const obj = {};
    cols.forEach((colName, i) => {
      const cell = r.c ? r.c[i] : null;
      if (!cell || (cell.v === null && !cell.f)) {
        obj[colName] = "";
      } else if (cell.f !== undefined && cell.f !== null && String(cell.f).trim() !== "") {
        obj[colName] = String(cell.f).trim();
      } else {
        obj[colName] = String(cell.v).trim();
      }
    });
    return obj;
  });

  // Lọc bỏ các hàng hoàn toàn trống
  return rows.filter((row) => Object.values(row).some((v) => String(v).trim() !== ""));
}

/** Lưu dữ liệu Sheet lần tải gần nhất trên máy người dùng, để lần sau mở là có ngay */
const SHEET_CACHE_KEY = `sheetData:${DEFAULT_SHEET_ID}`;

function readSheetCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(SHEET_CACHE_KEY));
    return cached && typeof cached === "object" ? cached : {};
  } catch (err) {
    return {};
  }
}

function saveSheetCache(sheetName, rows) {
  try {
    localStorage.setItem(SHEET_CACHE_KEY, JSON.stringify({ ...readSheetCache(), [sheetName]: rows }));
  } catch (err) {
    // Trình duyệt chặn hoặc đầy bộ nhớ: bỏ qua, web vẫn chạy bình thường
  }
}

/** Tải một sheet và cập nhật ngay phần giao diện liên quan nếu dữ liệu thay đổi */
async function refreshSheet(sheet) {
  const name = sheet.sheetName;
  try {
    const rows = await fetchGoogleSheet(name);
    if (rows.length === 0) return false;
    if (JSON.stringify(rows) !== JSON.stringify(appState.sheetData[name])) {
      appState.sheetData[name] = rows;
      saveSheetCache(name, rows);
      // Tab đang chuyển sẽ tự vẽ với dữ liệu mới khi loader kết thúc
      if (!appState.isSwitchingTab && sheet.id === appState.activeTabId) {
        renderCurrentTab();
      }
      if (sheet.type === "schedule") {
        updateLiveStatus();
        updateHeaderRetreatDate();
      }
    }
    return true;
  } catch (err) {
    console.warn(`Không tải được sheet "${name}", dùng dữ liệu lưu sẵn:`, err);
    return false;
  }
}

/** Tải tất cả các sheet cấu hình, sheet nào về trước hiển thị trước */
async function refreshAllSheets(silent = false) {
  const sheetsToFetch = DEFAULT_SHEETS.filter((s) => !["map", "directions", "feedback"].includes(s.type));
  const results = await Promise.all(sheetsToFetch.map(refreshSheet));

  if (!silent) {
    if (results.some(Boolean)) {
      showToast("Đã đồng bộ dữ liệu khóa tu mới nhất.", "success");
    } else {
      showToast("Đang hiển thị dữ liệu lưu sẵn.", "info");
    }
  }
}

/** Thay các thẻ <i data-lucide="..."> bằng SVG lấy từ js/icons.js */
function safeCreateIcons() {
  const icons = window.LUCIDE_ICONS || {};
  document.querySelectorAll("i[data-lucide]").forEach((el) => {
    const name = el.getAttribute("data-lucide");
    if (!icons[name]) {
      console.warn(`Thiếu icon "${name}", hãy chạy: npm run build`);
      return;
    }
    const tpl = document.createElement("template");
    tpl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
    const svg = tpl.content.firstChild;
    svg.setAttribute("class", el.className);
    el.replaceWith(svg);
  });
}

/**
- ============================================================================
- PHẦN 6: ĐIỀU HƯỚNG TAB & TRẠNG THÁI TRỰC TIẾP
- ============================================================================
 */
/** Hiển thị khung loader hoa sen nhẹ nhàng trong lúc chuyển tab */
function renderTabLoader(sheet) {
  const container = document.getElementById("sheetContentContainer");
  if (!container) return;

  container.classList.remove("animate-fade-up");
  void container.offsetWidth;
  container.classList.add("animate-fade-up");

  container.innerHTML = `
    <div role="status" aria-live="polite"
      class="bg-white/90 rounded-2xl border border-lotus-200/80 shadow-sm min-h-[260px] sm:min-h-[340px] px-6 py-12 flex flex-col items-center justify-center text-center gap-4">
      <div class="relative w-16 h-16 flex items-center justify-center">
        <span class="absolute inset-0 rounded-full bg-sage-100 lotus-ripple"></span>
        <span class="absolute inset-0 rounded-full border-[3px] border-sage-100 border-t-sage-600 animate-spin"></span>
        <svg class="w-7 h-7 text-sage-700 animate-pulse" viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">
          <path d="M100 24 C114 56, 128 86, 100 128 C72 86, 86 56, 100 24 Z" />
          <path d="M100 128 C134 110, 162 86, 168 52 C140 62, 114 90, 100 128 Z" opacity="0.82" />
          <path d="M100 128 C66 110, 38 86, 32 52 C60 62, 86 90, 100 128 Z" opacity="0.82" />
          <path d="M100 134 C138 134, 172 120, 186 96 C152 96, 124 112, 100 134 Z" opacity="0.6" />
          <path d="M100 134 C62 134, 28 120, 14 96 C48 96, 76 112, 100 134 Z" opacity="0.6" />
          <ellipse cx="100" cy="148" rx="64" ry="8" opacity="0.45" />
        </svg>
      </div>

      <div class="space-y-2.5">
        <p class="font-serif text-sm sm:text-base font-medium text-lotus-800">
          Đang mở ${escapeHtml(sheet.label)}...
        </p>
        <div class="w-32 h-1 mx-auto rounded-full bg-lotus-100 overflow-hidden">
          <div class="w-12 h-full rounded-full bg-gradient-to-r from-sage-500 to-lotus-400 loader-bar-slide"></div>
        </div>
      </div>
    </div>
  `;
}

function switchTab(tabId) {
  const targetSheet = DEFAULT_SHEETS.find((s) => s.id === tabId);
  if (!targetSheet) return;
  if (tabId === appState.activeTabId) return closeMoreMenu();
  appState.moreMenuOpen = false;

  // Hủy bộ đếm chuyển tab cũ nếu người dùng bấm liên tiếp nhiều tab
  if (appState.tabSwitchTimer) {
    clearTimeout(appState.tabSwitchTimer);
    appState.tabSwitchTimer = null;
  }

  appState.activeTabId = tabId;
  appState.isSwitchingTab = true;
  renderTabs();
  renderTabLoader(targetSheet);

  if (window.scrollY > 240) {
    window.scrollTo({ top: 180, behavior: "smooth" });
  }

  appState.tabSwitchTimer = setTimeout(() => {
    appState.isSwitchingTab = false;
    appState.tabSwitchTimer = null;
    renderCurrentTab();
  }, 320);
}

/** Render danh sách tab trên cả Desktop (trên cùng) và Mobile (dưới cùng) */
/** Số mục hiện sẵn ở thanh dưới điện thoại, các mục còn lại nằm trong nút "Thêm" */
const MOBILE_PRIMARY_TABS = 4;

function mobileTabButton(sheet) {
  const isActive = sheet.id === appState.activeTabId;
  const activeClass = isActive ? "text-sage-800 bg-sage-100 font-semibold" : "text-lotus-700";
  return `
    <button type="button" onclick="switchTab('${escapeHtml(sheet.id)}')" ${isActive ? 'aria-current="page"' : ""}
      class="flex-1 min-w-0 min-h-[52px] flex flex-col items-center justify-center gap-1 px-0.5 rounded-xl text-[11px] leading-tight text-center transition ${activeClass}">
      <i data-lucide="${escapeHtml(sheet.icon)}" class="w-5 h-5 shrink-0"></i>
      <span>${escapeHtml(sheet.shortLabel || sheet.label)}</span>
    </button>
  `;
}

function toggleMoreMenu() {
  appState.moreMenuOpen = !appState.moreMenuOpen;
  renderTabs();
}

function closeMoreMenu() {
  if (!appState.moreMenuOpen) return;
  appState.moreMenuOpen = false;
  renderTabs();
}

// Đóng bảng "Thêm" khi chạm ra ngoài hoặc nhấn Esc
document.addEventListener("click", (e) => {
  if (e.target.isConnected && !e.target.closest("#mobileBottomNav")) closeMoreMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMoreMenu();
});

function renderTabs() {
  const desktopContainer = document.getElementById("desktopTabs");
  const mobileContainer = document.getElementById("mobileTabs");

  if (desktopContainer) {
    desktopContainer.innerHTML = DEFAULT_SHEETS.map((sheet) => {
      const isActive = sheet.id === appState.activeTabId;
      const activeClass = isActive
        ? "bg-sage-700 text-white shadow-sm"
        : "text-lotus-800 hover:bg-lotus-100 hover:text-sage-800";
      return `
        <button type="button" onclick="switchTab('${escapeHtml(sheet.id)}')" ${isActive ? 'aria-current="page"' : ""}
          class="flex-1 min-w-0 flex flex-col items-center justify-center gap-1 px-1.5 py-2 rounded-xl text-xs lg:text-[13px] leading-tight text-center font-semibold transition ${activeClass}">
          <i data-lucide="${escapeHtml(sheet.icon)}" class="w-5 h-5 shrink-0"></i>
          <span>${escapeHtml(sheet.label)}</span>
        </button>
      `;
    }).join("");
  }

  if (mobileContainer) {
    const primary = DEFAULT_SHEETS.slice(0, MOBILE_PRIMARY_TABS);
    const more = DEFAULT_SHEETS.slice(MOBILE_PRIMARY_TABS);
    const moreActive = appState.moreMenuOpen || more.some((s) => s.id === appState.activeTabId);
    mobileContainer.innerHTML = `
      ${primary.map(mobileTabButton).join("")}
      <button type="button" onclick="toggleMoreMenu()" aria-expanded="${Boolean(appState.moreMenuOpen)}"
        class="flex-1 min-w-0 min-h-[52px] flex flex-col items-center justify-center gap-1 px-0.5 rounded-xl text-[11px] leading-tight transition ${moreActive ? "text-sage-800 bg-sage-100 font-semibold" : "text-lotus-700"}">
        <i data-lucide="menu" class="w-5 h-5 shrink-0"></i>
        <span>Thêm</span>
      </button>
      ${appState.moreMenuOpen ? `
        <div class="absolute bottom-full inset-x-0 bg-white border-t border-lotus-200 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] p-2">
          <div class="flex gap-1 max-w-md mx-auto">${more.map(mobileTabButton).join("")}</div>
        </div>
      ` : ""}
    `;
  }

  safeCreateIcons();
}

/** Chuẩn hóa danh sách hoạt động từ sheet KHUNG_CHUONG_TRINH */
function getScheduleEvents() {
  const rawRows = appState.sheetData["KHUNG_CHUONG_TRINH"] || FALLBACK_DATA.KHUNG_CHUONG_TRINH || [];
  return rawRows.map((row, idx) => {
    const dateRaw = getField(row, ["Ngày", "Ngay", "Date"]);
    const dateVN = formatDateVN(dateRaw);
    const startStr = getField(row, ["Giờ bắt đầu", "Gio bat dau", "Start", "Bắt đầu"]);
    const endStr = getField(row, ["Giờ kết thúc", "Gio ket thuc", "End", "Kết thúc"]);
    const timeRange = [startStr, endStr].filter(Boolean).map(formatTimeVN).join(" - ");

    const activity = getField(row, ["Tên hoạt động", "Ten hoat dong", "Hoạt động", "Nội dung"]);
    const note = getField(row, ["Ghi chú", "Ghi chu", "Lưu ý", "Note"]);
    const highlight = isTruthyFlag(getField(row, ["Nổi bật", "Noi bat", "Highlight"]));
    const preparation = getField(row, ["Chuẩn bị", "Chuan bi", "Cần chuẩn bị", "Can chuan bi", "Lưu ý chuẩn bị", "Preparation"]);

    const startDT = parseDateTime(dateRaw, startStr);
    let endDT = parseDateTime(dateRaw, endStr);
    if (startDT && endDT && endDT.getTime() <= startDT.getTime()) {
      // Hoạt động kéo dài qua nửa đêm (VD: 22:00 - 00:30)
      endDT = new Date(endDT.getTime());
      endDT.setDate(endDT.getDate() + 1);
    }

    return {
      idx,
      stt: getField(row, ["STT", "stt"]) || String(idx + 1),
      dateRaw,
      dateVN,
      startStr,
      endStr,
      timeRange,
      activity,
      note,
      highlight,
      preparation,
      startDT,
      endDT
    };
  });
}

/** Cập nhật khoảng thời gian khóa tu ở header lấy từ khung chương trình */
function updateHeaderRetreatDate() {
  const el = document.getElementById("headerRetreatDate");
  if (!el) return;

  const timedEvents = getScheduleEvents()
    .filter((ev) => ev.startDT && ev.endDT)
    .sort((a, b) => a.startDT - b.startDT);
  if (timedEvents.length === 0) return;

  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  const startText = fmt(timedEvents[0].startDT);
  // Lấy theo cột "Ngày" (giờ bắt đầu), không tính phần kéo qua nửa đêm
  const endText = fmt(timedEvents[timedEvents.length - 1].startDT);
  el.textContent = startText === endText ? startText : `${startText} – ${endText}`;
}

/** Cập nhật thẻ trạng thái trực tiếp trên Banner */
function updateLiveStatus() {
  const labelEl = document.getElementById("liveStatusLabel");
  const textEl = document.getElementById("liveStatusText");
  if (!labelEl || !textEl) return;

  const timedEvents = getScheduleEvents()
    .filter((ev) => ev.startDT && ev.endDT)
    .sort((a, b) => a.startDT - b.startDT);

  if (timedEvents.length === 0) {
    labelEl.textContent = "Lịch trình khóa tu";
    textEl.textContent = "";
    textEl.classList.add("hidden");
    return;
  }

  const now = new Date();
  const first = timedEvents[0];
  const last = timedEvents[timedEvents.length - 1];

  if (now < first.startDT) {
    labelEl.textContent = "Sắp diễn ra";
    textEl.textContent = `Hoạt động đầu tiên: ${first.activity} (${first.timeRange})`;
    textEl.classList.remove("hidden");
    return;
  }

  const current = timedEvents.find((ev) => now >= ev.startDT && now < ev.endDT);
  if (current) {
    labelEl.textContent = "Đang diễn ra";
    textEl.textContent = `${current.activity} (${current.timeRange})`;
    textEl.classList.remove("hidden");
    return;
  }

  const next = timedEvents.find((ev) => now < ev.startDT);
  if (next) {
    labelEl.textContent = "Hoạt động tiếp theo";
    textEl.textContent = `${next.activity} (${next.timeRange})`;
    textEl.classList.remove("hidden");
    return;
  }

  if (now >= last.endDT) {
    labelEl.textContent = "Khóa tu đã hoàn mãn";
    textEl.textContent = "Hẹn gặp lại các bạn trong những khóa tu tiếp theo";
    textEl.classList.remove("hidden");
  }
}

/**
- ============================================================================
- PHẦN 7: HIỂN THỊ NỘI DUNG TỪNG TAB (SCHEDULE, RULES, ZALO, MAP, DIRECTIONS)
- ============================================================================
 */
function renderCurrentTab() {
  const container = document.getElementById("sheetContentContainer");
  if (!container) return;

  const sheet = DEFAULT_SHEETS.find((s) => s.id === appState.activeTabId) || DEFAULT_SHEETS[0];

  // Làm mới hiệu ứng chuyển tab nhẹ nhàng
  container.classList.remove("animate-fade-up");
  void container.offsetWidth;
  container.classList.add("animate-fade-up");

  if (sheet.type === "schedule") {
    renderScheduleView(container, sheet);
  } else if (sheet.type === "rules") {
    renderRulesView(container, sheet);
  } else if (sheet.type === "items") {
    renderItemsView(container, sheet);
  } else if (sheet.type === "zalo") {
    renderZaloView(container, sheet);
  } else if (sheet.type === "map") {
    renderMapView(container);
  } else if (sheet.type === "directions") {
    renderDirectionsView(container);
  } else if (sheet.type === "feedback") {
    renderFeedbackView(container);
  } else {
    renderGenericSheetView(container, sheet);
  }

  safeCreateIcons();
}

/* ---------------- TAB 1: KHUNG CHƯƠNG TRÌNH ---------------- */
function setScheduleDayFilter(dayValue) {
  appState.scheduleDayFilter = dayValue;
  renderScheduleView(
    document.getElementById("sheetContentContainer"),
    DEFAULT_SHEETS.find((s) => s.id === "schedule")
  );
  safeCreateIcons();
}

function setScheduleSearch(val) {
  appState.scheduleSearch = val;
  updateScheduleTableOnly();
}

/** Mở popup hiển thị nội dung cần chuẩn bị của hoạt động tương ứng */
function openPreparationModal(eventIdx) {
  const ev = getScheduleEvents().find((item) => item.idx === eventIdx);
  if (!ev || !ev.preparation) return;

  const modal = document.getElementById("preparationModal");
  const metaEl = document.getElementById("preparationModalMeta");
  const activityEl = document.getElementById("preparationModalActivity");
  const contentEl = document.getElementById("preparationModalContent");
  if (!modal || !metaEl || !activityEl || !contentEl) return;

  metaEl.textContent = ev.dateVN ? `${ev.timeRange} • Ngày ${ev.dateVN}` : ev.timeRange;
  activityEl.textContent = ev.activity;

  const lines = ev.preparation
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  contentEl.innerHTML = lines
    .map((line) => `<p class="text-sm sm:text-[15px] text-lotus-900 leading-relaxed">${escapeHtml(line)}</p>`)
    .join("");

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  safeCreateIcons();
}

/** Đóng popup nội dung cần chuẩn bị */
function closePreparationModal() {
  const modal = document.getElementById("preparationModal");
  if (!modal || modal.classList.contains("hidden")) return;
  modal.classList.add("hidden");

  const mapModal = document.getElementById("mapZoomModal");
  if (!mapModal || mapModal.classList.contains("hidden")) {
    document.body.classList.remove("overflow-hidden");
  }
}

/** Lấy danh sách hoạt động đã áp dụng bộ lọc ngày và từ khóa */
function getFilteredScheduleEvents() {
  const allEvents = getScheduleEvents();
  const query = normalizeKey(appState.scheduleSearch);

  return allEvents.filter((ev) => {
    if (appState.scheduleDayFilter !== "ALL" && ev.dateVN !== appState.scheduleDayFilter) {
      return false;
    }
    if (query) {
      const hay = normalizeKey(`${ev.timeRange} ${ev.activity} ${ev.note} ${ev.dateVN} ${ev.preparation}`);
      return hay.includes(query);
    }
    return true;
  });
}

function buildScheduleTableHtml(filteredEvents) {
  const filtered = filteredEvents || getFilteredScheduleEvents();
  const now = new Date();

  if (filtered.length === 0) {
    return `
      <div class="text-center py-10 text-lotus-700 text-sm">
        Không tìm thấy hoạt động phù hợp với từ khóa bạn nhập.
      </div>
    `;
  }

  // Nhóm các hoạt động theo ngày nhưng giữ nguyên thứ tự gốc
  const dayGroups = [];
  filtered.forEach((ev) => {
    const key = ev.dateVN || "LỊCH TRÌNH";
    let group = dayGroups.find((g) => g.dateVN === key);
    if (!group) {
      group = { dateVN: key, items: [] };
      dayGroups.push(group);
    }
    group.items.push(ev);
  });

  const bodyRows = dayGroups.map((group) => {
    const dayHeader = `
      <tr class="bg-lotus-100 text-lotus-900">
        <td colspan="3" class="px-3 sm:px-4 py-2.5 font-bold uppercase tracking-wide text-left sm:pl-[25%]">
          NGÀY ${escapeHtml(group.dateVN)}
        </td>
      </tr>
    `;

    const itemRows = group.items.map((ev, rowIdx) => {
      const isOngoing = ev.startDT && ev.endDT && now >= ev.startDT && now < ev.endDT;
      const rowBg = isOngoing
        ? "bg-sage-50"
        : rowIdx % 2 === 1
          ? "bg-lotus-50/40"
          : "bg-white";
      const activityClass = ev.highlight ? "font-bold text-lotus-900" : "font-normal text-lotus-900";
      const ongoingDot = isOngoing
        ? `<span class="inline-block w-2 h-2 rounded-full bg-sage-600 mr-1.5 align-middle animate-pulse" title="Đang diễn ra"></span>`
        : "";

      // Nút dấu sao nhỏ (dùng SVG inline để luôn hiển thị tức thì cả khi lọc/tìm kiếm)
      const prepStarBtn = ev.preparation
        ? `<button type="button" onclick="openPreparationModal(${ev.idx})"
            title="Xem nội dung cần chuẩn bị"
            aria-label="Xem nội dung cần chuẩn bị cho ${escapeHtml(ev.activity)}"
            class="inline-flex items-center justify-center align-middle ml-1 -my-1 p-1 rounded-full text-amber-500 hover:text-amber-600 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400/50 transition cursor-pointer">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.92 6.26L21.5 9.27l-4.75 4.63 1.12 6.53L12 17.27 6.13 20.43l1.12-6.53L2.5 9.27l6.58-1.01L12 2z" />
            </svg>
          </button>`
        : "";

      return `
        <tr class="${rowBg} transition-colors">
          <td class="px-2.5 sm:px-4 py-2.5 text-center align-middle whitespace-nowrap text-xs sm:text-[15px] text-lotus-900">
            ${escapeHtml(ev.timeRange)}
          </td>
          <td class="px-3 sm:px-4 py-2.5 align-middle text-xs sm:text-[15px] leading-relaxed ${activityClass}">
            ${ongoingDot}<span>${escapeHtml(ev.activity)}</span>${prepStarBtn}
          </td>
          <td class="px-2.5 sm:px-4 py-2.5 align-middle text-xs sm:text-[15px] leading-relaxed text-lotus-800">
            ${escapeHtml(ev.note)}
          </td>
        </tr>
      `;
    }).join("");

    return dayHeader + itemRows;
  }).join("");

  return `
    <table class="formal-schedule-table font-serif text-xs sm:text-[15px]">
      <thead>
        <tr class="bg-sage-100 text-sage-900">
          <th class="px-2 sm:px-4 py-2.5 text-center font-bold w-[29%] sm:w-[24%]">Khung giờ</th>
          <th class="px-3 sm:px-4 py-2.5 text-center font-bold w-[45%] sm:w-[50%]">Tên hoạt động</th>
          <th class="px-2 sm:px-4 py-2.5 text-center font-bold w-[26%] sm:w-[26%]">Ghi chú</th>
        </tr>
      </thead>
      <tbody>
        ${bodyRows}
      </tbody>
    </table>
  `;
}

function updateScheduleTableOnly() {
  const filtered = getFilteredScheduleEvents();
  const wrapper = document.getElementById("scheduleTableWrapper");
  if (wrapper) {
    wrapper.innerHTML = buildScheduleTableHtml(filtered);
  }
  const hintEl = document.getElementById("schedulePrepHint");
  if (hintEl) {
    const hasPrep = filtered.some((ev) => Boolean(ev.preparation));
    hintEl.classList.toggle("hidden", !hasPrep);
  }
}

function renderScheduleView(container, sheet) {
  if (!container) return;
  const allEvents = getScheduleEvents();
  const filteredEvents = getFilteredScheduleEvents();
  const hasPrep = filteredEvents.some((ev) => Boolean(ev.preparation));
  const uniqueDays = [];
  allEvents.forEach((ev) => {
    if (ev.dateVN && !uniqueDays.includes(ev.dateVN)) {
      uniqueDays.push(ev.dateVN);
    }
  });

  const dayButtonsHtml = [
    `<button type="button" onclick="setScheduleDayFilter('ALL')"
      class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${
        appState.scheduleDayFilter === "ALL"
          ? "bg-sage-700 text-white border-sage-700 shadow-sm"
          : "bg-white text-lotus-800 border-lotus-200 hover:bg-lotus-100"
      }">
      Tất cả các ngày
    </button>`,
    ...uniqueDays.map((day) => {
      const isActive = appState.scheduleDayFilter === day;
      const btnStyle = isActive
        ? "bg-sage-700 text-white border-sage-700 shadow-sm"
        : "bg-lotus-100 text-lotus-900 border-lotus-300/80 hover:bg-lotus-200/70";
      return `
        <button type="button" onclick="setScheduleDayFilter('${escapeHtml(day)}')"
          class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition ${btnStyle}">
          Ngày ${escapeHtml(day)}
        </button>
      `;
    })
  ].join("");

  container.innerHTML = `
    <div class="space-y-4 sm:space-y-5">
      <!-- Thanh lọc theo ngày & tìm kiếm -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          ${dayButtonsHtml}
        </div>
        <div class="relative w-full sm:w-72">
          <i data-lucide="search" class="w-4 h-4 text-lotus-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input type="text" value="${escapeHtml(appState.scheduleSearch)}"
            oninput="setScheduleSearch(this.value)"
            placeholder="Tìm hoạt động, khung giờ..."
            class="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-lotus-200 text-xs sm:text-sm text-lotus-900 placeholder:text-lotus-400 focus:outline-none focus:ring-2 focus:ring-sage-500/30 focus:border-sage-500 transition" />
        </div>
      </div>

      <!-- Bảng khung chương trình trang trọng 3 cột -->
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm px-3 py-5 sm:px-7 sm:py-8 md:px-10 md:py-9">
        <div class="text-center mb-5 sm:mb-6">
          <h2 class="font-serif text-lg sm:text-xl md:text-2xl font-bold text-lotus-900 uppercase tracking-wide">
            CHƯƠNG TRÌNH KHÓA TU
          </h2>
          <p class="font-serif text-sm sm:text-lg md:text-xl font-bold text-lotus-800 mt-1">
            “CÙNG CHÁNH TÂM 1 NGÀY 1 ĐÊM AN LẠC”
          </p>
        </div>

        <div id="scheduleTableWrapper" class="w-full overflow-x-auto">
          ${buildScheduleTableHtml(filteredEvents)}
        </div>

        <p id="schedulePrepHint" class="${hasPrep ? "" : "hidden"} mt-3.5 text-center font-sans text-xs sm:text-[13px] text-lotus-700 flex items-center justify-center gap-1.5">
          <svg class="w-3.5 h-3.5 text-amber-500 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.92 6.26L21.5 9.27l-4.75 4.63 1.12 6.53L12 17.27 6.13 20.43l1.12-6.53L2.5 9.27l6.58-1.01L12 2z" />
          </svg>
          <span>Nhấn vào dấu sao bên cạnh hoạt động để xem nội dung cần chuẩn bị</span>
        </p>
      </div>
    </div>
  `;
}

/* ---------------- TAB 2: NỘI QUY KHÓA TU ---------------- */
/** Bật/tắt chế độ chữ lớn giúp khóa sinh đọc dễ hơn trên điện thoại */
function toggleRulesFontSize() {
  appState.rulesLargeText = !appState.rulesLargeText;
  renderRulesView(
    document.getElementById("sheetContentContainer"),
    DEFAULT_SHEETS.find((s) => s.id === "rules")
  );
  safeCreateIcons();
}

/** Nhấn đậm nhẹ các cụm từ khóa quan trọng (sau khi tách & escape an toàn, không làm đổi nội dung gốc) */
function emphasizeRuleText(rawText) {
  const phraseRegex = /(tuyệt đối(?:\s+không(?:\s+được)?)?|không\s+tự\s+ý\s+rời\s+khỏi|không\s+được(?:\s+(?:ra\s+khỏi|rời\s+khỏi|ngồi\s+riêng|qua\s+lại|cười\s+đùa|tự\s+ý))?|không\s+sử\s+dụng|không\s+hút\s+thuốc|không\s+lớn\s+tiếng|không\s+xả\s+rác|không\s+ăn\s+ngủ\s+phi\s+thời|giữ\s+im\s+lặng|nghiêm\s+cấm|đánh\s+nhau|vi\s+phạm\s+nội\s+quy|tham\s+gia\s+đầy\s+đủ(?:\s+và\s+trọn\s+vẹn)?|trang\s+nghiêm)/gi;
  const highlightClass = "font-bold text-amber-900";

  const highlightSegment = (segment) => {
    let html = "";
    let lastIdx = 0;
    let match;
    phraseRegex.lastIndex = 0;
    while ((match = phraseRegex.exec(segment)) !== null) {
      html += escapeHtml(segment.slice(lastIdx, match.index));
      html += `<strong class="${highlightClass}">${escapeHtml(match[0])}</strong>`;
      lastIdx = phraseRegex.lastIndex;
    }
    html += escapeHtml(segment.slice(lastIdx));
    return html;
  };

  return String(rawText || "")
    .split(/\r?\n/)
    .map((line) => {
      const colonMatch = line.match(/^([^:\n]{2,32}):(\s+)(.+)$/);
      if (colonMatch && !/https?$/i.test(colonMatch[1].trim())) {
        return `<strong class="font-bold text-lotus-900">${escapeHtml(colonMatch[1])}:</strong>${escapeHtml(colonMatch[2])}${highlightSegment(colonMatch[3])}`;
      }
      return highlightSegment(line);
    })
    .join("\n");
}

/** Hiển thị toàn bộ các điều nội quy với mức độ nổi bật đồng đều như nhau (không dùng checkbox) */
function renderRulesView(container, sheet) {
  if (!container) return;
  const rows = (sheet && appState.sheetData[sheet.sheetName]) || FALLBACK_DATA.NOI_QUY || [];

  // Chuẩn hóa danh sách điều nội quy từ Google Sheet (hỗ trợ linh hoạt nhiều tên cột)
  const parsedRules = rows.map((row, idx) => {
    const rawStt = getField(row, ["STT", "stt", "Điều", "Dieu", "Số", "So"]) || String(idx + 1);
    const cleanStt = rawStt.replace(/^điều\s*/i, "").replace(/\.$/, "").trim() || String(idx + 1);
    const title = getField(row, ["Tiêu đề", "Tieu de", "Mục", "Muc", "Title"]);
    const category = getField(row, ["Nhóm", "Nhom", "Phân loại", "Phan loai", "Danh mục", "Danh muc"]);
    const content = getField(row, ["Nội dung", "Noi dung", "Quy định", "Quy dinh", "Mô tả", "Mo ta", "Chi tiết", "Chi tiet"]);
    const note = getField(row, ["Ghi chú", "Ghi chu", "Lưu ý", "Note"]);

    const fallbackContent = !content
      ? Object.entries(row)
          .filter(([k, v]) => {
            const norm = normalizeKey(k);
            return String(v || "").trim() !== "" && !["stt", "dieu", "so", "tieude", "muc", "title", "nhom", "phanloai", "danhmuc", "ghichu", "luuy", "note", "quantrong", "noibat", "batbuoc", "important", "highlight"].includes(norm);
          })
          .map(([, v]) => String(v).trim())
          .join(" — ")
      : "";

    const displayContent = content || fallbackContent;
    if (!title && !displayContent) return null;

    return { cleanStt, title, category, displayContent, note };
  }).filter(Boolean);

  const textSizeClass = appState.rulesLargeText
    ? "text-[17px] sm:text-[18px] leading-[1.7]"
    : "text-[15px] sm:text-base leading-[1.65]";

  const rulesHtml = parsedRules.map((rule) => `
    <article class="flex flex-col gap-3 p-4 sm:p-5 rounded-2xl border shadow-sm transition bg-amber-50/55 border-amber-200/90 border-l-[5px] border-l-amber-600 hover:bg-amber-50/90">
      <!-- Dòng đầu thẻ: Nhãn Điều đồng nhất nổi bật cho tất cả các điều -->
      <div class="flex flex-wrap items-center gap-2 min-w-0">
        <span class="inline-flex items-center px-3 py-1 rounded-lg text-xs sm:text-[13px] font-bold tracking-wide uppercase bg-amber-600 text-white shadow-sm">
          Điều ${escapeHtml(rule.cleanStt)}
        </span>
        ${rule.category ? `<span class="text-[11px] sm:text-xs font-medium text-amber-900 bg-amber-100/80 border border-amber-200/80 px-2.5 py-0.5 rounded-lg truncate">${escapeHtml(rule.category)}</span>` : ""}
      </div>

      <!-- Nội dung điều nội quy trải rộng trọn chiều ngang thẻ để dễ đọc trên điện thoại -->
      <div class="space-y-1.5 flex-1">
        ${rule.title ? `<h3 class="font-serif text-base sm:text-lg font-bold text-lotus-900 leading-snug">${escapeHtml(rule.title)}</h3>` : ""}
        ${rule.displayContent ? `<p class="${textSizeClass} text-[#221F1A] font-medium whitespace-pre-line">${emphasizeRuleText(rule.displayContent)}</p>` : ""}
        ${rule.note ? `
          <p class="inline-flex items-start gap-1.5 text-xs sm:text-sm font-medium text-sage-900 bg-white/80 border border-amber-200/80 rounded-xl px-3 py-1.5 mt-1">
            <i data-lucide="info" class="w-4 h-4 text-amber-700 mt-0.5 shrink-0"></i>
            <span>${escapeHtml(rule.note)}</span>
          </p>
        ` : ""}
      </div>
    </article>
  `).join("");

  container.innerHTML = `
    <div class="space-y-4 sm:space-y-5">
      <!-- Tiêu đề tab Nội quy khóa tu nổi bật + nút chỉnh cỡ chữ -->
      <div class="bg-gradient-to-r from-sage-50 via-white to-lotus-50 rounded-2xl border border-sage-200/90 border-t-4 border-t-sage-700 shadow-sm p-5 sm:p-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-3.5">
            <div class="w-12 h-12 rounded-2xl bg-sage-700 text-white shadow-sm flex items-center justify-center shrink-0">
              <i data-lucide="scroll-text" class="w-6 h-6"></i>
            </div>
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <h2 class="font-serif text-xl sm:text-2xl font-bold text-lotus-900 uppercase tracking-wide">Nội Quy Khóa Tu</h2>
                ${parsedRules.length > 0 ? `
                  <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300/80 text-amber-900 text-xs font-bold">
                    <i data-lucide="alert-circle" class="w-3.5 h-3.5 shrink-0"></i>
                    <span>Tất cả ${parsedRules.length} điều đều quan trọng</span>
                  </span>
                ` : ""}
              </div>
              <p class="text-xs sm:text-sm text-lotus-700">Cùng giữ gìn nếp sống chánh niệm, thanh tịnh và hòa ái trong suốt khóa tu</p>
            </div>
          </div>

          <button type="button" onclick="toggleRulesFontSize()"
            aria-pressed="${appState.rulesLargeText ? "true" : "false"}"
            class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border self-start sm:self-center shrink-0 transition ${
              appState.rulesLargeText
                ? "bg-sage-700 text-white border-sage-700 shadow-sm"
                : "bg-white text-lotus-900 border-lotus-200 hover:bg-lotus-100"
            }">
            <i data-lucide="type" class="w-4 h-4"></i>
            <span>${appState.rulesLargeText ? "Chữ vừa" : "Chữ lớn"}</span>
          </button>
        </div>
      </div>

      <!-- Lưới thẻ nội quy (1 cột trên điện thoại, 2 cột trên máy tính cho dễ quét mắt) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-stretch">
        ${rulesHtml || `<div class="md:col-span-2 bg-white rounded-2xl border border-lotus-200 p-8 text-center text-lotus-600 text-sm">Nội quy khóa tu đang được cập nhật.</div>`}
      </div>

      <!-- Lời nhắn gửi khóa sinh nổi bật (không dùng checkbox) -->
      <div class="bg-gradient-to-r from-sage-100/90 via-sage-50 to-lotus-100/80 rounded-2xl border border-sage-300/80 border-l-[5px] border-l-sage-700 p-4 sm:p-5 flex items-start gap-3.5 shadow-sm">
        <div class="w-10 h-10 rounded-xl bg-white border border-sage-200 text-sage-700 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
          <i data-lucide="heart-handshake" class="w-5 h-5"></i>
        </div>
        <p class="font-serif italic font-semibold text-[15px] sm:text-base text-sage-900 leading-relaxed">
          Các bạn mình đọc kỹ và hoan hỷ thực tập theo Nội quy của khóa tu “Cùng Chánh Tâm Một Ngày Một Đêm An Lạc” nhé!
        </p>
      </div>
    </div>
  `;
}

/* ---------------- VẬT DỤNG CẦN THIẾT ---------------- */
function renderItemsView(container, sheet) {
  const rows = appState.sheetData[sheet.sheetName] || FALLBACK_DATA[sheet.sheetName] || [];
  const items = rows.map((row) => ({
    name: getField(row, ["Vật dụng", "Vat dung"]),
    note: getField(row, ["Ghi chú", "Ghi chu"]),
    stt: getField(row, ["STT"])
  })).filter((item) => item.name);

  const itemsHtml = items.map((item, idx) => `
    <li class="flex items-start gap-3 p-4 rounded-2xl bg-white border border-lotus-200/90 shadow-sm">
      <span class="w-8 h-8 rounded-full bg-sage-700 text-white text-sm font-bold flex items-center justify-center shrink-0">${escapeHtml(item.stt || idx + 1)}</span>
      <div class="min-w-0 space-y-1">
        <h3 class="font-serif text-base sm:text-lg font-bold text-lotus-900 leading-snug">${escapeHtml(item.name)}</h3>
        ${item.note ? `<p class="text-sm sm:text-[15px] leading-relaxed text-lotus-800 whitespace-pre-line">${escapeHtml(item.note)}</p>` : ""}
      </div>
    </li>
  `).join("");

  container.innerHTML = `
    <div class="space-y-4 sm:space-y-5">
      <div class="bg-gradient-to-r from-sage-50 via-white to-lotus-50 rounded-2xl border border-sage-200/90 border-t-4 border-t-sage-700 shadow-sm p-5 sm:p-6 flex items-center gap-3.5">
        <div class="w-12 h-12 rounded-2xl bg-sage-700 text-white shadow-sm flex items-center justify-center shrink-0">
          <i data-lucide="backpack" class="w-6 h-6"></i>
        </div>
        <h2 class="font-serif text-xl sm:text-2xl font-bold text-lotus-900 uppercase tracking-wide">Vật Dụng Cần Thiết</h2>
      </div>
      ${items.length
        ? `<ul class="grid gap-3 md:grid-cols-2">${itemsHtml}</ul>`
        : `<p class="text-center text-sm text-lotus-700 py-8">Danh sách vật dụng đang được cập nhật.</p>`}
    </div>
  `;
}

/* ---------------- TAB 3: NHÓM ZALO ---------------- */
function copyZaloLinkByIndex(idx) {
  const sheet = DEFAULT_SHEETS.find((s) => s.id === "zalo");
  const rows = (sheet && appState.sheetData[sheet.sheetName]) || FALLBACK_DATA.ZALO_GROUP || [];
  const row = rows[idx];
  if (!row) return;
  const link = getField(row, ["Link", "Đường dẫn", "Duong dan", "URL", "Zalo Link", "Link Zalo"]);
  if (link) {
    copyText(link, "Đã sao chép đường dẫn nhóm Zalo!");
  }
}

/** Mỗi nhóm Zalo một màu. Class phải ghi đầy đủ để Tailwind nhận ra khi chạy: npm run build */
const ZALO_COLORS = {
  blue: { card: "bg-blue-50 border-blue-200 border-l-blue-600", icon: "bg-blue-600 text-white", name: "text-blue-900", button: "bg-blue-600 text-white hover:bg-blue-700" },
  green: { card: "bg-green-50 border-green-200 border-l-green-700", icon: "bg-green-700 text-white", name: "text-green-900", button: "bg-green-700 text-white hover:bg-green-800" },
  yellow: { card: "bg-yellow-50 border-yellow-200 border-l-yellow-400", icon: "bg-yellow-400 text-yellow-950", name: "text-yellow-900", button: "bg-yellow-400 text-yellow-950 hover:bg-yellow-500" },
  violet: { card: "bg-violet-50 border-violet-200 border-l-violet-600", icon: "bg-violet-600 text-white", name: "text-violet-900", button: "bg-violet-600 text-white hover:bg-violet-700" },
  pink: { card: "bg-pink-50 border-pink-200 border-l-pink-600", icon: "bg-pink-600 text-white", name: "text-pink-900", button: "bg-pink-600 text-white hover:bg-pink-700" },
  brown: { card: "bg-orange-50 border-orange-200 border-l-orange-800", icon: "bg-orange-800 text-white", name: "text-orange-900", button: "bg-orange-800 text-white hover:bg-orange-900" },
  slate: { card: "bg-slate-50 border-slate-200 border-l-slate-600", icon: "bg-slate-600 text-white", name: "text-slate-900", button: "bg-slate-600 text-white hover:bg-slate-700" },
  cyan: { card: "bg-cyan-50 border-cyan-200 border-l-cyan-700", icon: "bg-cyan-700 text-white", name: "text-cyan-900", button: "bg-cyan-700 text-white hover:bg-cyan-800" },
  red: { card: "bg-red-50 border-red-200 border-l-red-700", icon: "bg-red-700 text-white", name: "text-red-900", button: "bg-red-700 text-white hover:bg-red-800" }
};

/** Màu gán theo tên nhóm (viết liền không dấu, bỏ chữ "Nhóm") để không đổi khi sắp xếp lại sheet */
const ZALO_COLOR_BY_NAME = {
  chanhtamnho: "blue",
  hitthomimcuoi: "green",
  nangyeuthuong: "yellow",
  taman: "violet",
  thichyeuthuong: "pink",
  tuongsinh: "brown",
  chungkhoatu: "slate"
};

/** Chọn màu cho từng nhóm; nhóm mới chưa khai báo tên sẽ lấy màu còn trống */
function assignZaloColors(names) {
  const picked = names.map((n) => ZALO_COLOR_BY_NAME[normalizeKey(n).replace(/^nhom/, "")]);
  const all = Object.keys(ZALO_COLORS);
  const free = all.filter((c) => !picked.includes(c));
  return picked.map((c, i) => ZALO_COLORS[c || free.shift() || all[i % all.length]]);
}

function getZaloGroupName(row, idx) {
  return getField(row, ["Tên nhóm", "Ten nhom", "Nhóm", "Nhom", "Group", "Tiêu đề"]) || `Nhóm Zalo ${idx + 1}`;
}

function renderZaloView(container, sheet) {
  if (!container) return;
  const rows = appState.sheetData[sheet.sheetName] || FALLBACK_DATA.ZALO_GROUP || [];
  const names = rows.map(getZaloGroupName);
  const colors = assignZaloColors(names);

  const cardsHtml = rows.map((row, idx) => {
    const name = names[idx];
    const color = colors[idx];
    const desc = getField(row, ["Mô tả", "Mo ta", "Nội dung", "Noi dung", "Hướng dẫn"]);
    const note = getField(row, ["Ghi chú", "Ghi chu", "Lưu ý", "Note"]);
    const leader = getField(row, ["Trưởng nhóm", "Truong nhom", "Người dẫn chính", "Nguoi dan chinh", "Người hướng dẫn", "Nguoi huong dan", "Leader"]);
    const rawLink = getField(row, ["Link", "Đường dẫn", "Duong dan", "URL", "Zalo Link", "Link Zalo"]);
    const hasValidLink = /^https?:\/\//i.test(rawLink);

    return `
      <div class="rounded-2xl border border-l-[6px] shadow-sm p-5 flex flex-col justify-between gap-4 transition ${color.card}">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color.icon}">
                <i data-lucide="message-circle" class="w-5 h-5"></i>
              </div>
              <h3 class="font-semibold text-base leading-snug ${color.name}">${escapeHtml(name)}</h3>
            </div>
          </div>
          ${leader ? `<p class="text-xs sm:text-sm text-lotus-600 flex items-center gap-1.5"><i data-lucide="user" class="w-3.5 h-3.5 shrink-0"></i><span>Trưởng nhóm: <span class="font-medium text-lotus-800">${escapeHtml(leader)}</span></span></p>` : ""}
          ${desc ? `<p class="text-xs sm:text-sm text-lotus-700 leading-relaxed">${escapeHtml(desc)}</p>` : ""}
          ${note ? `<p class="inline-flex items-center gap-1 text-xs font-medium text-sage-800 bg-sage-50 border border-sage-200 px-2.5 py-1 rounded-lg">${escapeHtml(note)}</p>` : ""}
        </div>

        ${hasValidLink ? `
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <a href="${escapeHtml(rawLink)}" target="_blank" rel="noopener noreferrer"
              class="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${color.button}">
              <i data-lucide="external-link" class="w-4 h-4"></i>
              <span>Tham gia nhóm</span>
            </a>
            <button type="button" onclick="copyZaloLinkByIndex(${idx})"
              class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-lotus-100 border border-lotus-200 text-lotus-900 text-xs sm:text-sm font-semibold transition"
              title="Sao chép link nhóm">
              <i data-lucide="copy" class="w-4 h-4"></i>
              <span>Copy</span>
            </button>
          </div>
        ` : `
          <div class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/80 border border-lotus-200 text-lotus-600 text-xs font-medium">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i>
            <span>BTC đang cập nhật đường dẫn</span>
          </div>
        `}
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="space-y-4 sm:space-y-5">
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm p-5 sm:p-6">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
            <i data-lucide="users" class="w-5 h-5"></i>
          </div>
          <div>
            <h2 class="font-serif text-xl sm:text-2xl font-bold text-lotus-900">Các Nhóm Zalo Khóa Tu</h2>
            <p class="text-xs sm:text-sm text-lotus-600">Tham gia nhóm chung và nhóm sinh hoạt để nhận thông báo mới nhất từ BTC</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${cardsHtml || `<div class="sm:col-span-2 bg-white rounded-2xl border border-lotus-200 p-8 text-center text-lotus-600 text-sm">Danh sách nhóm Zalo đang được cập nhật.</div>`}
      </div>
    </div>
  `;
}

/* ---------------- TAB 4: SƠ ĐỒ CHÙA ---------------- */
let activeZoomBlobUrl = null;

function handleMapImageError() {
  appState.mapImageFailed = true;
  if (appState.activeTabId === "map") {
    renderMapView(document.getElementById("sheetContentContainer"));
    safeCreateIcons();
  }
}

function openMapZoomModal() {
  const modal = document.getElementById("mapZoomModal");
  const img = document.getElementById("mapZoomImg");
  if (!modal || !img) return;

  if (activeZoomBlobUrl) {
    URL.revokeObjectURL(activeZoomBlobUrl);
    activeZoomBlobUrl = null;
  }

  if (!appState.mapImageFailed) {
    img.src = TEMPLE_MAP_IMAGE_URL;
  } else {
    const svgStr = buildRealisticTempleSvg();
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    activeZoomBlobUrl = URL.createObjectURL(blob);
    img.src = activeZoomBlobUrl;
  }

  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  safeCreateIcons();
}

function closeMapZoomModal() {
  const modal = document.getElementById("mapZoomModal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
  if (activeZoomBlobUrl) {
    URL.revokeObjectURL(activeZoomBlobUrl);
    activeZoomBlobUrl = null;
  }
}

function setMapSearch(val) {
  appState.mapSearch = val;
  const grid = document.getElementById("mapLocationsGrid");
  if (grid) {
    grid.innerHTML = buildMapLocationsGridHtml();
  }
}

/** Tạo sơ đồ SVG góc nhìn trên cao giống ảnh gốc (dự phòng khi chưa có file ảnh Flycam) */
function buildRealisticTempleSvg() {
  const pinColors = {
    blue: "#1A82C4",
    amber: "#E39B38",
    green: "#176335"
  };

  const pinsMarkup = TEMPLE_LOCATIONS.map((loc) => {
    const fill = pinColors[loc.group] || "#1A82C4";
    const fontSize = loc.code.length > 2 ? 15 : 21;
    return `
      <g transform="translate(${loc.x}, ${loc.y})">
        <circle r="24" fill="${fill}" stroke="#FFFFFF" stroke-width="3" filter="url(#pinShadow)" />
        <text y="${fontSize * 0.36}" text-anchor="middle" fill="#FFFFFF" font-family="Be Vietnam Pro, Arial, sans-serif" font-size="${fontSize}" font-weight="700">${escapeHtml(loc.code)}</text>
      </g>
    `;
  }).join("");

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" width="1200" height="720" class="w-full h-auto block select-none">
      <defs>
        <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#1E312B" />
          <stop offset="55%" stop-color="#3C5440" />
          <stop offset="100%" stop-color="#5B704C" />
        </linearGradient>
        <linearGradient id="roofWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F29E79" />
          <stop offset="55%" stop-color="#DD7A52" />
          <stop offset="100%" stop-color="#B95838" />
        </linearGradient>
        <linearGradient id="roofDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#9A5342" />
          <stop offset="100%" stop-color="#6D342B" />
        </linearGradient>
        <linearGradient id="roofRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CC5548" />
          <stop offset="100%" stop-color="#8F342F" />
        </linearGradient>
        <linearGradient id="courtyardSun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E7CFC8" />
          <stop offset="60%" stop-color="#EDD4CD" />
          <stop offset="100%" stop-color="#D4BEB8" />
        </linearGradient>
        <linearGradient id="riceGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7BB534" />
          <stop offset="100%" stop-color="#4F8A24" />
        </linearGradient>
        <pattern id="gridTiles" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#46534C" />
          <rect x="1" y="1" width="14" height="14" fill="#7D8882" opacity="0.55" />
        </pattern>
        <pattern id="tileLines" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-5)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#7A2D1E" stroke-width="0.9" opacity="0.22" />
        </pattern>
        <pattern id="riceRows" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
          <line x1="0" y1="0" x2="10" y2="0" stroke="#9DD156" stroke-width="2" opacity="0.45" />
        </pattern>
        <filter id="bldgShadow" x="-15%" y="-15%" width="140%" height="140%">
          <feDropShadow dx="7" dy="10" stdDeviation="6" flood-color="#1E251F" flood-opacity="0.42" />
        </filter>
        <filter id="treeShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="6" dy="8" stdDeviation="5" flood-color="#132110" flood-opacity="0.45" />
        </filter>
        <filter id="pinShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.4" />
        </filter>
        <clipPath id="mapClip">
          <rect x="0" y="0" width="985" height="720" />
        </clipPath>
      </defs>

      <!-- Nền trắng tổng thể -->
      <rect width="1200" height="720" fill="#FFFFFF" />

      <!-- Vùng bản đồ chụp từ trên cao -->
      <g clip-path="url(#mapClip)">
        <!-- Nền cây cỏ xanh tổng thể -->
        <rect width="985" height="720" fill="#2E4D22" />

        <!-- Dòng sông phía trên -->
        <polygon points="330,0 790,0 740,86 385,78" fill="url(#riverGrad)" />
        <path d="M370,12 Q520,28 690,8" stroke="#859668" stroke-width="2" fill="none" opacity="0.35" />

        <!-- Ruộng lúa góc dưới bên phải -->
        <polygon points="880,720 985,490 985,720" fill="url(#riceGrad)" />
        <polygon points="880,720 985,490 985,720" fill="url(#riceRows)" />

        <!-- Đất sân chính và lối vào -->
        <path d="M210,200 L440,190 L800,120 L890,460 L790,720 L480,720 L210,590 Z" fill="#6E786E" />
        <polygon points="410,490 660,360 830,520 790,720 490,720 380,610" fill="url(#courtyardSun)" />
        <polygon points="180,295 430,290 420,590 190,590" fill="url(#gridTiles)" />

        <!-- Sân cầu lông cạnh Chánh Điện -->
        <g transform="translate(650,355) rotate(-22)">
          <rect x="0" y="0" width="155" height="92" fill="#7D626E" stroke="#CBB7BE" stroke-width="1.5" opacity="0.88" />
          <line x1="77.5" y1="0" x2="77.5" y2="92" stroke="#EDE0E4" stroke-width="1.4" opacity="0.7" />
          <rect x="10" y="10" width="135" height="72" fill="none" stroke="#EDE0E4" stroke-width="1.2" opacity="0.6" />
        </g>

        <!-- Sân cầu lông phía dưới cổng -->
        <g transform="translate(680,550) rotate(-18)">
          <rect x="0" y="0" width="115" height="76" fill="#E3D4D8" stroke="#FFFFFF" stroke-width="1.2" opacity="0.7" />
          <line x1="57.5" y1="0" x2="57.5" y2="76" stroke="#FFFFFF" stroke-width="1.2" opacity="0.8" />
        </g>

        <!-- Tiểu cảnh Hồ Tâm (7) -->
        <g transform="translate(262,388)">
          <rect x="0" y="0" width="96" height="162" rx="14" fill="#30482A" stroke="#C9CEBF" stroke-width="3" />
          <path d="M18,24 C45,10 80,20 76,55 C72,82 40,78 24,102 C12,120 26,148 56,146 C82,144 86,110 74,90 C60,68 82,42 78,24" fill="#203125" stroke="#B6BFA9" stroke-width="2" />
          <ellipse cx="48" cy="52" rx="15" ry="12" fill="#46722E" />
          <ellipse cx="52" cy="116" rx="18" ry="14" fill="#355C26" />
          <circle cx="38" cy="50" r="6" fill="#89B846" />
          <circle cx="62" cy="112" r="5" fill="#77A33A" />
        </g>

        <!-- Các dãy mái ngói kiến trúc (đổ bóng) -->
        <!-- Dãy nhà 8 lớn phía Tây -->
        <g filter="url(#bldgShadow)">
          <!-- Cánh trên nhà 8 -->
          <polygon points="15,248 265,244 268,308 18,312" fill="url(#roofWarm)" stroke="#F5EFE6" stroke-width="2" />
          <polygon points="15,248 265,244 268,308 18,312" fill="url(#tileLines)" />
          <line x1="15" y1="278" x2="266" y2="275" stroke="#F8F1E7" stroke-width="4" />
          <line x1="115" y1="246" x2="118" y2="310" stroke="#F8F1E7" stroke-width="3.5" />
          <line x1="210" y1="245" x2="213" y2="309" stroke="#F8F1E7" stroke-width="3.5" />
          <!-- Thân dọc nhà 8 -->
          <polygon points="28,312 192,310 218,592 64,606" fill="url(#roofWarm)" stroke="#F5EFE6" stroke-width="2" />
          <polygon points="28,312 192,310 218,592 64,606" fill="url(#tileLines)" />
          <polygon points="28,312 110,311 132,598 64,606" fill="#804032" opacity="0.24" />
          <line x1="110" y1="311" x2="140" y2="599" stroke="#F8F1E7" stroke-width="4.5" />
          <!-- Đầu mái nam nhà 8 -->
          <polygon points="58,566 196,554 202,608 66,620" fill="url(#roofWarm)" stroke="#F5EFE6" stroke-width="2" />
          <line x1="62" y1="590" x2="198" y2="578" stroke="#F8F1E7" stroke-width="3.5" />
        </g>

        <!-- Cầu bưởi (9) -->
        <g filter="url(#bldgShadow)">
          <polygon points="274,250 388,248 395,298 280,300" fill="url(#roofWarm)" stroke="#F5EFE6" stroke-width="2" />
          <line x1="276" y1="274" x2="392" y2="273" stroke="#F8F1E7" stroke-width="3.5" />
        </g>

        <!-- Dãy nhà 6 (Văn Phòng & Tịnh Quang) -->
        <g filter="url(#bldgShadow)">
          <polygon points="392,235 458,200 572,402 488,452" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="2" />
          <polygon points="392,235 458,200 572,402 488,452" fill="url(#tileLines)" />
          <polygon points="424,218 458,200 572,402 530,427" fill="#C47456" opacity="0.55" />
          <line x1="425" y1="217" x2="531" y2="426" stroke="#F8F1E7" stroke-width="4" />
        </g>

        <!-- Nhà phụ nhỏ cạnh sân -->
        <g filter="url(#bldgShadow)">
          <polygon points="370,446 438,408 482,482 412,522" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="1.5" />
          <line x1="404" y1="427" x2="447" y2="502" stroke="#F8F1E7" stroke-width="2.5" />
        </g>

        <!-- Khu 4 (Điện thánh) -->
        <g filter="url(#bldgShadow)">
          <polygon points="480,238 602,184 662,286 534,344" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="2" />
          <line x1="540" y1="211" x2="598" y2="315" stroke="#F8F1E7" stroke-width="3.5" />
        </g>

        <!-- Khu mái tôn phụ & hành lang nối -->
        <polygon points="620,178 756,144 776,222 642,256" fill="#7D8D8B" opacity="0.88" stroke="#DCE2DF" stroke-width="1.5" />

        <!-- Khu 11 & 12 (Bếp, Đoàn quán, Lớp học Anh văn) -->
        <g filter="url(#bldgShadow)">
          <!-- Nhà ngang nối -->
          <polygon points="648,258 758,212 798,308 690,356" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="1.8" />
          <line x1="704" y1="235" x2="744" y2="332" stroke="#F5EFE6" stroke-width="3" />
          <!-- Khu 11 -->
          <polygon points="754,200 882,158 920,256 792,298" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="2" />
          <line x1="772" y1="250" x2="900" y2="206" stroke="#F5EFE6" stroke-width="3.5" />
          <!-- Khu 12 -->
          <polygon points="846,308 938,278 966,368 876,404" fill="url(#roofDark)" stroke="#F5EFE6" stroke-width="2" />
          <line x1="892" y1="292" x2="921" y2="386" stroke="#F5EFE6" stroke-width="3" />
        </g>

        <!-- Chánh Điện & Hậu tổ (2 - 3) + Bậc thềm bán nguyệt -->
        <g filter="url(#bldgShadow)">
          <!-- Bậc thềm bán nguyệt phía trước Chánh Điện -->
          <path d="M636,522 A58,42 0 0,1 748,478" fill="none" stroke="#B66B4F" stroke-width="10" />
          <path d="M645,532 A66,46 0 0,1 756,486" fill="none" stroke="#E8CFC4" stroke-width="5" />
          <!-- Tầng mái lớn Chánh Điện -->
          <polygon points="556,422 698,354 770,478 628,546" fill="url(#roofRed)" stroke="#F8EFE6" stroke-width="2.5" />
          <polygon points="556,422 698,354 770,478 628,546" fill="url(#tileLines)" />
          <!-- Tầng mái trên Hậu tổ -->
          <polygon points="590,418 686,374 726,442 630,486" fill="#B8493D" stroke="#F8EFE6" stroke-width="2.2" />
          <line x1="590" y1="418" x2="686" y2="374" stroke="#F8EFE6" stroke-width="3" />
          <line x1="638" y1="396" x2="678" y2="464" stroke="#F8EFE6" stroke-width="3.2" />
          <line x1="628" y1="546" x2="770" y2="478" stroke="#F8EFE6" stroke-width="2.5" />
        </g>

        <!-- Lầu nhỏ gần Rạp Văn Phòng (5) -->
        <g filter="url(#bldgShadow)">
          <polygon points="578,518 624,504 638,554 592,568" fill="url(#roofDark)" stroke="#F0E3D7" stroke-width="1.5" />
        </g>

        <!-- Cổng chùa Tam Quan (1) -->
        <g filter="url(#bldgShadow)">
          <polygon points="732,646 842,598 854,626 744,676" fill="#B45746" stroke="#F8EFE6" stroke-width="1.8" />
          <line x1="738" y1="660" x2="848" y2="612" stroke="#F8EFE6" stroke-width="2.5" />
        </g>

        <!-- Tán cây xanh đa tầng rải khắp khuôn viên -->
        <g filter="url(#treeShadow)">
          <!-- Hàng cây phía Bắc & Bến tre (10) -->
          <circle cx="85" cy="145" r="78" fill="#467A28" />
          <circle cx="170" cy="128" r="66" fill="#639A30" />
          <circle cx="255" cy="140" r="68" fill="#7FB53B" />
          <circle cx="340" cy="130" r="56" fill="#50862B" />
          <circle cx="135" cy="175" r="52" fill="#8CC244" />
          <circle cx="220" cy="195" r="46" fill="#609631" />
          <circle cx="310" cy="186" r="42" fill="#90C647" />
          <!-- Cây giữa sân nội viện -->
          <circle cx="645" cy="306" r="54" fill="#3D7223" />
          <circle cx="655" cy="296" r="38" fill="#66A332" />
          <circle cx="635" cy="290" r="26" fill="#86C042" />
          <!-- Cây phía Đông -->
          <circle cx="942" cy="130" r="54" fill="#356620" />
          <circle cx="965" cy="220" r="52" fill="#4F8429" />
          <circle cx="950" cy="435" r="58" fill="#609832" />
          <circle cx="890" cy="495" r="62" fill="#467B27" />
          <circle cx="850" cy="560" r="44" fill="#75AD37" />
          <!-- Cây phía Nam & quanh Hồ Tâm -->
          <circle cx="465" cy="555" r="42" fill="#4E832A" />
          <circle cx="525" cy="575" r="38" fill="#71A837" />
          <circle cx="390" cy="640" r="52" fill="#3F7023" />
          <circle cx="240" cy="655" r="62" fill="#548B2D" />
          <circle cx="110" cy="665" r="58" fill="#3C6B20" />
          <circle cx="48" cy="560" r="40" fill="#649D32" />
          <circle cx="235" cy="378" r="22" fill="#77B13A" />
          <circle cx="362" cy="470" r="20" fill="#68A333" />
          <circle cx="695" cy="530" r="22" fill="#82BC40" />
          <circle cx="535" cy="660" r="48" fill="#4D822A" />
        </g>

        <!-- Ruy-băng tiêu đề màu xanh lá góc trên trái giống ảnh gốc -->
        <polygon points="0,0 355,0 412,62 355,124 0,124" fill="#0A5C24" opacity="0.92" />
        <polygon points="0,0 322,0 378,62 322,124 0,124" fill="#048C33" />
        <text x="26" y="75" fill="#FFFFFF" font-family="Be Vietnam Pro, Arial, sans-serif" font-size="33" font-weight="700" letter-spacing="0.5">
          CÁC ĐỊA ĐIỂM Ở CHÙA
        </text>

        <!-- Các ghim số 1 -> 12 -->
        ${pinsMarkup}
      </g>

      <!-- Cột chú giải màu bên phải giống ảnh gốc -->
      <rect x="985" y="0" width="215" height="720" fill="#FFFFFF" />
      <g font-family="Be Vietnam Pro, Arial, sans-serif" font-size="14.5" font-weight="700">
        <!-- Nhóm Xanh Dương (1 - 5) -->
        <g fill="#1A82C4">
          <text x="1002" y="34">1 - Cổng chùa</text>
          <text x="1002" y="60">2 - Tầng 1: Như Lai Thiền</text>
          <text x="1002" y="79">Đường (Lớp học)</text>
          <text x="1002" y="105">2 - Tầng 2: Chánh Điện</text>
          <text x="1002" y="131">3 - Tầng 2: Hậu tổ</text>
          <text x="1002" y="157">4 - Tầng 2: Điện thánh</text>
          <text x="1002" y="183">5 - Rạp Văn Phòng</text>
        </g>

        <!-- Nhóm Vàng Cam (6 - 10) -->
        <g fill="#E39B38">
          <text x="1002" y="232">6 - Tầng 1: Văn Phòng</text>
          <text x="1002" y="258">6 - Tầng 2: Tịnh Quang</text>
          <text x="1002" y="284">7 - Hồ Tâm</text>
          <text x="1002" y="310">8 - Hầm: Tầng hầm</text>
          <text x="1002" y="336">8-1 - Tầng 1: Phòng lớn</text>
          <text x="1002" y="362">8-2 - Tầng 1: Phòng nhỏ 1</text>
          <text x="1002" y="388">8-3 - Tầng 1: Phòng nhỏ 2</text>
          <text x="1002" y="414">8 - Tầng 2: Tịnh Nhân</text>
          <text x="1002" y="440">8 - Tầng 3: Thư viện</text>
          <text x="1002" y="466">9 - Cầu bưởi</text>
          <text x="1002" y="492">10 - Bến tre</text>
        </g>

        <!-- Nhóm Xanh Lá (11 - 12) -->
        <g fill="#176335">
          <text x="1002" y="544">11 - Tầng 1: Bếp</text>
          <text x="1002" y="570">11 - Tầng 2: Đoàn quán</text>
          <text x="1002" y="596">12 - Tầng 1: Bếp</text>
          <text x="1002" y="622">12 - Tầng 2: Lớp học Anh</text>
          <text x="1002" y="641">văn</text>
        </g>
      </g>
    </svg>
  `;
}

function buildMapLocationsGridHtml() {
  const q = normalizeKey(appState.mapSearch);
  const badgeStyles = {
    blue: "bg-sky-600 text-white",
    amber: "bg-amber-500 text-white",
    green: "bg-emerald-700 text-white"
  };

  const filtered = TEMPLE_LOCATIONS.filter((loc) => {
    if (!q) return true;
    return normalizeKey(`${loc.code} ${loc.title} ${loc.detail}`).includes(q);
  });

  if (filtered.length === 0) {
    return `<div class="sm:col-span-2 lg:col-span-3 text-center py-6 text-sm text-lotus-600">Không tìm thấy địa điểm phù hợp.</div>`;
  }

  return filtered.map((loc) => `
    <div class="flex items-start gap-3 p-3.5 bg-white rounded-xl border border-lotus-200/80 shadow-sm">
      <span class="shrink-0 w-9 h-9 rounded-full ${badgeStyles[loc.group] || badgeStyles.blue} text-xs font-bold flex items-center justify-center">
        ${escapeHtml(loc.code)}
      </span>
      <div class="min-w-0">
        <p class="text-sm font-semibold text-lotus-900 leading-snug">${escapeHtml(loc.title)}</p>
        <p class="text-xs text-lotus-600 mt-0.5 leading-relaxed">${escapeHtml(loc.detail)}</p>
      </div>
    </div>
  `).join("");
}

function renderMapView(container) {
  if (!container) return;

  const mapMediaHtml = !appState.mapImageFailed
    ? `<img src="${escapeHtml(TEMPLE_MAP_IMAGE_URL)}" width="1803" height="1012" decoding="async"
        alt="Sơ đồ các địa điểm tại Tự Viện Phước Duyên"
        width="1803" height="1012"
        onerror="handleMapImageError()"
        onclick="openMapZoomModal()"
        class="w-full h-auto block cursor-zoom-in" />`
    : `<div onclick="openMapZoomModal()" class="w-full cursor-zoom-in">${buildRealisticTempleSvg()}</div>`;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
            <i data-lucide="map" class="w-5 h-5"></i>
          </div>
          <div>
            <h2 class="font-serif text-xl sm:text-2xl font-bold text-lotus-900">Sơ Đồ Tự Viện Phước Duyên</h2>
            <a href="${escapeHtml(DIRECTIONS_CONFIG.mapsUrl)}" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs sm:text-sm text-sage-700 hover:text-sage-900 underline decoration-sage-300 underline-offset-2 transition">
              <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
              <span>${escapeHtml(DIRECTIONS_CONFIG.address)}</span>
            </a>
          </div>
        </div>
        <button type="button" onclick="openMapZoomModal()"
          class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-xs sm:text-sm font-semibold self-start sm:self-center transition">
          <i data-lucide="zoom-in" class="w-4 h-4"></i>
          <span>Phóng to</span>
        </button>
      </div>

      <!-- Khung hiển thị sơ đồ chùa sạch đẹp như Canva -->
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm overflow-hidden">
        ${mapMediaHtml}
      </div>

      <!-- Bảng tra cứu nhanh 12 khu vực -->
      <div class="space-y-3">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <h3 class="font-serif text-lg font-bold text-lotus-900">Tra cứu nhanh địa điểm</h3>
          <div class="relative w-full sm:w-72">
            <i data-lucide="search" class="w-4 h-4 text-lotus-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input type="text" value="${escapeHtml(appState.mapSearch)}"
              oninput="setMapSearch(this.value)"
              placeholder="Tìm Chánh Điện, Hồ Tâm, Bếp..."
              class="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-lotus-200 text-xs sm:text-sm text-lotus-900 placeholder:text-lotus-400 focus:outline-none focus:ring-2 focus:ring-sage-500/30 focus:border-sage-500 transition" />
          </div>
        </div>
        <div id="mapLocationsGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${buildMapLocationsGridHtml()}
        </div>
      </div>
    </div>
  `;
}

/* ---------------- TAB 5: ĐƯỜNG ĐẾN CHÙA (VIDEO GOOGLE DRIVE) ---------------- */
function extractGoogleDriveEmbedUrl(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  const fileMatch = s.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
  const openMatch = s.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (openMatch && /drive\.google\.com/i.test(s)) {
    return `https://drive.google.com/file/d/${openMatch[1]}/preview`;
  }
  if (/drive\.google\.com\/.*\/preview/i.test(s)) return s;
  return "";
}

/**
- Trình phát Google Drive bị cắt hình khi khung hẹp (điện thoại):
- dựng iframe ở bề rộng lớn rồi thu nhỏ cho vừa khung.
 */
let driveFrameObserver = null;
function fitDriveFrame(container) {
  if (driveFrameObserver) driveFrameObserver.disconnect();
  const box = container.querySelector("[data-drive-frame]");
  if (!box) return;
  const frame = box.querySelector("iframe");
  const fit = () => {
    const w = box.clientWidth;
    const h = box.clientHeight;
    if (!w || !h) return;
    const baseWidth = h > w ? 540 : 960;
    const scale = Math.min(1, w / baseWidth);
    frame.style.width = `${w / scale}px`;
    frame.style.height = `${h / scale}px`;
    frame.style.transformOrigin = "0 0";
    frame.style.transform = `scale(${scale})`;
  };
  fit();
  if (window.ResizeObserver) {
    driveFrameObserver = new ResizeObserver(fit);
    driveFrameObserver.observe(box);
  }
}

function setDirectionsAspect(ratio) {
  appState.directionsAspect = ratio;
  renderDirectionsView(document.getElementById("sheetContentContainer"));
  safeCreateIcons();
}

function selectDirectionsVideo(videoId) {
  appState.activeVideoId = videoId;
  renderDirectionsView(document.getElementById("sheetContentContainer"));
  safeCreateIcons();
}

function renderDirectionsView(container) {
  if (!container) return;
  const videos = DIRECTIONS_CONFIG.videos || [];
  const activeVideo = videos.find((v) => v.id === appState.activeVideoId) || videos[0] || {
    title: "Video hướng dẫn đường đến chùa",
    subtitle: "",
    driveUrl: ""
  };
  const embedUrl = extractGoogleDriveEmbedUrl(activeVideo.driveUrl);
  const isVertical = appState.directionsAspect === "9:16";

  const videoSwitcherHtml = videos.length > 1
    ? `<div class="flex flex-wrap gap-2 mb-3">
        ${videos.map((v) => {
          const active = v.id === activeVideo.id;
          return `<button type="button" onclick="selectDirectionsVideo('${escapeHtml(v.id)}')"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              active ? "bg-sage-700 text-white border-sage-700" : "bg-white text-lotus-800 border-lotus-200 hover:bg-lotus-100"
            }">${escapeHtml(v.title)}</button>`;
        }).join("")}
      </div>`
    : "";

  const playerFrameClass = isVertical
    ? "w-full max-w-[300px] sm:max-w-[340px] mx-auto aspect-[9/16]"
    : "w-full aspect-video";

  const videoUrl = String(activeVideo.videoUrl || "").trim();

  // Trình phát gốc của điện thoại: tự giữ đúng tỉ lệ, không cắt hình
  const nativeHtml = `
      <video src="${escapeHtml(videoUrl)}" controls playsinline preload="metadata"
        class="block w-full h-auto max-h-[75vh] object-contain rounded-2xl bg-black"></video>
      <p class="mt-3 text-xs text-lotus-600">Nhấn nút phát để xem. Nếu không nghe tiếng, hãy tăng âm lượng và tắt chế độ im lặng.</p>
    `;

  const playerHtml = videoUrl ? nativeHtml : embedUrl
    ? `
      <div data-drive-frame class="${playerFrameClass} relative rounded-2xl overflow-hidden bg-black border border-lotus-200 shadow-inner">
        <iframe src="${escapeHtml(embedUrl)}"
          title="${escapeHtml(activeVideo.title)}"
          class="absolute top-0 left-0 w-full h-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowfullscreen
          loading="lazy"></iframe>
      </div>
      <div class="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p class="text-[11px] sm:text-xs text-lotus-600">
          Nhấn nút phát để xem. Nếu hình hoặc tiếng không hiển thị đúng, hãy mở video trên Google Drive.
        </p>
        <a href="${escapeHtml(activeVideo.driveUrl)}" target="_blank" rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-lotus-100 hover:bg-lotus-200 text-xs sm:text-sm font-semibold text-sage-800 whitespace-nowrap shrink-0 self-start sm:self-center transition">
          <i data-lucide="external-link" class="w-4 h-4"></i>
          <span>Mở video trên Google Drive</span>
        </a>
      </div>
    `
    : `
      <div class="${playerFrameClass} rounded-2xl bg-gradient-to-br from-sage-50 via-lotus-50 to-lotus-100 border-2 border-dashed border-lotus-300 flex flex-col items-center justify-center text-center p-6 sm:p-8">
        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-lotus-200 shadow-sm text-sage-700 flex items-center justify-center mb-3.5">
          <i data-lucide="video" class="w-7 h-7 sm:w-8 sm:h-8"></i>
        </div>
        <h3 class="font-serif text-base sm:text-lg font-bold text-lotus-900 mb-1.5">
          Video hướng dẫn đang được cập nhật
        </h3>
        <p class="text-xs sm:text-sm text-lotus-700 max-w-md leading-relaxed">
          Ban Tổ Chức sẽ sớm bổ sung video lộ trình chi tiết từ Google Drive tại đây. Trong lúc chờ đợi, bạn có thể nhấn <strong>Mở Google Maps</strong> bên dưới để xem đường đi trực tiếp.
        </p>
      </div>
    `;

  container.innerHTML = `
    <div class="space-y-5">
      <!-- Tiêu đề tab -->
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm p-5 sm:p-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-sage-100 text-sage-700 flex items-center justify-center shrink-0">
              <i data-lucide="navigation" class="w-5 h-5"></i>
            </div>
            <div>
              <h2 class="font-serif text-xl sm:text-2xl font-bold text-lotus-900">Đường Đến Chùa</h2>
              <p class="text-xs sm:text-sm text-lotus-600">${escapeHtml(activeVideo.subtitle || "Hướng dẫn lộ trình di chuyển đến Tự Viện Phước Duyên")}</p>
            </div>
          </div>

          <!-- Chuyển tỉ lệ khung ngang / dọc cho video -->
          <div class="${videoUrl ? "hidden" : "inline-flex"} items-center gap-1 p-1 bg-lotus-100 rounded-xl self-start sm:self-center">
            <button type="button" onclick="setDirectionsAspect('16:9')"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                !isVertical ? "bg-white text-sage-800 shadow-sm" : "text-lotus-700 hover:text-lotus-900"
              }">
              <i data-lucide="rectangle-horizontal" class="w-3.5 h-3.5"></i>
              <span>Ngang (16:9)</span>
            </button>
            <button type="button" onclick="setDirectionsAspect('9:16')"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                isVertical ? "bg-white text-sage-800 shadow-sm" : "text-lotus-700 hover:text-lotus-900"
              }">
              <i data-lucide="smartphone" class="w-3.5 h-3.5"></i>
              <span>Dọc (9:16)</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Khung phát video Google Drive -->
      <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm p-4 sm:p-6">
        ${videoSwitcherHtml}
        <h3 class="text-sm sm:text-base font-semibold text-lotus-900 mb-3">${escapeHtml(activeVideo.title)}</h3>
        ${playerHtml}
      </div>

      <!-- Thông tin điểm đến & Lưu ý di chuyển -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-2xl border border-lotus-200/90 shadow-sm p-5 space-y-4">
          <div class="flex items-center gap-2.5">
            <i data-lucide="map-pin" class="w-5 h-5 text-sage-700"></i>
            <h3 class="font-serif text-lg font-bold text-lotus-900">Thông Tin Điểm Đến</h3>
          </div>

          <div class="space-y-2 text-xs sm:text-sm text-lotus-800">
            <p class="font-semibold text-base text-lotus-900">${escapeHtml(DIRECTIONS_CONFIG.placeName)}</p>
            <a href="${escapeHtml(DIRECTIONS_CONFIG.mapsUrl)}" target="_blank" rel="noopener noreferrer"
              class="flex items-start gap-2 hover:text-sage-800 transition">
              <i data-lucide="home" class="w-4 h-4 text-lotus-500 mt-0.5 shrink-0"></i>
              <span class="underline decoration-lotus-300 underline-offset-2">${escapeHtml(DIRECTIONS_CONFIG.address)}</span>
            </a>
            <a href="${escapeHtml(DIRECTIONS_CONFIG.mapsUrl)}" target="_blank" rel="noopener noreferrer"
              class="flex items-center gap-2 text-lotus-600 hover:text-sage-800 font-mono text-xs transition">
              <i data-lucide="compass" class="w-4 h-4 text-lotus-500 shrink-0"></i>
              <span class="underline decoration-lotus-300 underline-offset-2">${escapeHtml(DIRECTIONS_CONFIG.coordinates)}</span>
            </a>
          </div>

          <div class="flex flex-wrap gap-2 pt-1">
            <a href="${escapeHtml(DIRECTIONS_CONFIG.mapsUrl)}" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-xs sm:text-sm font-semibold shadow-sm transition">
              <i data-lucide="map-pinned" class="w-4 h-4"></i>
              <span>Mở Google Maps</span>
            </a>
            <button type="button" onclick="switchTab('map')"
              class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-lotus-100 hover:bg-lotus-200 text-lotus-900 text-xs sm:text-sm font-semibold transition">
              <i data-lucide="map" class="w-4 h-4"></i>
              <span>Xem sơ đồ chùa</span>
            </button>
            <button type="button" onclick="switchTab('schedule')"
              class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-lotus-100 hover:bg-lotus-200 text-lotus-900 text-xs sm:text-sm font-semibold transition">
              <i data-lucide="calendar-clock" class="w-4 h-4"></i>
              <span>Xem chương trình</span>
            </button>
          </div>
        </div>

        <div class="bg-sage-50/70 rounded-2xl border border-sage-200 p-5 space-y-3">
          <div class="flex items-center gap-2.5">
            <i data-lucide="info" class="w-5 h-5 text-sage-700"></i>
            <h3 class="font-serif text-lg font-bold text-sage-900">Lưu Ý Khi Di Chuyển</h3>
          </div>
          <ul class="space-y-2.5 text-xs sm:text-sm text-sage-900 leading-relaxed">
            <li class="flex items-start gap-2">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-600 shrink-0"></span>
              <span>Bạn nên đến sớm hơn giờ báo danh khoảng 15–20 phút để gửi xe và sắp xếp hành lý thong thả.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-600 shrink-0"></span>
              <span>Khi đi vào kiệt 8/60 Phạm Tu, vui lòng đi chậm, giữ trật tự để tôn trọng không gian sinh hoạt xung quanh.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-600 shrink-0"></span>
              <span>Gửi xe ngay ngắn theo hướng dẫn của Ban Tổ Chức tại khu vực cổng chùa (số 1 trên sơ đồ).</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-sage-600 shrink-0"></span>
              <span>Nếu cần hỗ trợ chỉ đường, bạn hãy nhắn tin vào nhóm Zalo khóa tu để được đón kịp thời nhé.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `;

  fitDriveFrame(container);
}

/* ---------------- TAB GÓP Ý, TÂM SỰ (GỬI VÀO GOOGLE FORM) ---------------- */
/** Giữ lại nội dung đang viết khi người dùng chuyển sang tab khác */
const feedbackState = { sender: "", message: "", sending: false, sent: false };

function setFeedbackField(field, value) {
  feedbackState[field] = value;
}

function resetFeedbackForm() {
  feedbackState.sent = false;
  refreshFeedbackView();
}

function refreshFeedbackView() {
  if (appState.activeTabId !== "feedback" || appState.isSwitchingTab) return;
  renderCurrentTab();
}

async function submitFeedback(event) {
  event.preventDefault();
  if (feedbackState.sending) return;

  const message = feedbackState.message.trim();
  if (!message) {
    showToast("Bạn vui lòng viết đôi lời trước khi gửi.", "error");
    document.getElementById("feedbackMessage")?.focus();
    return;
  }

  feedbackState.sending = true;
  refreshFeedbackView();

  const body = new URLSearchParams();
  body.set(FEEDBACK_FORM.senderEntry, feedbackState.sender.trim());
  body.set(FEEDBACK_FORM.messageEntry, message);

  try {
    // Google Form không cho phép đọc phản hồi từ trang khác (no-cors),
    // nên chỉ phát hiện được lỗi mạng.
    await fetch(FEEDBACK_FORM.action, { method: "POST", mode: "no-cors", body });
    feedbackState.sender = "";
    feedbackState.message = "";
    feedbackState.sent = true;
    showToast("Đã gửi. Cảm ơn bạn đã chia sẻ!", "success");
  } catch (err) {
    showToast("Chưa gửi được, bạn kiểm tra kết nối mạng rồi thử lại nhé.", "error");
  } finally {
    feedbackState.sending = false;
    refreshFeedbackView();
  }
}

function renderFeedbackView(container) {
  if (!container) return;
  const { sender, message, sending, sent } = feedbackState;

  const fieldClass = "w-full rounded-xl border border-lotus-200 bg-lotus-50 px-3.5 py-2.5 text-base sm:text-sm text-lotus-900 placeholder:text-lotus-400 focus:outline-none focus:ring-2 focus:ring-sage-500 focus:bg-white disabled:opacity-60";

  const body = sent
    ? `
      <div role="status" class="px-5 py-10 text-center space-y-3">
        <div class="w-14 h-14 mx-auto rounded-full bg-sage-100 text-sage-700 flex items-center justify-center">
          <i data-lucide="heart-handshake" class="w-7 h-7"></i>
        </div>
        <p class="font-serif text-lg font-bold text-sage-800">Cảm ơn bạn đã chia sẻ</p>
        <p class="text-sm text-lotus-700">Lời góp ý, tâm sự của bạn đã được gửi đến Ban Tổ Chức.</p>
        <button type="button" onclick="resetFeedbackForm()"
          class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-sm font-semibold shadow-sm transition">
          Viết thêm
        </button>
      </div>
    `
    : `
      <form onsubmit="submitFeedback(event)" novalidate class="p-5 space-y-4">
        <div class="space-y-1.5">
          <label for="feedbackSender" class="block text-sm font-semibold text-lotus-900">Người gửi <span class="font-normal text-lotus-500">(không bắt buộc)</span></label>
          <input id="feedbackSender" type="text" maxlength="100" autocomplete="off" placeholder="Để trống nếu bạn muốn ẩn danh"
            value="${escapeHtml(sender)}" oninput="setFeedbackField('sender', this.value)" ${sending ? "disabled" : ""}
            class="${fieldClass}" />
        </div>
        <div class="space-y-1.5">
          <label for="feedbackMessage" class="block text-sm font-semibold text-lotus-900">Góp ý, tâm sự cho khóa tu</label>
          <textarea id="feedbackMessage" rows="6" maxlength="3000" required placeholder="Bạn muốn góp ý hay tâm sự điều gì..."
            oninput="setFeedbackField('message', this.value)" ${sending ? "disabled" : ""}
            class="${fieldClass} resize-y">${escapeHtml(message)}</textarea>
        </div>
        <div class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <a href="${FEEDBACK_FORM.viewUrl}" target="_blank" rel="noopener noreferrer"
            class="text-center text-xs text-lotus-600 underline underline-offset-2 hover:text-sage-700">
            Không gửi được? Mở Google Form
          </a>
          <button type="submit" ${sending ? "disabled" : ""}
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sage-700 hover:bg-sage-800 text-white text-sm font-semibold shadow-sm transition disabled:opacity-60">
            <i data-lucide="send" class="w-4 h-4"></i>
            <span>${sending ? "Đang gửi..." : "Gửi chia sẻ"}</span>
          </button>
        </div>
      </form>
    `;

  container.innerHTML = `
    <div class="max-w-2xl mx-auto bg-white rounded-2xl border border-lotus-200 shadow-sm overflow-hidden">
      <div class="bg-gradient-to-r from-lotus-100 to-sage-50 border-b border-lotus-200/80 px-5 py-4 flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-sage-700 text-white flex items-center justify-center shrink-0">
          <i data-lucide="message-square-heart" class="w-5 h-5"></i>
        </div>
        <div>
          <h2 class="font-serif text-lg sm:text-xl font-bold text-lotus-900">Góp ý &amp; Tâm sự</h2>
          <p class="text-xs sm:text-sm text-lotus-600 mt-0.5">Chia sẻ của bạn có thể ẩn danh, giúp khóa tu ngày càng tốt đẹp hơn.</p>
        </div>
      </div>
      ${body}
    </div>
  `;
}

/* ---------------- TAB TỰ ĐỘNG CHO CÁC SHEET BỔ SUNG SAU ---------------- */
function renderGenericSheetView(container, sheet) {
  if (!container) return;
  const rows = appState.sheetData[sheet.sheetName] || [];
  if (rows.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-lotus-200 p-8 text-center text-lotus-600 text-sm">
        Dữ liệu cho mục <strong>${escapeHtml(sheet.label)}</strong> đang được cập nhật.
      </div>
    `;
    return;
  }

  const columns = Object.keys(rows[0]);
  const desktopTable = `
    <div class="hidden md:block bg-white rounded-2xl border border-lotus-200 shadow-sm overflow-x-auto">
      <table class="w-full text-sm text-left border-collapse">
        <thead>
          <tr class="bg-sage-100 text-sage-900">
            ${columns.map((col) => `<th class="px-4 py-3 font-semibold border-b border-lotus-200">${escapeHtml(col)}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.map((row, i) => `
            <tr class="${i % 2 === 1 ? "bg-lotus-50/40" : "bg-white"} border-b border-lotus-100 last:border-b-0">
              ${columns.map((col) => `<td class="px-4 py-3 text-lotus-900 align-top">${escapeHtml(row[col])}</td>`).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  const mobileCards = `
    <div class="md:hidden space-y-3">
      ${rows.map((row) => `
        <div class="bg-white rounded-2xl border border-lotus-200 shadow-sm p-4 space-y-2">
          ${columns.map((col) => `
            <div class="text-xs leading-relaxed">
              <span class="font-semibold text-sage-800">${escapeHtml(col)}:</span>
              <span class="text-lotus-900 ml-1">${escapeHtml(row[col])}</span>
            </div>
          `).join("")}
        </div>
      `).join("")}
    </div>
  `;

  container.innerHTML = `
    <div class="space-y-4">
      <div class="bg-white rounded-2xl border border-lotus-200 shadow-sm p-5">
        <h2 class="font-serif text-xl font-bold text-lotus-900">${escapeHtml(sheet.label)}</h2>
      </div>
      ${desktopTable}
      ${mobileCards}
    </div>
  `;
}

/**
- ============================================================================
- PHẦN 8: KHỞI TẠO ỨNG DỤNG
- ============================================================================
 */
function initApp() {
  try {
    // Nạp trước dữ liệu lần mở gần nhất, nếu chưa có thì dùng dữ liệu dự phòng
    const cachedSheets = readSheetCache();
    Object.keys(cachedSheets).forEach((key) => {
      if (Array.isArray(cachedSheets[key]) && cachedSheets[key].length > 0) {
        appState.sheetData[key] = cachedSheets[key];
      }
    });
    Object.keys(FALLBACK_DATA).forEach((key) => {
      if (!appState.sheetData[key]) {
        appState.sheetData[key] = FALLBACK_DATA[key];
      }
    });

    renderTabs();
    renderCurrentTab();
    updateLiveStatus();
    updateHeaderRetreatDate();

    // Cập nhật trạng thái hoạt động định kỳ (tránh tạo trùng bộ đếm)
    if (window.__retreatTimerId) {
      clearInterval(window.__retreatTimerId);
    }
    window.__retreatTimerId = setInterval(updateLiveStatus, 30000);

    // Đồng bộ dữ liệu mới nhất trực tiếp từ Google Sheets (ẩn thông báo)
    refreshAllSheets(true);
    // Đóng các popup đang mở bằng phím Escape (tránh gắn trùng sự kiện)
    if (!window.__retreatKeydownBound) {
      window.__retreatKeydownBound = true;
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          closeMapZoomModal();
          closePreparationModal();
        }
      });
    }
  } catch (err) {
    console.error("Lỗi khởi tạo ứng dụng:", err);
    showToast("Đã xảy ra lỗi khi khởi tạo trang, vui lòng tải lại.", "error");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
