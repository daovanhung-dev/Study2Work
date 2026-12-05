---
title: "Error"
order: 6
dd_id: "101"
api_name: "Lấy KPI tổng quan"
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "4.Error"
format: markdown
status: "Draft — Needs Confirmation"
---

# Error

## Giải thích

API catalog #101 defines 401/403/500. Current local source also returns 422 for invalid/reversed dates; that additional mapping is not in the catalog.

## Error cases

| No | Category | Verify check | Item | Condition | HTTP status | Error code | Error message ID | Data Mapping reference | Rollback | Remarks |
|---:|---|---|---|---|---:|---|---|---|---|---|
| 1 | Authentication | N/A | Bearer JWT | Thiếu hoặc token không hợp lệ theo auth policy | 401 | `DESIGN_AUTHENTICATION_REQUIRED` | Chưa nêu | Bước 0 | N/A | Catalog status/code; current source uses shared auth guard |
| 2 | Authorization | N/A | Admin role / report permission | Role không phải `ADMIN` | 403 | `DESIGN_ACCESS_DENIED` | Chưa nêu | Bước 0 | N/A | Shared `ADMIN` guard is source-wired; separate report permission is unresolved |
| 3 | System error | N/A | Aggregate source/query | Lỗi nội bộ khi đọc hoặc tổng hợp dữ liệu | 500 | `DESIGN_INTERNAL_ERROR` | Chưa nêu | Bước 2–5 | Read-only; rollback on query/mapping failure | Local source behavior; catalog status/code |
| 4 | Input validation | Invalid calendar date / reversed range | `from`, `to` | Date parse failure or `from > to` | 422 | `DESIGN_VALIDATION_ERROR` | N/A | Date normalization | N/A — no query is run | Current local source behavior; not listed in catalog |

## Input conditions chưa có mapping

- Catalog #101 does not define an error row for invalid calendar dates or `from > to`; current local source returns 422 `DESIGN_VALIDATION_ERROR` for both.
- The local 422 mapping is a source fact, not an approved catalog addition; the contract owner must confirm whether it is accepted.
- Giá trị metric rỗng đề xuất trả 0 trong success response; đây không phải error case.

## Error response convention

The current route uses shared `error_response`/`success_response`; focused tests verify local envelope behavior. Live runtime/deployment remains unverified.
---
## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `4.Error`
- Dimension: `A1:BR13`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `30`
- Số vùng merge: `10`

<details>
<summary>Danh sách vùng merge</summary>

- `C10:F10`
- `G10:I10`
- `J10:N10`
- `O10:X10`
- `Y10:AA10`
- `G11:I11`
- `G12:I12`
- `G13:I13`
- `AB10:AF10`
- `AG10:BA10`

</details>

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 2 | `B2` | Giải thích |  |
| 4 | `C4` | Các trường hợp lỗi của API |  |
| 10 | `B10` | № |  |
| 10 | `C10` | Category |  |
| 10 | `G10` | Verify check |  |
| 10 | `J10` | Tên item |  |
| 10 | `O10` | Nội dung check |  |
| 10 | `Y10` | Error code |  |
| 10 | `AB10` | Error message ID |  |
| 10 | `AG10` | Remarks |  |
| 11 | `B11` | 1 |  |
| 11 | `C11` | system error |  |
| 11 | `G11` | - |  |
| 11 | `J11` | - |  |
| 11 | `O11` | Trường hợp lỗi truy cập DB |  |
| 11 | `Y11` | 9999 |  |
| 11 | `AB11` | DLG000000 |  |
| 12 | `B12` | 2 |  |
| 12 | `C12` | Check quyền |  |
| 12 | `G12` | - |  |
| 12 | `O12` | Trường hợp không có thông tin quyền tương ứng với user_id trong token |  |
| 12 | `Y12` | 1000 |  |
| 12 | `AB12` | STOCKERR1 |  |
| 12 | `AG12` | Trường hợp số record get được từ xử lý 0. của sheet [3.Data mapping] = 0 |  |
| 13 | `B13` | 3 |  |
| 13 | `C13` | check tồn tại |  |
| 13 | `G13` | 〇 |  |
| 13 | `O13` | Trường hợp không có thông tin parameter trong request data |  |
| 13 | `Y13` | 1001 |  |
| 13 | `AB13` | DLG000093 |  |

</details>
