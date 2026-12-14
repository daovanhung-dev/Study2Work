---
title: "Request"
order: 3
dd_id: "87"
api_name: "Lấy danh sách quiz"
source_sheet: "1.Request"
status: "Draft — Needs Confirmation"
---

# Request

## API endpoint

| Thuộc tính | Giá trị |
|---|---|
| HTTP method | GET |
| URI | /api/v1/admin/quizzes |
| Character encoding | UTF-8 |
| Content-Type | N/A — không có request body. |
| Authentication | Bearer JWT |
| Role | Runtime yêu cầu role `ADMIN`; AC-35 còn yêu cầu quiz-management permission riêng nhưng policy chưa có source. |

## Request header

| No | Logical name | Field name | Required | Value/Format | Description | Data Mapping reference |
|---:|---|---|---:|---|---|---|
| 1 | Authorization | Authorization | Yes | Bearer JWT | Shared guard yêu cầu role `ADMIN` trước query validation/DB; permission quiz-management riêng chưa được thực thi. | [Step 0](./05_Data_Mapping.md#step-0-authentication-and-authorization) |
| 2 | Trace ID | X-Trace-Id | No | UUID | Correlation header theo middleware convention; không phải filter nghiệp vụ. | [Step 0](./05_Data_Mapping.md#step-0-authentication-and-authorization) |

## Path parameters

Không có path parameter.

## Query parameters

| No | Logical name | Physical name | Type | Required | Min | Max | Format | Valid values | Default | Description | Data Mapping reference |
|---:|---|---|---|---:|---|---|---|---|---|---|---|
| 0 | Quiz name search | q | string | No | 0 after trim | 120 after trim (DERIVED) | UTF-8 text | Any text up to 120 trimmed characters | No predicate if omitted/blank | User-authorized DERIVED case-insensitive literal substring match against legacy `quizzes.name`; does not search code because no code field is present in current schema/projection. `!`, `%`, `_` are escaped before binding. | [Step 1](./05_Data_Mapping.md#step-1-validate-query) |
| 1 | Course filter | course | int64 | No | -9223372036854775808 (DERIVED parser range) | 9223372036854775807 (DERIVED parser range) | Signed 64-bit integer | Any signed-int64 value | Không có predicate nếu vắng mặt | Exact-match filter tới `quizzes.course_id`; không kiểm tra course tồn tại riêng. | [Step 1](./05_Data_Mapping.md#step-1-validate-query) |
| 2 | Quiz status filter | status | string | No | SOURCE_REQUIRED | SOURCE_REQUIRED | Text | Enum/casing SOURCE_REQUIRED | Không có predicate nếu vắng mặt (DERIVED) | Candidate exact-match filter tới quizzes.status; không tự tạo status whitelist. | [Step 1](./05_Data_Mapping.md#step-1-validate-query) |
| 3 | Page index | page | int32 | No | 1 | 2147483647 | Positive signed 32-bit integer | page ≥ 1 | 1 | Page 1-based; runtime dùng size nội bộ cố định 20 và không nhận query `size`. Size/pagination response vẫn là DERIVED. | [Step 1](./05_Data_Mapping.md#step-1-validate-query) |

> Catalog không quy định search, status enum, page default, page size, sort hoặc lỗi parse query. `q` là local DERIVED do user cho phép triển khai; parser runtime giữ nguyên `status`; range page/course và page defaults là local DERIVED behavior. Authorization chạy trước độ dài `q` và các query validation khác.

## Request body

N/A — catalog không khai báo body; GET chỉ nhận các query đã liệt kê.

## Ví dụ Request data

~~~text
GET /api/v1/admin/quizzes?q=biology&course=9001&status=DRAFT&page=1 HTTP/1.1
Authorization: Bearer <admin-access-token>
~~~

Ví dụ minh họa query; `DRAFT` chỉ là giá trị xuất hiện trong legacy DDL, không phải enum được xác nhận. Runtime dùng page mặc định 1 và size 20 theo fallback DERIVED.

## Quy tắc input đang mở

- Catalog trực tiếp chỉ định course:int64, status:string và page:int32; `q:string` là query search DERIVED theo user authorization. Runtime parse raw query sau auth để giữ auth-first ordering.
- `q` is trimmed, blank is omitted, max 120 characters after trim, and its literal case-insensitive substring predicate targets quiz name only. Search resets the screen to page 1; the server also applies the same predicate to count and rows.
- Course/status exact-match semantics là local DERIVED behavior; status không trim/case-normalize.
- Malformed/out-of-range course/page hoặc page < 1 trả HTTP 422 `DESIGN_VALIDATION_ERROR`; đây là discrepancy vì direct catalog chỉ liệt kê 401/403/500.
- Query page không có `size`; runtime dùng fixed size 20 theo API #07/#78 precedent.
- Không thêm query size hoặc sort. `q` remains DERIVED and is not presented as owner-approved catalog contract.
---
## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `1.Request`
- Dimension: `A1:BR34`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `62`
- Số vùng merge: `25`

<details>
<summary>Danh sách vùng merge</summary>

- `S16:T16`
- `U16:V16`
- `W18:X18`
- `W19:X19`
- `U19:V19`
- `S19:T19`
- `U18:V18`
- `S17:T17`
- `S18:T18`
- `AK18:BA18`
- `S15:T15`
- `U15:V15`
- `W15:X15`
- `U14:V14`
- `W14:X14`
- `W17:X17`
- `S13:T14`
- `U13:X13`
- `U17:V17`
- `W16:X16`
- `Y13:AA14`
- `AB14:AD14`
- `AE14:AG14`
- `AB13:AG13`
- `AH13:AJ14`

</details>

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 2 | `B2` | HTTP method |  |
| 2 | `L2` | GET/POST |  |
| 3 | `B3` | URI |  |
| 4 | `B4` | Code ký tự |  |
| 4 | `L4` | UTF-8 |  |
| 6 | `B6` | Request header |  |
| 7 | `B7` | Name |  |
| 7 | `J7` | Field name |  |
| 7 | `V7` | Giá trị |  |
| 7 | `AK7` | Giải thích |  |
| 8 | `B8` | Contents type |  |
| 8 | `J8` | Content-Type |  |
| 8 | `V8` | application/json |  |
| 8 | `AK8` | Thực hiện request bằng json data |  |
| 9 | `B9` | Basic authen |  |
| 9 | `J9` | Authorization |  |
| 9 | `V9` | Token |  |
| 11 | `B11` | Request data |  |
| 12 | `B12` | No |  |
| 12 | `C12` | Key name |  |
| 12 | `S12` | Nội dung check |  |
| 12 | `AK12` | Giải thích |  |
| 13 | `S13` | Bắt buộc |  |
| 13 | `U13` | Số ký tự |  |
| 13 | `Y13` | Loại ký tự |  |
| 13 | `AB13` | Format |  |
| 13 | `AH13` | Giá trị hợp lệ |  |
| 14 | `C14` | Logic |  |
| 14 | `K14` | Vật lý |  |
| 14 | `U14` | Tối thiểu |  |
| 14 | `W14` | Tối đa |  |
| 15 | `B15` | 1 |  |
| 15 | `S15` | ○ |  |
| 15 | `U15` | 1 |  |
| 15 | `W15` | 20 |  |
| 15 | `Y15` | halfsize |  |
| 16 | `B16` | 2 |  |
| 16 | `S16` | ○ |  |
| 16 | `U16` | 1 |  |
| 16 | `W16` | 8 |  |
| 16 | `Y16` | halfsize |  |
| 16 | `AB16` | datetime |  |
| 16 | `AE16` | yyyyMMdd |  |
| 17 | `S17` | ○ |  |
| 17 | `U17` | 1 |  |
| 17 | `W17` | 1 |  |
| 17 | `Y17` | halfsize |  |
| 17 | `AB17` | numberic |  |
| 17 | `AH17` | 2,3,4 |  |
| 18 | `S18` | ○ |  |
| 18 | `U18` | 1 |  |
| 18 | `Y18` | fullsize |  |
| 19 | `S19` | ○ |  |
| 19 | `U19` | 1 |  |
| 25 | `B25` | Ví dụ về Request data |  |
| 26 | `L26` | { |  |
| 27 | `M27` | "tnorsh_pln_id" : "0000000001", |  |
| 28 | `M28` | "yt_ymd":" 20201001", |  |
| 29 | `M29` | "yt_hmi":" 0830", |  |
| 30 | `M30` | "excpt_id":" 001", |  |
| 31 | `M31` | "bik_desc":" 計画削除" |  |
| 32 | `L32` | } |  |

</details>
