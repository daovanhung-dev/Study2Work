---
title: "Request"
order: 3
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "1.Request"
format: markdown
dd_id: "47"
api_name: "Tạo lecture"
status: "Draft — Needs Confirmation"
---

# Request

## API endpoint

| Thuộc tính | Giá trị |
|---|---|
| HTTP method | POST |
| URI | /api/v1/mentor/courses/{course_id}/lectures |
| Character encoding | UTF-8 |
| Content-Type | application/json (catalog không nêu media type; candidate theo request JSON AC-21) |

## Request header

| No | Logical name | Field name | Required | Value/Format | Description | Data Mapping reference |
|---:|---|---|---:|---|---|---|
| 1 | Content type | Content-Type | Yes | application/json | Candidate JSON body format. | 1 |
| 2 | Authorization | Authorization | Yes | Bearer JWT | Role Mentor theo catalog. | 0 |

## Path parameters

| No | Logical name | Physical name | Type | Required | Min | Max | Format | Valid values | Default | Description | Data Mapping reference |
|---:|---|---|---|---:|---:|---:|---|---|---|---|---|
| 1 | Course ID | course_id | int64 | Yes | N/A | N/A | Signed 64-bit integer | N/A | N/A | Course để tạo lecture. | 1 |

## Query parameters

Không có query parameter theo catalog API #47.

## Request body

| No | Logical name | Physical name | Type | Required | Min | Max | Character type | Format | Valid values | Default | Description | Data Mapping reference |
|---:|---|---|---|---:|---:|---:|---|---|---|---|---|---|
| 1 | Title | title | string | Yes | N/A | 200 (DERIVED từ legacy lessons.name VARCHAR(200)) | Unicode text | N/A | N/A | N/A | Lecture title; không suy ra trim/minimum length. | 1 |
| 2 | Content | content | string | Yes | N/A | N/A | Unicode text | Markdown text | N/A | N/A | Lưu và trả nguyên văn nội dung Markdown; không chuyển đổi hoặc diễn giải cú pháp Markdown trong API. | 1 |
| 3 | Asset refs | asset_refs | string | Yes | N/A | N/A | Unicode text | JSON text containing canonical decimal-string IDs | Ordered unique positive decimal strings; legacy signed-int64 JSON integers remain accepted; empty array allowed | N/A | Current client sends strings. IDs must resolve to same Mentor, LECTURE purpose and this course. | 1 |
| 4 | Order | order | int32 | Yes | N/A | N/A | N/A | Signed 32-bit integer | N/A | N/A | Lecture order; không thêm điều kiện không âm. | 1 |

## Ví dụ Request data

~~~json
{
  "title": "Bài học mở đầu",
  "content": "# Bài học mở đầu\\n\\nNội dung Markdown.",
  "asset_refs": "[\"34001\",\"34002\"]",
  "order": 1
}
~~~

`asset_refs` là JSON string; nội dung hiện được client gửi là JSON array decimal strings để bảo toàn ID BIGSERIAL qua JavaScript. Source vẫn chấp nhận integer JSON signed-int64 từ client cũ và chuẩn hóa cả hai dạng trước khi query. `"[]"` là hợp lệ. ID trùng, JSON không hợp lệ, dạng chuỗi không canonical hoặc integer ngoài signed int64 range bị từ chối. Giá trị integer không khớp UploadAsset được trả 404. Response assets giữ nguyên thứ tự ID đầu vào và serialize asset IDs thành decimal strings.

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
