# AI Server — Sowi

AI Server cung cấp API chat cho trợ lý Sowi trong Study Web. Ứng dụng FastAPI
được chạy bằng `uv`. `Dockerfile` đóng gói riêng AI API; `docker-compose.yml`
tiếp tục vận hành Judge0 và tạo mạng nội bộ `study-ai-runner` để AI container
gọi runner mà không công khai cổng này ra Internet.

## Cổng local

Các cổng dưới đây lấy từ cấu hình local của từng ứng dụng và không trùng nhau:

| Ứng dụng   | Địa chỉ         | Mục đích                                   |
| ------------ | ------------------ | --------------------------------------------- |
| AI Server    | `127.0.0.1:3000` | API Sowi; Study Web proxy gọi cổng này     |
| Work Server  | `127.0.0.1:3002` | Work API                                      |
| Study Server | `127.0.0.1:3003` | Study API                                     |
| Study Web    | `127.0.0.1:4200` | Angular development server                    |
| Judge0       | `127.0.0.1:2358` | Runner cho IDE; chỉ mở khi chạy full stack |

AI Server dùng cổng `3000`, riêng với Study Server `3003` và Work Server
`3002`. Không đổi cổng AI Server nếu chưa cập nhật target trong
`apps/study-client/proxy.conf.json`.

## Yêu cầu

- Python 3.12 trở lên và `uv` có trong `PATH`.
- Ollama đang chạy; model mặc định là `qwen3.5:2b-q4_K_M` tại
  `http://127.0.0.1:11434`.
- Docker Compose chỉ cần nếu chạy Judge0 để sử dụng IDE.

AI Server đọc `OLLAMA_BASE_URL`, `OLLAMA_MODEL` và `OLLAMA_TIMEOUT` từ biến môi
trường của tiến trình. Mặc định là `http://127.0.0.1:11434`, model
`qwen3.5:2b-q4_K_M` và timeout 180 giây.

## Production container

Gói production Study build image `study-ai-server:local` cùng Study API và
PostgreSQL. AI API không có PostgreSQL runtime; nó kết nối tới Ollama qua
`OLLAMA_BASE_URL` và tới Judge0 bằng `JUDGE0_API_URL` trên mạng nội bộ
`study-ai-runner`. Trong container, không dùng `127.0.0.1` làm địa chỉ của
Ollama hoặc Judge0. Ollama phải giữ model đã cấu hình và chỉ được truy cập qua
địa chỉ riêng có thể tới từ Docker.

Compose của Judge0 gắn service `server` vào mạng `study-ai-runner`; Study
Compose gắn AI API vào cùng mạng và đặt mặc định `JUDGE0_API_URL` là
`http://server:2358`. AI container đọc token Judge0 từ Docker secret rồi nạp
vào biến `JUDGE0_AUTHN_TOKEN` hiện có. Token phải khớp `AUTHN_TOKEN` của
Judge0. AI container chỉ publish `127.0.0.1:3000`; host Nginx chuyển tiếp
`/sowi-api/*` tới `/api/v1/*` và tắt buffering để giữ phản hồi stream.

`GET /health/ready` chỉ báo sẵn sàng khi Ollama có model được cấu hình; luồng
chạy code cần Judge0 riêng hoạt động. Study Admin health dashboard gọi endpoint
này qua mạng Compose riêng.

## Cài dependency và chạy AI Server bằng UV

Chạy từ thư mục dự án:

```bash
cd apps/ai-server
uv sync --locked
uv run uvicorn app.main:app --host 127.0.0.1 --port 3000
```

`uv sync --locked` cài các dependency theo `uv.lock`. `uv run` khởi động
Uvicorn trực tiếp từ môi trường của dự án và giữ server chạy ở terminal đó.
Để server hoạt động, giữ terminal mở; nhấn `Ctrl+C` để dừng. API có địa chỉ
`http://127.0.0.1:3000/api/v1`, còn `GET /` dùng để kiểm tra server đã nhận
kết nối.

Chỉ chạy `cd apps/ai-server` khi terminal đang ở thư mục gốc `Study2Work`. Nếu
prompt đã ở `.../Study2Work/apps/ai-server$`, bỏ dòng `cd` và chạy hai lệnh
`uv` còn lại ngay tại đó. Trước khi khởi động thêm một bản server, kiểm tra:

```bash
curl -i http://127.0.0.1:3000/
```

Nếu server trả HTTP 200 thì đã có bản đang chạy, có thể dùng luôn. Lỗi
`address already in use` nghĩa là cổng 3000 đang được một tiến trình khác dùng;
dừng server cũ bằng `Ctrl+C` trong terminal của nó trước khi khởi động lại.

Chat cần Ollama đang chạy cùng model đã cấu hình. Có thể ghi đè cấu hình ngay
khi khởi động, ví dụ:

```bash
OLLAMA_MODEL=qwen2.5:1.5b uv run uvicorn app.main:app --host 127.0.0.1 --port 3000
```

Nếu muốn kiểm tra Ollama và model trước khi mở API, dùng script chat-only thay
cho lệnh `uv run uvicorn`:

```bash
./scripts/start-local.sh --chat-only
```

Script này cũng chạy AI Server bằng `uv` trên `127.0.0.1:3000` và không khởi
động Docker hoặc Judge0. Nó nạp các biến `OLLAMA_*` từ `.env.local` nếu file đó
đã tồn tại.

Để chạy thêm IDE và Judge0, dùng thay cho lệnh khởi động chat-only:

```bash
./scripts/start-local.sh
```

Script tạo `.env.local` với thông tin xác thực ngẫu nhiên nếu file chưa có,
khởi động Judge0 trên loopback rồi mới chạy AI API. Judge0 cần Docker Compose
và dung lượng ổ đĩa để tải image. Không đưa các cổng trong cấu hình local ra
mạng công cộng.

## Kết nối từ Study Web

Mở terminal thứ hai:

```bash
cd apps/study-client
npm ci
npm start -- --host 127.0.0.1 --port 4200
```

Mở `http://127.0.0.1:4200`. Angular `serve` đã nạp `proxy.conf.json`, trong đó:

- `/sowi-api/*` được chuyển tới `http://127.0.0.1:3000/api/v1/*`;
- `/api/v1/*` tiếp tục được chuyển tới Study Server ở `127.0.0.1:3003`.

Sowi chat của Study Web gửi `POST /sowi-api/chat/stream` với nội dung:

```json
{"messages":[{"role":"user","content":"Giải thích vòng lặp for."}]}
```

AI Server trả `text/event-stream` với các sự kiện `token`, `done` hoặc `error`;
Study Web đọc từng `token` để hiển thị câu trả lời khi nội dung được tạo. API
`POST /sowi-api/chat` cũng có sẵn nếu cần phản hồi JSON đầy đủ sau khi xử lý.

Kiểm tra luồng qua đúng cổng Study Web:

```bash
curl --no-buffer -H 'Accept: text/event-stream' \
  -H 'Content-Type: application/json' \
  --data '{"messages":[{"role":"user","content":"Xin chào."}]}' \
  http://127.0.0.1:4200/sowi-api/chat/stream
```

Phản hồi thành công gồm các khung `event: token` và kết thúc bằng
`event: done`. Nếu nhận lỗi Ollama, hãy kiểm tra Ollama, model và các giá trị
`OLLAMA_*` trước khi khởi động lại AI Server.

## Dừng dịch vụ

- Nhấn `Ctrl+C` trong terminal chạy AI Server.
- Nếu đã chạy Judge0, dừng các container bằng `docker compose down` trong
  `apps/ai-server`. Volume dữ liệu Judge0 được giữ lại.
