# Hướng dẫn đưa "Bé học chơi cùng Gấu" lên Apple App Store (từ máy Windows)

Dự án đã được nâng cấp lên bản **v2.0**, đóng gói sẵn **Capacitor iOS** hỗ trợ cả **iPhone & iPad**, tích hợp **Native TTS (`AVSpeechSynthesizer`)**, **Haptics**, **Cổng phụ huynh chuẩn Kids Category**, **Privacy Manifest (`PrivacyInfo.xcprivacy`)**, **Icon 1024×1024px (RGB 24-bit)** và **Splash Screen Sáng/Tối**.

Dưới đây là quy trình đầy đủ để đưa ứng dụng lên App Store **mà không cần máy Mac**.

---

## Bước 1: Điền 2 thông tin cá nhân bắt buộc trước khi phát hành

1. **Điền email liên hệ của bạn** (thay chuỗi `[ĐIỀN_EMAIL_CỦA_BẠN@example.com]`) trong 2 file:
   - `docs/privacy.html`
   - `docs/support.html`
2. **Kiểm tra Bundle ID** (mã định danh duy nhất trên App Store, hiện đang đặt là `com.behocchoi.gau`):
   - Nếu bạn muốn đổi sang tên miền riêng (ví dụ `com.tenban.behocchoi`), hãy đổi đồng bộ tại 4 chỗ:
     - `capacitor.config.json` (`appId`)
     - `ios/App/App.xcodeproj/project.pbxproj` (`PRODUCT_BUNDLE_IDENTIFIER`)
     - `codemagic.yaml` (`bundle_identifier` và `BUNDLE_ID`)
     - `.github/workflows/ios-release.yml` (`BUNDLE_ID`)

---

## Bước 2: Đăng ký Apple Developer Program & tạo App trên App Store Connect

1. Đăng ký tài khoản tại [developer.apple.com/programs](https://developer.apple.com/programs/) (phí **\$99/năm**, có thể thanh toán qua app Apple Developer trên iPhone hoặc thẻ quốc tế Visa/Mastercard).
2. Sau khi tài khoản được duyệt:
   - Vào **Certificates, Identifiers & Profiles → Identifiers → + → App IDs → App** → đăng ký đúng Bundle ID (`com.behocchoi.gau`).
   - Vào [appstoreconnect.apple.com](https://appstoreconnect.apple.com/) → **Apps → + → New App**:
     - **Platform:** iOS
     - **Name:** `Bé học chơi cùng Gấu`
     - **Primary Language:** Vietnamese
     - **Bundle ID:** chọn Bundle ID vừa tạo
     - **SKU:** `behocchoi-gau-ios`
   - Vào mục **App Information** của ứng dụng vừa tạo → ghi lại **Apple ID** (dãy 10 chữ số, dùng để điền vào `APP_STORE_APPLE_ID` trong `codemagic.yaml`).

---

## Bước 3: Đẩy mã nguồn lên GitHub & bật GitHub Pages (miễn phí)

1. Tạo tài khoản tại [github.com](https://github.com) (nếu chưa có) và tạo một repository mới (ví dụ `be-hoc-choi-cung-gau`).
2. Cài **Git for Windows** ([git-scm.com](https://git-scm.com/download/win)) hoặc dùng **GitHub Desktop**, rồi đẩy toàn bộ thư mục dự án này lên nhánh `main` (chú ý `.gitignore` đã tự loại trừ `node_modules/` và `dist/`).
3. Bật **GitHub Pages** để có 2 đường dẫn HTTPS công khai bắt buộc cho Apple:
   - Vào GitHub Repository → **Settings → Pages**
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`, thư mục **`/docs`** → nhấn **Save**.
   - Sau 1–2 phút, bạn sẽ có 2 URL hoạt động:
     - **Privacy Policy URL:** `https://<username>.github.io/be-hoc-choi-cung-gau/privacy.html`
     - **Support URL:** `https://<username>.github.io/be-hoc-choi-cung-gau/support.html`

> **Mẹo kiểm tra miễn phí trước khi trả \$99:** Bạn có thể vào tab **Actions** trên GitHub → chọn **iOS Build & App Store Upload** → **Run workflow** với `mode = check`. GitHub sẽ dùng máy Mac đám mây kiểm tra biên dịch Xcode hoàn toàn miễn phí!

---

## Bước 4: Build `.ipa` và đẩy thẳng lên TestFlight không cần máy Mac

### Cách 1 (Khuyên dùng — dễ nhất cho người dùng Windows): Dùng **Codemagic**

Codemagic có gói miễn phí 500 phút build/tháng trên Mac mini M2 và tự động ký chứng chỉ Apple (Automatic Code Signing), bạn **không cần tự tạo file `.p12` trên máy Mac**.

1. Tạo **App Store Connect API Key**:
   - Vào [appstoreconnect.apple.com](https://appstoreconnect.apple.com/) → **Users and Access → Integrations → App Store Connect API → Team Keys → +**.
   - Đặt tên `Codemagic`, quyền **App Manager** → tạo và tải file `.p8` về máy (lưu lại **Issuer ID** và **Key ID**).
2. Vào [codemagic.io](https://codemagic.io/), đăng nhập bằng GitHub và chọn repository `be-hoc-choi-cung-gau`.
3. Trong Codemagic → **Teams → Integrations → App Store Connect → Connect**:
   - Đặt tên integration là `codemagic` (khớp với `codemagic.yaml`).
   - Nhập `Issuer ID`, `Key ID` và upload file `.p8`.
4. Mở `codemagic.yaml`, thay dòng `APP_STORE_APPLE_ID: 0000000000` bằng Apple ID 10 chữ số ở Bước 2 rồi commit lên GitHub.
5. Bấm **Start new build** chọn workflow `ios-appstore-release` → sau ~5–8 phút, bản dựng `.ipa` sẽ tự động được ký và xuất hiện trong mục **TestFlight** của App Store Connect!

### Cách 2 (Dự phòng): Dùng **GitHub Actions** (`.github/workflows/ios-release.yml`)

Nếu bạn muốn chạy trực tiếp bằng GitHub Actions với `mode = release`, cần thêm các GitHub Repository Secrets:
`APPLE_DIST_CERT_P12_BASE64`, `APPLE_DIST_CERT_PASSWORD`, `APPLE_PROVISION_PROFILE_BASE64`, `APPLE_PROVISION_PROFILE_NAME`, `APPLE_TEAM_ID`, `KEYCHAIN_PASSWORD`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY_BASE64`.

---

## Bước 5: Chụp ảnh màn hình App Store (Screenshots) ngay trên Windows

Apple yêu cầu ít nhất ảnh chụp cho:
- **iPhone 6.9"** (`1320 × 2868 px` hoặc `1290 × 2796 px`)
- **iPad 13"** (`2064 × 2752 px` hoặc `2048 × 2732 px`)

Cách chụp siêu nhanh ngay trên máy Windows:
1. Mở PowerShell trong thư mục dự án, chạy: `npm.cmd run dev`
2. Mở Chrome/Edge tới `http://localhost:5173`
3. Nhấn `F12` → bật **Toggle Device Toolbar** (`Ctrl + Shift + M`):
   - Chọn kích thước tùy chỉnh **`430 × 932`** với **DPR = 3** (ra đúng `1290 × 2796 px` chuẩn iPhone 6.7"/6.9") → dùng lệnh `Capture screenshot` trong DevTools (`Ctrl + Shift + P` → gõ `Capture screenshot`).
   - Chọn kích thước **`1024 × 1366`** với **DPR = 2** (ra đúng `2048 × 2732 px` chuẩn iPad 12.9"/13") → chụp 4–5 màn hình đẹp nhất:
     1. Màn hình chọn nhóm tuổi cùng Chú Gấu
     2. Màn hình học chữ cái A–Z
     3. Màn hình trò chơi Lật thẻ trí nhớ / Màu sắc / Toán vui
     4. Màn hình Sổ Sticker thành tích
     5. Màn hình Góc phụ huynh (thống kê & hẹn giờ)

---

## Bước 6: Nội dung điền sẵn vào App Store Connect (Copy-Paste)

### Thông tin cơ bản (Vietnamese)
- **Name:** `Bé học chơi cùng Gấu`
- **Subtitle:** `Học chữ, số & tiếng Anh 2-11t` *(29/30 ký tự)*
- **Promotional Text:**
  > 18 trò chơi song ngữ Việt – Anh an toàn, không quảng cáo, hoạt động hoàn toàn ngoại tuyến giúp bé 2–11 tuổi vừa chơi vừa học mỗi ngày!
- **Keywords (≤ 100 ký tự):**
  > hoc chu cai,tieng anh cho be,toan tieu hoc,be hoc dem,mau sac,hinh dang,tre em,song ngu,giao duc
- **Description:**
  > **Bé học chơi cùng Gấu** là ứng dụng giáo dục song ngữ Việt – Anh thân thiện, an toàn tuyệt đối cho trẻ em từ 2 đến 11 tuổi trên cả iPhone và iPad.
  >
  > **18 trò chơi chia theo 5 nhóm tuổi:**
  > • 2–3 tuổi: Học 26 chữ cái A–Z kèm ngữ âm vui nhộn, Tìm chữ cái, Gấu đi picnic.
  > • 3–4 tuổi: Đếm số 1–10, Nhận biết màu sắc, Hình dạng hình học, Lật thẻ trí nhớ.
  > • 5–6 tuổi: Ghép chữ cơ bản, Từ vựng qua hình ảnh, Cộng trừ trực quan trong phạm vi 10, Siêu trí nhớ.
  > • 7–8 tuổi: Toán cộng trừ nhân, Dãy số bí ẩn, Ghép từ nâng cao, Nghĩa của từ.
  > • 9–11 tuổi: Toán nhanh (nhân chia & biểu thức ngoặc), Quy luật số học, Từ vựng nâng cao.
  >
  > **Tính năng nổi bật dành cho gia đình:**
  > • Đa hồ sơ bé: Tạo tối đa 4 hồ sơ riêng cho anh chị em trong nhà với số sao, sticker và thống kê riêng biệt.
  > • Sổ Sticker & Thành tích: 20 sticker sưu tầm dễ thương tạo động lực học mỗi ngày.
  > • Góc phụ huynh an toàn: Bảo vệ bằng Cổng phụ huynh (phép tính người lớn), hẹn giờ chơi thông minh tự tạm dừng khi tắt màn hình, báo cáo tỷ lệ đúng theo từng kỹ năng.
  > • 100% Ngoại tuyến & Riêng tư: Không quảng cáo, không thu thập dữ liệu cá nhân, không cần tài khoản.

### Phân loại & Quyền riêng tư (Rất quan trọng để duyệt nhanh!)
- **Primary Category:** `Education`
- **Made for Kids (Kids Category):** Chọn **Yes** → chọn band độ tuổi **`6–8`** hoặc **`9–11`** (tùy nhóm tuổi mục tiêu chính bạn muốn ưu tiên hiển thị trong mục Kids; hoặc nếu muốn giữ đủ 2–11 tuổi mà không giới hạn band, vẫn có thể để `Education` và Age Rating `4+`).
- **Age Rating:** Trả lời **No** cho toàn bộ nội dung nhạy cảm → kết quả **4+**.
- **App Privacy:** Chọn **"No, we do not collect data from this app"** (khớp 100% với `PrivacyInfo.xcprivacy` và `docs/privacy.html`).
- **Export Compliance:** Đã tự động cấu hình `ITSAppUsesNonExemptEncryption = NO` trong `Info.plist`.

### App Review Notes (Gửi đội ngũ duyệt của Apple bằng tiếng Anh)
```text
Hello App Review Team,

"Bé học chơi cùng Gấu" is a 100% offline bilingual (Vietnamese & English) educational app for children aged 2-11.
- No login or account is required.
- No ads, no analytics, no data collection, and no external links accessible to children.
- To inspect the Parent Dashboard (profiles, learning statistics, play timer, settings, and in-app Privacy Policy), tap the gear icon (⚙️) in the top-right corner and solve the adult math Parental Gate challenge.
- Text-to-speech uses iOS native AVSpeechSynthesizer (en-US and vi-VN).

Thank you for your review!
```
