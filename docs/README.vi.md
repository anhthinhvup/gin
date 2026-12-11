# GIN — Autonomous PC Coding Agent & Multi-Agent Swarm Studio

<div align="center">
  <a href="https://anhthinhvup.github.io/gin/"><strong>Trải nghiệm Demo Tương tác Trực tiếp ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="../README.md"><strong>English README</strong></a>
  &nbsp;·&nbsp;
  <a href="swarm-studio.md"><strong>Hướng dẫn Swarm Studio</strong></a>
  &nbsp;·&nbsp;
  <a href="../ROADMAP.md"><strong>Lộ trình</strong></a>
</div>

---

> **Lưu ý:** Đây là kho lưu trữ **công khai chính thức dùng để giới thiệu, demo tương tác, tài liệu và tiếp nhận góp ý** cho **GIN**. Mã nguồn lõi của sản phẩm được bảo mật ở kho riêng tư.

## GIN là gì?

**GIN** là ứng dụng AI Coding Agent tự hành chạy trực tiếp trên máy tính cá nhân, kết hợp không gian làm việc lập trình tập trung với **GIN Swarm Studio** — bảng điều phối đa tác nhân (multi-agent) theo ngôn ngữ thiết kế **Quiet Luxury Graphite**.

Thay vì để một agent duy nhất chạy tuần tự từng bước chậm chạp, GIN cho phép bạn giao một nhiệm vụ phức tạp cho cả đội ngũ chuyên trách chạy song song:
- **`@architect`** (trưởng kiến trúc) điều phối kế hoạch, hợp đồng giao diện và hợp nhất kết quả
- **`@researcher`** khảo sát kiến trúc & tài liệu kỹ thuật
- **`@engine`** phát triển thuật toán / logic lõi trong sandbox tách biệt (`share` / `branch`)
- **`@ui`** xây dựng giao diện song song không xung đột file
- **`@verifier`** chạy kiểm thử độc lập & benchmark trước khi bạn bấm **`Land`** gộp code vào dự án chính

## Điểm nổi bật

1. **GIN Swarm Studio — Dễ nhìn, Dễ quản trị, Xem tiến độ tức thì:**
   - **5 góc nhìn đồng nhất:** `Crew` (làn trạng thái), `Stream` (dòng tín hiệu theo trục thời gian), `Brief` (tổng hợp mục tiêu), `Relay` (đồ thị Circuit Bus & Signal Flow), và `Ledger` (nhật ký JSON chuẩn).
   - **Điều phối trực tiếp:** `Inspect` mở hồ sơ agent, `Steer` bẻ lái giữa lượt chạy mà không mất ngữ cảnh, `Pause / Resume`, `Diff`, `Land` và giới hạn ngân sách `/cap`.
2. **Đa Provider — Cắm nóng Model & Tối ưu KV-Cache:**
   - Hỗ trợ **OpenRouter**, **OpenAI-Compatible & `/v1/responses`**, **Anthropic Messages**, **Google Gemini**, **DeepSeek**, **Ollama / LM Studio** chạy nội bộ, và cầu nối **Remote Agent Bridge** (SSE / WebSocket / ACP).
   - Hỗ trợ mức suy luận lên tới `max`, theo dõi tỷ lệ **KV-Cache Hit %** trực tiếp và hiển thị `Free` chuẩn xác cho các model miễn phí.
3. **Thẩm mỹ Quiet Luxury Graphite & Light Paper:**
   - Thiết kế tối giản, loại bỏ nhiễu viền hộp, tự thích nghi cả **Dark Graphite** lẫn **Light Paper** với **6 bảng màu nhấn** (`Clay`, `Teal`, `Emerald`, `Amber`, `Ocean`, `Violet`).
4. **An toàn & Quyền kiểm soát thuộc về bạn:**
   - Mọi thao tác hệ thống nhạy cảm đi qua cổng kiểm duyệt quyền tường minh; khóa API (BYOK) lưu cục bộ trên máy người dùng.

---

👉 **[Mở bản Demo Tương tác trên trình duyệt ngay ↗](https://anhthinhvup.github.io/gin/)**

**Tác giả & Nhà sáng lập:** Phạm Văn Thịnh ([@anhthinhvup](https://github.com/anhthinhvup)) — Hà Nội, Việt Nam.
