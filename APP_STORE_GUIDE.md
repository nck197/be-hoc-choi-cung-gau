# Hướng dẫn phát hành "Bé học chơi cùng Gấu" lên Apple App Store (từ máy Windows)

Dự án đã đóng gói hoàn chỉnh bản **Capacitor 8 iOS** (hỗ trợ cả **iPhone & iPad**, 4 hướng xoay iPad), tích hợp sẵn **758 file giọng đọc tự nhiên Việt – Anh** (đã cắt sạch khoảng lặng thừa) + **12 tiếng kêu động vật thật**, **Tập tô nét chữ & số**, **Tự chỉnh tốc độ**, **Tủ đồ Gấu**, **Lặp lại thông minh**, **Cổng phụ huynh chuẩn Kids Category**, **Privacy Manifest (`PrivacyInfo.xcprivacy`)**, **Icon 1024×1024px (RGB không alpha)** và **6 Splash Screen Sáng/Tối**.

Dưới đây là các bước còn lại để đưa ứng dụng lên **App Store / TestFlight** mà **không cần máy Mac**.

---

## Những thứ ĐÃ SẴN SÀNG 100% (không cần làm lại)

- **Mã nguồn GitHub:** `https://github.com/nck197/be-hoc-choi-cung-gau` (nhánh `main`)
- **Privacy Policy URL (bắt buộc cho Apple):** `https://nck197.github.io/be-hoc-choi-cung-gau/privacy.html`
- **Support URL (bắt buộc cho Apple):** `https://nck197.github.io/be-hoc-choi-cung-gau/support.html`
- **Marketing URL (tùy chọn):** `https://nck197.github.io/be-hoc-choi-cung-gau/`
- **Email liên hệ đã điền sẵn:** `nguyenchikhoa197@gmail.com`
- **Bundle ID mặc định:** `com.behocchoi.gau` *(nếu muốn đổi sang tên khác, đổi đồng bộ tại `capacitor.config.json`, `ios/App/App.xcodeproj/project.pbxproj`, `codemagic.yaml`, `.github/workflows/ios-release.yml`)*

---

## Bước 1: Đăng ký Apple Developer Program & tạo App trên App Store Connect

1. Đăng ký tài khoản tại [developer.apple.com/programs](https://developer.apple.com/programs/) (phí **\$99/năm**, có thể thanh toán trực tiếp qua app Apple Developer trên iPhone hoặc thẻ Visa/Mastercard).
2. Sau khi tài khoản được duyệt:
   - Vào **Certificates, Identifiers & Profiles → Identifiers → + → App IDs → App** → đăng ký đúng Bundle ID `com.behocchoi.gau`.
   - Vào [appstoreconnect.apple.com](https://appstoreconnect.apple.com/) → **Apps → + → New App**:
     - **Platform:** iOS
     - **Name:** `Bé học chơi cùng Gấu`
     - **Primary Language:** Vietnamese
     - **Bundle ID:** `com.behocchoi.gau`
     - **SKU:** `behocchoi-gau-ios`
   - Vào mục **App Information** của ứng dụng vừa tạo → ghi lại **Apple ID** (dãy 10 chữ số, để điền vào `APP_STORE_APPLE_ID` trong `codemagic.yaml`).

---

## Bước 2: Build file `.ipa` và đẩy thẳng lên TestFlight không cần máy Mac

### Cách 1 (Khuyên dùng — dễ nhất trên Windows): Dùng **Codemagic**

Codemagic miễn phí 500 phút build/tháng trên Mac mini M2 và tự động ký chứng chỉ Apple (Automatic Code Signing).

1. Tạo **App Store Connect API Key**:
   - Vào [appstoreconnect.apple.com](https://appstoreconnect.apple.com/) → **Users and Access → Integrations → App Store Connect API → Team Keys → +**.
   - Đặt tên `Codemagic`, quyền **App Manager** → tạo và tải file `.p8` về máy (lưu lại **Issuer ID** và **Key ID**).
2. Vào [codemagic.io](https://codemagic.io/), đăng nhập bằng GitHub và chọn repository `be-hoc-choi-cung-gau`.
3. Trong Codemagic → **Teams → Integrations → App Store Connect → Connect**:
   - Đặt tên integration là `codemagic` (khớp với `codemagic.yaml`).
   - Nhập `Issuer ID`, `Key ID` và upload file `.p8`.
4. Mở `codemagic.yaml`, thay dòng `APP_STORE_APPLE_ID: 0000000000` bằng Apple ID 10 chữ số ở Bước 1 rồi push lên GitHub.
5. Bấm **Start new build** chọn workflow `ios-appstore-release` → sau ~5–8 phút, bản dựng `.ipa` sẽ tự động xuất hiện trong mục **TestFlight** trên App Store Connect!

### Cách 2 (Dự phòng): Dùng **GitHub Actions** (`.github/workflows/ios-release.yml`)

- Chế độ kiểm tra biên dịch miễn phí (`mode = check`): chạy ngay trên tab **Actions → iOS Build & App Store Upload** mà không cần tài khoản Apple Developer.
- Chế độ phát hành (`mode = release`): thêm đủ các GitHub Repository Secrets (`APPLE_DIST_CERT_P12_BASE64`, `APPLE_DIST_CERT_PASSWORD`, `APPLE_PROVISION_PROFILE_BASE64`, `APPLE_PROVISION_PROFILE_NAME`, `APPLE_TEAM_ID`, `KEYCHAIN_PASSWORD`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY_BASE64`).

---

## Bước 3: Chụp ảnh màn hình App Store (Screenshots) chuẩn kích thước

Apple yêu cầu ít nhất 1 bộ ảnh cho:
- **iPhone 6.9"** (`1320 × 2868 px` hoặc `1290 × 2796 px`)
- **iPad 13"** (`2064 × 2752 px` hoặc `2048 × 2732 px`)

Các màn hình nên chụp (5 ảnh đẹp nhất):
1. Màn hình chọn nhóm tuổi + Nhiệm vụ mỗi ngày + Chú Gấu
2. Màn hình Chủ đề pastel 3D (Động vật, Hoa quả, Phương tiện, Cơ thể bé, Gia đình...)
3. Màn hình Động vật tiếng kêu thật (1–2 tuổi)
4. Màn hình Tập tô nét 29 chữ cái Tiếng Việt bằng ngón tay
5. Màn hình Tủ đồ hóa trang bạn Gấu / Sổ Sticker 24 thành tích

---

## Bước 4: Nội dung điền sẵn vào App Store Connect (Copy-Paste)

### Thông tin cơ bản (Tiếng Việt)
- **Name:** `Bé học chơi cùng Gấu`
- **Subtitle:** `Học chữ, số & tiếng Anh 1-11t` *(29/30 ký tự)*
- **Promotional Text:**
  > Miễn phí 100%, không quảng cáo, chạy hoàn toàn ngoại tuyến! Học theo chủ đề trực quan, 12 tiếng kêu động vật thật, 29 chữ cái Việt, tập tô nét & tiếng Anh cho bé 1–11 tuổi.
- **Keywords (≤ 100 ký tự):**
  > hoc chu cai,tieng anh cho be,tap to chu,dong vat,ghep van,toan tieu hoc,tre em,song ngu,giao duc
- **Description:**
  > **Bé học chơi cùng Gấu** là ứng dụng giáo dục song ngữ Việt – Anh miễn phí 100%, không quảng cáo, an toàn tuyệt đối cho trẻ em từ 1 đến 11 tuổi trên cả iPhone và iPad.
  >
  > **Học theo chủ đề sinh động chia riêng cho 6 nhóm tuổi (1–11 tuổi):**
  > • **1–2 tuổi:** 8 chủ đề trực quan (Động vật với 12 tiếng kêu thật, Hoa quả, Phương tiện, Màu sắc, Loài hoa, Đồ dùng, Cơ thể bé, Gia đình) với chế độ Đọc theo, Tự chạy và Tìm hình 2 thẻ khổng lồ.
  > • **2–3 tuổi:** 29 chữ cái Tiếng Việt chuẩn lớp 1, Tập tô nét chữ & số bằng ngón tay, Bảng chữ cái ABC, Chữ số 0–10 và Gấu đi picnic.
  > • **3–4 tuổi:** Hình học, Màu sắc, Đếm số 1–10, Tập tô chữ Việt, Loài hoa và Lật thẻ trí nhớ.
  > • **5–6 tuổi (Tiền tiểu học):** Tập ghép vần & đánh vần, Luyện 6 dấu thanh, Cộng trừ trực quan trong 10, Ghép chữ tiếng Anh, Từ vựng tranh và Siêu trí nhớ.
  > • **7–8 tuổi & 9–11 tuổi:** Toán tính nhanh, Quy luật dãy số, Chính tả tiếng Anh và Từ vựng nâng cao.
  >
  > **Tính năng nổi bật dành cho gia đình:**
  > • **Giọng đọc tự nhiên Việt – Anh & Tự chỉnh tốc độ:** Hơn 750 câu đọc thu sẵn rõ từng âm, tùy chọn Tiếng Việt / English / Song ngữ và thanh chỉnh tốc độ giọng đọc (0.65×–1.35×) + nhịp Tự chạy.
  > • **Lặp lại thông minh:** Tự ghi nhớ mục bé hay nhầm để ôn lại nhẹ nhàng và báo cáo trong Góc phụ huynh.
  > • **Tủ đồ Gấu, Nhiệm vụ mỗi ngày & 24 Sticker:** Tạo động lực học tập tích cực mỗi ngày.
  > • **Góc phụ huynh an toàn:** Bảo vệ bằng Cổng phụ huynh (phép tính người lớn), quản lý tối đa 4 hồ sơ bé, hẹn giờ chơi thông minh và 100% không thu thập dữ liệu.

### Phân loại & Quyền riêng tư
- **Primary Category:** `Education`
- **Made for Kids (Kids Category):** Chọn **Yes** → chọn band độ tuổi phù hợp (hoặc để `Education` + Age Rating `4+`).
- **Age Rating:** Trả lời **No** cho toàn bộ nội dung nhạy cảm → kết quả **4+**.
- **App Privacy:** Chọn **"No, we do not collect data from this app"** (khớp 100% với `PrivacyInfo.xcprivacy` và `docs/privacy.html`).
- **Export Compliance:** Đã cấu hình sẵn `ITSAppUsesNonExemptEncryption = NO` trong `Info.plist`.

### App Review Notes (Copy gửi đội ngũ duyệt Apple bằng tiếng Anh)
```text
Hello App Review Team,

"Bé học chơi cùng Gấu" is a 100% free, offline, bilingual (Vietnamese & English) educational app for children aged 1-11.
- No login, no subscriptions, no in-app purchases, no ads, no analytics, and no data collection.
- No external links are accessible to children.
- To inspect the Parent Dashboard (profiles, learning insights, play timer, sound settings, and in-app Privacy Policy), tap the gear icon (⚙️) in the top-right corner and solve the adult math Parental Gate challenge.
- Voice clips are bundled offline as MP3 assets inside the app, with iOS native AVSpeechSynthesizer fallback for dynamic math equations.

Thank you for your review!
```
