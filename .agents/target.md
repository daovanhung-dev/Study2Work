| STT | Tên target                                                                           | Tiến độ hoàn thiện |
| ---: | ------------------------------------------------------------------------------------- | ----------------------: |
|   1 | Tạo UTC chính thức cho AD-02 — DanhSachNguoiDung                                  |                     90% |
|   2 | Rà soát hai commit đang chờ push                                                  |                      0% |
|   3 | Push commit Study lên origin/main                                                    |                      0% |
|   4 | Xác nhận remote đã nhận đủ commit                                              |                      0% |
|   5 | Khởi động Study API qua proxy và xác nhận health                                |                      0% |
|   6 | Xác nhận `DB_SCHEMA` hiệu lực của Study API production                         |                      0% |
|   7 | Cấp phiên Student để kiểm thử các màn hình được bảo vệ                  |                      0% |
|   8 | Cấp phiên Mentor để kiểm thử các màn hình được bảo vệ                   |                      0% |
|   9 | Cấp phiên Admin để kiểm thử các màn hình được bảo vệ                    |                      0% |
|  10 | Áp dụng các migration còn thiếu vào schema production đã xác nhận           |                      0% |
|  11 | Xác minh các API bị ảnh hưởng sau migration trên production                    |                      0% |
|  12 | Xác nhận wire contract cho request trả lời API #30                                |                      0% |
|  13 | Xác nhận wire contract cho file tham chiếu của API #35                            |                      0% |
|  14 | Xác nhận chính sách khôi phục câu trả lời ST-15 sau reload hoặc đổi tab   |                      0% |
|  15 | Xác nhận điều kiện truy cập và dữ liệu được hiển thị tại ST-16/API #32 |                      0% |
|  16 | Study Server nạp cấu hình PostgreSQL local                                         |                    100% |
|  17 | Tạo `.env` local cho Study Server                                                  |                    100% |
|  18 | Tạo bootstrap SQL đầy đủ cho Study                                               |                    100% |
|  19 | Cập nhật hướng dẫn cấu hình Study local                                        |                    100% |
|  20 | Cập nhật context database Study                                                     |                    100% |
|  21 | Xác minh thay đổi Study database                                                   |                    100% |
|  22 | Khởi tạo tài khoản admin Study trong database mới                                |                     90% |
|  23 | Xuất hai image archive kèm hướng dẫn chạy server                                |                     90% |
|  24 | Khởi động Study Web và mở được luồng AD01                                    |                     50% |
|  26 | Xác minh API #101 trả số liệu AD01 đúng contract                                |                     55% |
|  27 | Đồng bộ AD01 với bố cục và logic đã chốt                                    |                     25% |
|  28 | Tạo bộ UTC có truy vết cho AD01                                                   |                      0% |
|  29 | Chạy kiểm thử và xác nhận demo AD01                                             |                      0% |
|  33 | Tạo schema thử nghiệm AD06 biệt lập                                              |                    100% |
|  34 | Khởi động hoặc xác nhận Study Server AD06 phản hồi                            |                    100% |
|  35 | Khởi động Study Web và mở route AD06                                             |                    100% |
|  36 | Đối chiếu giao diện desktop AD06 với DD và Stitch                               |                    100% |
|  37 | Sửa sai lệch giao diện AD06 đã xác minh                                         |                     50% |
|  38 | Xác minh luồng danh sách và phân trang AD06                                      |                     25% |
|  39 | Xác minh luồng tạo khóa học AD06                                                 |                     20% |
|  40 | Xác minh giao diện AD06 ở tablet và mobile                                        |                     25% |
|  41 | Chạy test Angular tập trung AD06                                                    |                     50% |
|  42 | Chạy test Study Server cho API #68/#73/#104                                          |                     50% |
|  43 | Xóa fixture AD06 và dừng dịch vụ do task khởi chạy                             |                      0% |
|  33 | Chuẩn hóa trạng thái hiển thị AD14 theo DD và design Study Web                 |                      0% |
|  34 | Xác minh luồng đọc AD14 bằng test tập trung                                     |                      0% |
|  35 | Kiểm tra AD14 trên demo cục bộ                                                    |                      0% |
|  36 | Thu hồi fixture và dịch vụ demo tạm                                              |                      0% |
|  33 | Khởi động Study Server nếu cần và xác nhận API health                         |                      0% |
|  34 | Khởi động Study Web nếu cần và mở được route AD07                           |                      0% |
|  35 | Xác minh DB demo là local/test trước khi tạo fixture                             |                      0% |
|  36 | Tạo fixture khóa học và mentor giả cho AD07                                      |                      0% |
|  37 | Xác minh API #74 trả đúng fixture theo contract                                   |                      0% |
|  38 | Đối chiếu UI/UX/logic AD07 trên browser với DD và Stitch                        |                      0% |
|  39 | Chạy test Angular tập trung cho AD07                                                |                      0% |
|  40 | Chạy pytest tập trung cho API #74                                                   |                      0% |
|  41 | Xác minh fixture AD07 đã được xóa sau demo                                     |                      0% |
|  42 | Build Study Web sau các thay đổi AD07                                              |                      0% |
|  34 | Khởi động Study Web local và mở route AD-04                                      |                     50% |
|  35 | Kiểm tra GET #69 qua AD-04 trên runtime local                                       |                     25% |
|  36 | Đối chiếu giao diện và tương tác AD-04 với DD/marker                         |                     50% |
|  37 | Sửa mismatch AD-04 đã được xác minh                                            |                     75% |
|  38 | Chạy regression test tập trung cho AD-04                                            |                     20% |
|  36 | Kiểm thử AD08 trên browser local                                                   |                      0% |
|  61 | Kiểm tra API #74 với fixture AD09                                                   |                      0% |
|  62 | Chụp và đối chiếu AD09 trên browser desktop/mobile                              |                      0% |
|  33 | Xác nhận Study Web và Study API local khởi động                                 |                      0% |
|  34 | Đối chiếu AD-10 với DD và Stitch                                                 |                      0% |
|  35 | Sửa sai lệch UI/UX AD-10 đã xác minh                                             |                      0% |
|  36 | Xác minh API #78 theo DD và source                                                  |                      0% |
|  37 | Chạy kiểm thử tập trung cho AD-10 và API #78                                     |                      0% |
|  38 | Kiểm thử route AD-10 trên trình duyệt local                                      |                      0% |
|  43 | Đối chiếu AD-23 với DD, Stitch và API #97–#100                                  |                      0% |
|  44 | Bổ sung controls moderation và validation lý do AD-23                              |                      0% |
|  45 | Kết nối HIDE/LOCK/WARN AD-23 với API #99                                           |                      0% |
|  46 | Thêm xác nhận xóa mềm AD-23 qua API #100                                         |                      0% |
|  47 | Đồng bộ DD và Stitch AD-23 theo contract hiện hành                              |                      0% |
|  48 | Chạy test Angular tập trung AD-23                                                   |                      0% |
|  49 | Chạy test Study Server tập trung API #97–#100                                      |                      0% |
|  50 | Khởi động Study Server local và xác nhận health                                 |                      0% |
|  51 | Khởi động Study Web local và mở route AD-23                                      |                      0% |
|  52 | Tạo fixture local tạm cho demo AD-23                                                |                      0% |
|  53 | Kiểm thử tương tác AD-23 trên browser local                                     |                      0% |
|  54 | Dọn fixture AD-23 và xác nhận DB sạch                                            |                      0% |
|  55 | Build Study Web sau thay đổi AD-23                                                  |                      0% |
|  82 | Kiểm tra AD18 trên browser với phiên Admin biệt lập                             |                      0% |
|  44 | Mở AD-19 qua shell Admin                                                             |                      0% |
|  45 | Đối chiếu AD-19 responsive với tài liệu                                         |                     50% |
|  47 | Sửa sai lệch AD-19 đã tái hiện                                                  |                     75% |
|  56 | Rà soát DD và source hiện tại của AD16                                          |                      0% |
|  57 | Sửa UI/UX luồng tạo AD16 theo DD                                                   |                      0% |
|  58 | Giữ Edit AD16 khóa theo contract                                                    |                      0% |
|  59 | Xác minh AD16 trên local demo                                                       |                      0% |
|  60 | Xác nhận trạng thái demo AD25 trong workspace                                     |                      0% |
|  61 | Căn chỉnh cấu hình AD25 theo contract #102/#103                                   |                      0% |
|  62 | Kết nối AD25 với API #103                                                          |                      0% |
|  63 | Kết nối AD25 với API #18                                                           |                      0% |
|  64 | Đồng bộ tài liệu AD25 với contract hiện hành                                  |                      0% |
|  65 | Xác minh regression AD25 trên frontend và backend                                  |                      0% |
|  66 | Kiểm thử tương tác AD25 trên browser local                                      |                      0% |
|  67 | Thu hồi fixture demo AD25 biệt lập                                                 |                      0% |
|  60 | Xác nhận Study Web local phục vụ route AD05                                       |                      0% |
|  61 | Xác nhận Study Server local có health                                              |                      0% |
|  62 | Xác nhận DB local kết nối qua API                                                 |                      0% |
|  63 | Đối chiếu AD05 theo Stitch và DD với source                                      |                      0% |
|  64 | Đối chiếu API #69 với DD và source backend                                       |                      0% |
|  65 | Căn chỉnh bố cục responsive AD05 theo thiết kế                                  |                      0% |
|  66 | Giữ cổng #71/#72 và nội dung chính sách an toàn                                |                      0% |
|  67 | Chạy test Angular tập trung AD05                                                    |                      0% |
|  68 | Build Study Web                                                                       |                      0% |
|  69 | Chạy pytest tập trung API #69                                                       |                      0% |
|  70 | Kiểm thử trực quan AD05 qua phiên Admin                                           |                      0% |
|  71 | Kiểm thử trực quan AD-02 qua phiên Admin trên browser local                      |                      0% |
|  72 | Xác minh API #68 trả dữ liệu theo contract với phiên Admin                      |                      0% |
|  73 | Xác minh tạo user API #105 và refresh cùng query trên AD-02                      |                      0% |
|  74 | Khởi tạo DB biệt lập cho demo AD15                                                |                      0% |
|  75 | Khởi động Study Server AD15                                                        |                      0% |
|  76 | Khởi động Study Web AD15                                                           |                      0% |
|  77 | Đối chiếu UI/UX/logic AD15                                                         |                      0% |
|  78 | Sửa sai lệch frontend AD15                                                          |                      0% |
|  79 | Sửa lỗi API #87 nếu tái hiện                                                     |                      0% |
|  80 | Xác minh AD15 sau sửa                                                               |                      0% |
|  81 | Dọn môi trường demo AD15                                                          |                      0% |
|  74 | Xác nhận Study Server local sẵn sàng cho AD11                                     |                      0% |
|  75 | Mở route AD11 trên Study Web local                                                  |                      0% |
|  76 | Đối chiếu AD11 với Stitch và DD                                                  |                      0% |
|  77 | Sửa sai lệch AD11 có bằng chứng                                                  |                      0% |
|  78 | Xác minh API #79–#81 theo DD và source                                             |                      0% |
|  79 | Kiểm thử tương tác AD11 trên browser                                            |                      0% |
|  80 | Dọn fixture và dịch vụ demo AD11                                                  |                      0% |
|  60 | Xác nhận DB local an toàn để tạo fixture AD-22                                  |                      0% |
|  61 | Xác nhận Study Server khỏe mạnh hoặc khởi động trên loopback                 |                      0% |
|  62 | Xác nhận Study Web route AD-22 mở được hoặc khởi động trên loopback        |                      0% |
|  63 | Mở rộng API #97 với metadata report, tìm kiếm và trạng thái active            |                      0% |
|  64 | Đồng bộ UI AD-22 với contract và thiết kế                                      |                      0% |
|  65 | Thêm regression test backend cho API #97                                             |                      0% |
|  66 | Thêm regression test frontend cho AD-22                                              |                      0% |
|  67 | Xác minh AD-22 trên trình duyệt với fixture tạm                                 |                      0% |
|  68 | Dọn fixture AD-22 do task tạo                                                       |                      0% |
|  69 | Đồng bộ DD API #97 và DD màn AD-22                                               |                      0% |
|  82 | Xác nhận Study Web local phục vụ route AD05                                       |                      0% |
|  83 | Xác nhận Study Server local có health                                              |                      0% |
|  84 | Xác nhận DB local kết nối qua API                                                 |                      0% |
|  85 | Đối chiếu AD05 theo Stitch và DD với source                                      |                      0% |
|  86 | Đối chiếu API #69 với DD và source backend                                       |                      0% |
|  87 | Căn chỉnh bố cục responsive AD05 theo thiết kế                                  |                      0% |
|  88 | Giữ cổng #71/#72 và nội dung chính sách an toàn                                |                      0% |
|  89 | Chạy test Angular tập trung AD05                                                    |                      0% |
|  90 | Build Study Web                                                                       |                      0% |
|  91 | Chạy pytest tập trung API #69                                                       |                      0% |
|  92 | Kiểm thử trực quan AD05 qua phiên Admin                                           |                      0% |
|  93 | Tạo UTC AD25 truy vết DD cho kiểm thử                                             |                      0% |
|  94 | Khởi chạy PostgreSQL tạm cho demo AD17                                             |                      0% |
|  95 | Tạo và ghi nhận fixture Admin/Quiz/attempt cho AD17                                |                      0% |
|  96 | Khởi động Study API và xác minh API #91 thật                                    |                      0% |
|  97 | Khởi động Study Web và mở route AD17                                             |                      0% |
|  98 | Đồng bộ contract API #91 về QuizStatistics                                        |                      0% |
|  99 | Căn chỉnh UI/UX và trạng thái AD17 theo DD                                       |                      0% |
| 100 | Đồng bộ test empty-state với API #91                                              |                      0% |
| 101 | Chạy test Angular tập trung AD17                                                    |                      0% |
| 102 | Chạy pytest tập trung API #91                                                       |                      0% |
| 103 | Kiểm thử AD17 trên trình duyệt desktop/mobile                                    |                      0% |
| 104 | Dọn fixture và container PostgreSQL AD17                                            |                      0% |
| 105 | Cập nhật context và xác minh registry Study                                       |                      0% |
| 106 | Xác nhận Study Server local phản hồi health                                       |                      0% |
| 107 | Mở được route AD13 trên Study Web local                                          |                      0% |
| 108 | Tạo fixture Admin, Course và Lesson tạm trong DB local                             |                      0% |
| 109 | Xác minh API #83 trả đúng fixture Lesson                                          |                      0% |
| 110 | Đối chiếu giao diện desktop AD13 với tài liệu                                  |                      0% |
| 111 | Kiểm tra bố cục AD13 ở viewport mobile                                            |                      0% |
| 112 | Kiểm tra trạng thái và điều hướng AD13 trên browser                          |                      0% |
| 113 | Sửa sai lệch AD13 đã tái hiện                                                   |                      0% |
| 114 | Chạy kiểm thử Angular tập trung AD13                                              |                      0% |
| 115 | Chạy pytest tập trung API #83                                                       |                      0% |
| 116 | Dọn fixture và dịch vụ tạm của AD13                                             |                      0% |
| 117 | Mở route AD20 bằng phiên Admin local                                               |                      0% |
| 118 | Đối chiếu AD20 trên viewport desktop                                              |                      0% |
| 119 | Đối chiếu AD20 trên viewport mobile                                               |                      0% |
| 120 | Xác minh luồng AD20 qua API #68, #93 và #18                                        |                      0% |
| 121 | Chạy Angular test tập trung AD20                                                    |                      0% |
| 122 | Chạy pytest tập trung API #68                                                       |                      0% |
| 123 | Chạy pytest tập trung API #93                                                       |                      0% |
| 124 | Chạy pytest tập trung API #18                                                       |                      0% |
| 125 | Tạo UTC JSON có truy vết cho AD20                                                  |                      0% |
| 126 | Kiểm tra độ phủ UTC JSON AD20                                                     |                      0% |
| 127 | Tạo workbook UTC AD20 bốn trang tính                                               |                      0% |
| 128 | Kiểm tra cấu trúc workbook UTC AD20                                                |                      0% |
| 129 | Dọn đúng các dòng notification test do AD20 tạo                                 |                      0% |
|  70 | Tạo UTC spec truy vết cho AD-22                                                     |                      0% |
|  71 | Sinh UTC Excel bốn sheet cho AD-22                                                   |                      0% |
|  72 | Xác minh coverage và cấu trúc UTC AD-22                                           |                      0% |
| 211 | Khởi chạy PostgreSQL tạm cho demo AD17                                             |                      0% |
| 212 | Tạo và ghi nhận fixture Admin/Quiz/attempt cho AD17                                |                      0% |
| 213 | Khởi động Study API và xác minh API #91 thật                                    |                      0% |
| 214 | Khởi động Study Web và mở route AD17                                             |                      0% |
| 215 | Đồng bộ contract API #91 về QuizStatistics                                        |                      0% |
| 216 | Căn chỉnh UI/UX và trạng thái AD17 theo DD                                       |                      0% |
| 217 | Đồng bộ test empty-state với API #91                                              |                      0% |
| 218 | Chạy test Angular tập trung AD17                                                    |                      0% |
| 219 | Chạy pytest tập trung API #91                                                       |                      0% |
| 220 | Kiểm thử AD17 trên trình duyệt desktop/mobile                                    |                      0% |
| 221 | Dọn fixture và container PostgreSQL AD17                                            |                      0% |
| 222 | Cập nhật context và xác minh registry Study                                       |                      0% |
| 223 | Mở route AD03 trên browser bằng phiên Admin local                                 |                      0% |
| 224 | So sánh bố cục AD03 trên viewport desktop với Stitch                             |                      0% |
| 225 | So sánh bố cục AD03 trên viewport mobile với Study design                        |                      0% |
| 226 | Sửa sai lệch UI/UX AD03 đã tái hiện                                             |                      0% |
| 227 | Xác minh API #69 với phiên Admin và user_id demo                                  |                      0% |
| 228 | Sửa lỗi backend API #69 sau khi tái hiện                                          |                      0% |
| 238 | Chạy kiểm thử Angular tập trung cho AD21                                          |                     80% |
| 240 | Kiểm thử trực quan AD21 trên browser local có phiên Admin                       |                      0% |
| 241 | Xác nhận đích Study Admin là local/dev                                           |                      0% |
| 242 | Tạo tài khoản Study Admin được yêu cầu                                        |                      0% |
| 243 | Xác minh tài khoản Study Admin đã được tạo                                   |                      0% |
| 244 | Tích hợp logo gần đúng đã duyệt vào khu vực thương hiệu Admin                    |                     99% |
| 245 | Cập nhật breakpoint responsive cho shared Admin Layout                            |                     99% |
| 246 | Tối ưu bố cục dashboard AD-01 trên viewport hẹp                                   |                     99% |
| 247 | Cung cấp API #106 chỉ đọc ba nguồn audit hiện có                                 |                     99% |
| 248 | Kết nối trạng thái tải, dữ liệu, rỗng và lỗi của feed AD-01                      |                     99% |
| 249 | Build Study Web sau thay đổi Admin                                                |                     99% |
| 250 | Kiểm tra health endpoint của Study Server local                                   |                     99% |
| 251 | Kiểm tra API #106 qua proxy Study Web local                                       |                     80% |
| 252 | Kiểm tra feed AD-01 trên desktop và mobile                                        |                     99% |
| 253 | Kiểm tra hiển thị focus bàn phím ở điều khiển feed                                |                     99% |
| 254 | Tái hiện lỗi truy vấn nguồn audit API #106                                        |                    100% |
| 255 | Sửa tên cột mục tiêu khóa học của API #106                                        |                    100% |
| 256 | Chuyển shell Admin sang thanh bên responsive                                     |                    100% |
| 257 | Tái bố cục dashboard AD-01 và trạng thái feed                                    |                    100% |
| 258 | Xác minh build, API cục bộ và giao diện Admin                                     |                    100% |
| 259 | Khôi phục phiên Admin sau tải lại trang | 85% |
| 260 | Khôi phục phiên Student sau tải lại trang | 85% |
| 261 | Khôi phục phiên Mentor sau tải lại trang | 85% |
| 262 | Đồng bộ xoay vòng refresh token giữa các tab | 80% |
| 263 | Chuẩn hóa khung chiều rộng Admin | 100% |
| 271 | Kiểm tra phiên xác thực ba vai trò | 95% |
| 272 | Xác minh Study Web sau thay đổi | 100% |
| 274 | Chốt hướng thiết kế Admin qua Impeccable concept-seed | 100% |
| 275 | Ghi hệ thống hình ảnh Admin đã chọn vào DESIGN.md | 85% |
| 276 | Giới hạn hướng dẫn Study Web cũ cho Student, Mentor và Guest | 100% |
| 277 | Thiết kế lại shell Admin dùng chung | 75% |
| 278 | Thiết kế lại đăng nhập Admin | 75% |
| 279 | Thiết kế lại AD-01 tổng quan | 80% |
| 280 | Thiết kế lại AD-02 danh sách người dùng | 65% |
| 281 | Thiết kế lại AD-03 chi tiết người dùng | 65% |
| 282 | Thiết kế lại AD-04 chỉnh sửa người dùng | 65% |
| 283 | Thiết kế lại AD-05 trạng thái người dùng | 65% |
| 284 | Thiết kế lại AD-06 danh sách khóa học | 65% |
| 285 | Thiết kế lại AD-07 chi tiết khóa học | 80% |
| 286 | Thiết kế lại AD-08 chỉnh sửa khóa học | 65% |
| 287 | Thiết kế lại AD-09 trạng thái khóa học | 65% |
| 288 | Thiết kế lại AD-10 hàng đợi kiểm duyệt | 65% |
| 289 | Thiết kế lại AD-11 chi tiết kiểm duyệt | 65% |
| 290 | Thiết kế lại AD-12 danh sách bài học | 65% |
| 291 | Thiết kế lại AD-13 chi tiết bài học | 65% |
| 292 | Thiết kế lại AD-14 cập nhật bài học | 85% |
| 293 | Thiết kế lại AD-15 danh sách bài kiểm tra | 65% |
| 294 | Thiết kế lại AD-16 trình tạo bài kiểm tra | 65% |
| 295 | Thiết kế lại AD-17 thống kê bài kiểm tra | 65% |
| 296 | Thiết kế lại AD-18 xóa bài kiểm tra | 65% |
| 297 | Thiết kế lại AD-19 danh sách thông báo | 65% |
| 298 | Thiết kế lại AD-20 soạn thông báo | 65% |
| 299 | Thiết kế lại AD-21 chi tiết thông báo | 65% |
| 300 | Thiết kế lại AD-22 hàng đợi thảo luận cần xử lý | 65% |
| 301 | Thiết kế lại AD-23 chi tiết thảo luận | 65% |
| 302 | Thiết kế lại AD-24 báo cáo tác động cộng đồng | 65% |
| 303 | Thiết kế lại AD-25 xuất báo cáo | 65% |
| 304 | Kiểm tra responsive Admin ở 320px, tablet và desktop | 40% |
| 305 | Kiểm tra keyboard, focus và tương phản trong UI Admin | 55% |
| 306 | Build Study Web sau thiết kế lại Admin | 0% |
| 307 | Xác minh context registry sau thay đổi tài liệu thiết kế | 0% |
| 314 | Rà soát AD-01 trên Chrome | 0% |
| 315 | Rà soát AD-02 trên Chrome | 0% |
| 316 | Rà soát AD-03 trên Chrome | 0% |
| 317 | Rà soát AD-04 trên Chrome | 0% |
| 318 | Rà soát AD-05 trên Chrome | 0% |
| 319 | Rà soát AD-06 trên Chrome | 0% |
| 320 | Rà soát AD-07 trên Chrome | 0% |
| 321 | Rà soát AD-08 trên Chrome | 0% |
| 322 | Rà soát AD-09 trên Chrome | 0% |
| 323 | Rà soát AD-10 trên Chrome | 0% |
| 324 | Rà soát AD-11 trên Chrome | 0% |
| 325 | Rà soát AD-12 trên Chrome | 0% |
| 326 | Rà soát AD-13 trên Chrome | 0% |
| 327 | Rà soát AD-14 trên Chrome | 0% |
| 328 | Rà soát AD-15 trên Chrome | 0% |
| 329 | Rà soát AD-16 trên Chrome | 0% |
| 330 | Rà soát AD-17 trên Chrome | 0% |
| 331 | Rà soát AD-18 trên Chrome | 0% |
| 332 | Rà soát AD-19 trên Chrome | 0% |
| 333 | Rà soát AD-20 trên Chrome | 0% |
| 334 | Rà soát AD-21 trên Chrome | 0% |
| 335 | Rà soát AD-22 trên Chrome | 0% |
| 336 | Rà soát AD-23 trên Chrome | 0% |
| 337 | Rà soát AD-24 trên Chrome | 0% |
| 338 | Rà soát AD-25 trên Chrome | 0% |
| 340 | Bật stylesheet Admin theo route lazy | 90% |
| 342 | Thêm Alembic environment dùng DB_SCHEMA runtime | 100% |
| 343 | Thêm migration nullable courses.category_id | 100% |
| 344 | Đăng ký API #117 danh sách category Admin | 90% |
| 345 | Mở rộng API #73 tìm kiếm và lọc category | 85% |
| 346 | Thêm category_id tùy chọn cho API #104 tạo course | 85% |
| 347 | Thêm category_id tùy chọn cho API #75 cập nhật course | 85% |
| 348 | Thêm API #112 đọc chi tiết quiz cho Admin | 90% |
| 349 | Thêm API #113 danh sách lesson phân trang | 90% |
| 350 | Thêm API #114 yêu cầu xuất users/courses CSV | 90% |
| 351 | Mở rộng worker xuất users/courses CSV an toàn | 85% |
| 352 | Thêm API #115 tổng hợp tiến độ học thật | 90% |
| 353 | Thêm API #116 tạo lesson | 90% |
| 354 | Mở rộng API #102 trả chuỗi thời gian cộng đồng | 90% |
| 355 | Đồng bộ registry và endpoint catalog API #112–#117 | 100% |
| 356 | Nối sửa hồ sơ AD-04 với API #70 | 85% |
| 357 | Nối đổi trạng thái user AD-05 với API #71 | 85% |
| 358 | Nối xóa mềm user AD-05 với API #72 | 85% |
| 359 | Nối tìm/lọc course AD-06 với API #73/#117 | 85% |
| 360 | Nối xuất course AD-06 với API #114/#18 | 85% |
| 361 | Nối lưu course AD-08 với API #75 | 85% |
| 362 | Nối đổi trạng thái course AD-09 với API #76 | 85% |
| 363 | Nối xóa mềm course AD-09 với API #77 | 85% |
| 364 | Nối duyệt content AD-11 với API #80 | 85% |
| 365 | Nối từ chối content AD-11 với API #81 | 85% |
| 366 | Nối lọc/phân trang lesson AD-12 với API #113 | 85% |
| 367 | Nối tạo lesson AD-12 với API #116 | 85% |
| 368 | Nối cập nhật lesson AD-14 với API #84 | 85% |
| 369 | Nối đổi trạng thái lesson AD-14 với API #85 | 85% |
| 370 | Nối xóa lesson AD-14 với API #86 | 85% |
| 371 | Nối tìm quiz AD-15 với API #87 | 85% |
| 372 | Nối edit quiz AD-16 với API #112/#89 | 85% |
| 373 | Nối xóa quiz AD-18 với API #90 | 85% |
| 374 | Nối tìm notification AD-19 với API #92 | 85% |
| 375 | Nối sửa notification AD-21 với API #94 | 85% |
| 376 | Nối xóa notification AD-21 với API #95 | 85% |
| 377 | Hiển thị delivery status AD-21 từ API #96 | 85% |
| 378 | Nối tìm reported discussions AD-22 với API #97 | 85% |
| 379 | Nối moderation AD-23 với API #99 | 85% |
| 380 | Nối soft-delete discussion AD-23 với API #100 | 85% |
| 381 | Nối chart tiến độ AD-01 với API #115 | 85% |
| 382 | Nối chart chuỗi thời gian AD-24 với API #102 | 85% |
| 383 | Bật tải file AD-25 khi export hoàn tất | 85% |
| 384 | Sửa test Admin frontend theo behavior hiện hành | 100% |
| 385 | Chạy test full Study Server sau thay đổi Admin | 100% |
| 386 | Chạy migration/API integration trên PostgreSQL tạm | 50% |
| 387 | Build web image deployable | 100% |
| 388 | Smoke-test web container and deep Admin routes | 100% |
| 389 | Nối export user AD-02 với API #114/#18 | 85% |
| 390 | Thêm Study export worker vào deployment Compose | 100% |
| 391 | Cấu hình S3-compatible storage cho API và export worker | 100% |
| 392 | Khởi chạy full-schema Admin QA stack trên volume cô lập | 100% |
| 393 | Xác minh Admin APIs qua PostgreSQL full-schema QA | 100% |
| 394 | Chạy export AD-02/AD-06/AD-25 qua worker và MinIO | 100% |
| 395 | Loại toàn bộ CSS budget warnings khỏi production build Admin | 100% |
| 396 | Xác minh runtime API URL và CORS từ Chrome QA | 100% |
| 397 | Build và kiểm tra Study API/worker/Web QA images và manifest | 100% |
| 398 | Chuyển DB/JWT/S3 secrets khỏi Docker image | 100% |
| 399 | Đóng gói migration job chạy bằng DB owner | 100% |
| 400 | Xác minh migration và Admin APIs trên bootstrap schema đầy đủ | 100% |
| 401 | Bootstrap Admin từ secret runtime mà không ghi đè account | 100% |
| 352 | Tạo khóa học Lập trình C++ từ biểu mẫu AD06 | 75% |
| 407 | Xác minh AD-07 sau chỉnh sửa | 75% |
| 408 | API #73 trả khóa học chưa được phân công giảng viên | 0% |
| 409 | API #74 trả chi tiết khóa học chưa có giảng viên | 0% |
| 410 | AD06 hiển thị rõ khóa học chưa phân công giảng viên | 0% |
| 411 | Build Study Web với trường mentor Admin có thể null | 0% |
| 412 | Seed 14 danh mục khóa học IT của TopCV bằng migration an toàn | 99% |
| 413 | Giới hạn API danh mục và ghi khóa học vào taxonomy IT | 99% |
| 414 | Bật lọc danh mục cho API danh sách/tìm kiếm khóa học public | 99% |
| 415 | Trả category summary từ API khóa học Guest/Student/Mentor/Admin | 99% |
| 416 | Hoàn thiện category filter/create/edit trong AD-06 và AD-08 | 99% |
| 417 | Hiển thị category trên màn khóa học Guest/Student/Mentor/Admin | 99% |
| 418 | Đồng bộ endpoint catalog và DD với course category contract | 99% |
