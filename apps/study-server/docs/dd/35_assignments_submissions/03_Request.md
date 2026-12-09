---
title: "Request"
order: 3
dd_id: "35"
api_name: "Tạo/nộp submission"
source_sheet: "1.Request"
status: "Draft — Needs Confirmation"
---

# Request

## API endpoint

| Thuộc tính | Giá trị |
|---|---|
| HTTP method | POST |
| URI | /api/v1/assignments/{assignment_id}/submissions |
| Character encoding | UTF-8 |
| Content-Type | application/json (draft convention; catalog does not specify a media type). |

## Request header

| No | Logical name | Field name | Required | Value/Format | Description | Data Mapping reference |
|---:|---|---|---:|---|---|---|
| 1 | Authorization | Authorization | Yes | Bearer JWT | API catalog requires Student authentication. | 05_Data_Mapping.md, step 0 |
| 2 | Content type | Content-Type | Yes (draft convention) | application/json | Candidate media type for the string body fields; exact media type is not stated in the catalog. | 05_Data_Mapping.md, step 1 |

> Shared API Guidelines require Idempotency-Key for retryable mutations. API #35 retryability and header contract are not defined; see OPEN_QUESTIONS.md. This DD does not add that header to the approved API #35 contract.

## Path parameters

| No | Logical name | Physical name | Type | Required | Min | Max | Format | Valid values | Default | Description | Data Mapping reference |
|---:|---|---|---|---:|---:|---:|---|---|---|---|---|
| 1 | Assignment ID | assignment_id | int64 | Yes | SOURCE_REQUIRED | SOURCE_REQUIRED | Integer | int64 | N/A | Assignment to receive the Student submission. Positive-range and parse-failure rules are not specified. | 05_Data_Mapping.md, step 1 |

## Query parameters

N/A — API catalog defines no query parameters.

## Request body

| No | Logical name | Physical name | Type | Required | Min | Max | Character type | Format | Valid values | Default | Description | Data Mapping reference |
|---:|---|---|---|---:|---:|---:|---|---|---|---|---|---|
| 1 | Submission text | text | string | Yes | SOURCE_REQUIRED | SOURCE_REQUIRED | Unicode text | SOURCE_REQUIRED | SOURCE_REQUIRED | N/A | Required by API catalog. Empty-string, trimming, length and content policy are not defined. | 05_Data_Mapping.md, step 1 |
| 2 | File references | file refs (catalog notation) | string | Yes | SOURCE_REQUIRED | SOURCE_REQUIRED | SOURCE_REQUIRED | SOURCE_REQUIRED | SOURCE_REQUIRED | N/A | Preserve file refs:string! from the catalog. Exact JSON property spelling, encoding, cardinality and API #34 UploadAsset reference format are unresolved. | 05_Data_Mapping.md, step 1 |

> Mỗi field nằm trên một row riêng. file refs is retained as catalog notation; this row does not normalize it to file_refs or select a wire representation.

## Ví dụ Request data

~~~http
POST /api/v1/assignments/1001/submissions
Authorization: Bearer <student-token>
Content-Type: application/json

{
  "text": "Illustrative submission text",
  "file refs": "<file-reference representation: SOURCE_REQUIRED>"
}
~~~

> The JSON is syntactically valid and preserves the catalog token. It does not establish that a JSON property containing a space is the final wire name or that file references are encoded as one string.

## Request summary

- assignment_id: int64, required path parameter.
- text: string, required.
- file refs: string, required catalog notation; wire key and representation SOURCE_REQUIRED.
- No request field for user_id is defined; actor identity comes from the Bearer principal.

## Current source reconciliation — 2026-12-07

The registered API #35 handler currently accepts `content` and optional `upload_id`; `upload_id` accepts a canonical positive decimal string or a legacy JSON integer and is normalized to an integer for the scoped database lookup. The handler does not accept the catalog's literal `text` and `file refs` fields. This source behavior is not confirmation of the unresolved catalog wire key or file-reference representation.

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
