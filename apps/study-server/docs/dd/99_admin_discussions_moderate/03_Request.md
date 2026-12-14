---
title: "Request"
order: 3
dd_id: "99"
api_name: "Điều chỉnh trạng thái kiểm duyệt discussion"
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "2. Request"
format: markdown
status: "IMPLEMENTED_LOCALLY_SCHEMA_UNAPPLIED"
---

> Implementation status: this sheet preserves its original workbook-derived design evidence. For current accepted behavior and local source status, follow [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md) and [PLAN_RESULT.md](./PLAN_RESULT.md); those decisions supersede conflicting pre-implementation text below.

# Request

## API endpoint

| Thuộc tính    | Giá trị                                              | Basis/status                                              |
| --------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| Method          | `PATCH`                                              | DIRECT — catalog                                         |
| URI             | `/api/v1/admin/discussions/{discussion_id}/moderate` | DIRECT — catalog                                         |
| Authentication  | Bearer JWT; role Admin                                 | DIRECT — catalog; Admin claims/guard `SOURCE_REQUIRED` |
| Request content | Body `{action:string!, reason:string!}`              | DIRECT — catalog                                         |
| Query           | Không khai báo                                       | DIRECT — catalog                                         |

## Request header

| Header            |   Required | Type                            | Purpose                    | Basis/status                                                       |
| ----------------- | ---------: | ------------------------------- | -------------------------- | ------------------------------------------------------------------ |
| `Authorization` |        Yes | `Bearer <JWT>`                | Xác thực principal Admin | DIRECT; Study Admin role/policy chưa có source                   |
| `Content-Type`  | Not stated | `application/json` in example | Encoding body example      | Convention/example only; not an additional catalog validation rule |

## Path parameters

| Name              | Required | Type  | Description                                    | Validation / unresolved                                                    |
| ----------------- | -------: | ----- | ---------------------------------------------- | -------------------------------------------------------------------------- |
| `discussion_id` |      Yes | int64 | Discussion được Admin chọn để moderation | Kiểu DIRECT; malformed/overflow mapping chưa được catalog nêu riêng |

## Query parameters

Không có query parameter trong catalog. Không nhận thêm `reason`, `severity`, `page`, `size` hoặc `action` dạng query. `reason` của API #99 là body field giải thích hành động moderation; #97 có query `reason` riêng để lọc report.

## Request body

| Field      | Required | Type   | Purpose                                | Validation / unresolved                                                              |
| ---------- | -------: | ------ | -------------------------------------- | ------------------------------------------------------------------------------------ |
| `action` |      Yes | string | Chọn quyết định moderation         | DIRECT field; tokens, casing, enum, transition và blank handling chưa được nêu |
| `reason` |      Yes | string | Lý do cho action moderation và audit | DIRECT field; taxonomy, trimming, length và blank handling chưa được nêu       |

AC-37 mô tả các ý nghĩa ẩn/khóa/cảnh báo. Token `hide`, `lock`, `warn` là ví dụ `DERIVED` để thảo luận; không phải giá trị được catalog duyệt. Không chuyển hành động “xóa” thành `action`; diagram gọi API #100 riêng.

## Ví dụ Request data

Ví dụ dưới đây minh họa shape theo contract. `hide` chỉ là giá trị `DERIVED` đại diện cho “ẩn”, chưa phải enum/token đã duyệt.

```http
PATCH /api/v1/admin/discussions/123/moderate
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "action": "hide",
  "reason": "Nội dung vi phạm chính sách đã được xác nhận"
}
```

Catalog chỉ cho phép khẳng định hai field bắt buộc dạng string. Không tự thêm quy tắc tối thiểu/tối đa, taxonomy, state precondition, field khác hoặc query.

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

| Hàng | Ô       | Giá trị nguồn                    | Công thức nguồn |
| ----: | -------- | ----------------------------------- | ------------------ |
|     2 | `B2`   | HTTP method                         |                    |
|     2 | `L2`   | GET/POST                            |                    |
|     3 | `B3`   | URI                                 |                    |
|     4 | `B4`   | Code ký tự                        |                    |
|     4 | `L4`   | UTF-8                               |                    |
|     6 | `B6`   | Request header                      |                    |
|     7 | `B7`   | Name                                |                    |
|     7 | `J7`   | Field name                          |                    |
|     7 | `V7`   | Giá trị                           |                    |
|     7 | `AK7`  | Giải thích                        |                    |
|     8 | `B8`   | Contents type                       |                    |
|     8 | `J8`   | Content-Type                        |                    |
|     8 | `V8`   | application/json                    |                    |
|     8 | `AK8`  | Thực hiện request bằng json data |                    |
|     9 | `B9`   | Basic authen                        |                    |
|     9 | `J9`   | Authorization                       |                    |
|     9 | `V9`   | Token                               |                    |
|    11 | `B11`  | Request data                        |                    |
|    12 | `B12`  | No                                  |                    |
|    12 | `C12`  | Key name                            |                    |
|    12 | `S12`  | Nội dung check                     |                    |
|    12 | `AK12` | Giải thích                        |                    |
|    13 | `S13`  | Bắt buộc                          |                    |
|    13 | `U13`  | Số ký tự                         |                    |
|    13 | `Y13`  | Loại ký tự                       |                    |
|    13 | `AB13` | Format                              |                    |
|    13 | `AH13` | Giá trị hợp lệ                  |                    |
|    14 | `C14`  | Logic                               |                    |
|    14 | `K14`  | Vật lý                            |                    |
|    14 | `U14`  | Tối thiểu                         |                    |
|    14 | `W14`  | Tối đa                            |                    |
|    15 | `B15`  | 1                                   |                    |
|    15 | `S15`  | ○                                  |                    |
|    15 | `U15`  | 1                                   |                    |
|    15 | `W15`  | 20                                  |                    |
|    15 | `Y15`  | halfsize                            |                    |
|    16 | `B16`  | 2                                   |                    |
|    16 | `S16`  | ○                                  |                    |
|    16 | `U16`  | 1                                   |                    |
|    16 | `W16`  | 8                                   |                    |
|    16 | `Y16`  | halfsize                            |                    |
|    16 | `AB16` | datetime                            |                    |
|    16 | `AE16` | yyyyMMdd                            |                    |
|    17 | `S17`  | ○                                  |                    |
|    17 | `U17`  | 1                                   |                    |
|    17 | `W17`  | 1                                   |                    |
|    17 | `Y17`  | halfsize                            |                    |
|    17 | `AB17` | numberic                            |                    |
|    17 | `AH17` | 2,3,4                               |                    |
|    18 | `S18`  | ○                                  |                    |
|    18 | `U18`  | 1                                   |                    |
|    18 | `Y18`  | fullsize                            |                    |
|    19 | `S19`  | ○                                  |                    |
|    19 | `U19`  | 1                                   |                    |
|    25 | `B25`  | Ví dụ về Request data            |                    |
|    26 | `L26`  | {                                   |                    |
|    27 | `M27`  | "tnorsh_pln_id" : "0000000001",     |                    |
|    28 | `M28`  | "yt_ymd":" 20201001",               |                    |
|    29 | `M29`  | "yt_hmi":" 0830",                   |                    |
|    30 | `M30`  | "excpt_id":" 001",                  |                    |
|    31 | `M31`  | "bik_desc":" 計画削除"              |                    |
|    32 | `L32`  | }                                   |                    |

</details>
