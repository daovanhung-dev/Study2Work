---
title: "Response"
order: 4
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "2.Response"
format: markdown
dd_id: "37"
api_name: "Lấy tiến độ chi tiết course"
status: "Draft — Needs Confirmation"
---

# Response

## Format

| Thuộc tính | Giá trị |
|---|---|
| Format | JSON |
| Character encoding | UTF-8 |
| Content-Type | application/json |
| HTTP status | 200 |
| Contract type | `ApiEnvelope<CourseProgress>` theo API catalog; current local source implements this Draft contract. |

## Response fields

| No | Path | Logical name | Physical name | Type | Nullable | Source table | Source column | Source step | Transform | Null/empty/omit rule | Remarks |
|---:|---|---|---|---|---:|---|---|---|---|---|---|
| 1 | success | Success | success | boolean | No | N/A | N/A | 4.1 | Theo ApiEnvelope<T>. | N/A | Field từ contract envelope. |
| 2 | businessCode | Business code | businessCode | string | No | N/A | N/A | 4.1 | DESIGN_RESOURCE_RETRIEVED khi thành công. | N/A | Field từ catalog/guideline. |
| 3 | message | Message | message | string | No | N/A | N/A | 4.1 | Theo ApiEnvelope<T>. | N/A | Nội dung cụ thể chưa được chốt cho endpoint. |
| 4 | data | Course progress | data | CourseProgress | No | Derived aggregate | N/A | 4.1 | Course-level aggregate from the authenticated Student's eligible content. | N/A | Task-local resolution of AC-18; owner confirmation pending. |
| 5 | meta | Metadata | meta | object | No | N/A | N/A | 4.1 | Theo ApiEnvelope<T>. | Có thể dùng object rỗng nếu không có metadata; endpoint rule chưa nêu. | N/A |
| 6 | traceId | Trace ID | traceId | uuid | No | N/A | N/A | 4.1 | Theo ApiEnvelope<T>/guideline. | N/A | Trace ID của request theo policy chung. |
| 7 | data.course_id | Course ID | course_id | int64 decimal-string | No | courses | id | 4.1 | Serialize the internal int64 as base-10 JSON string. | N/A | Preserves exact int64 in JavaScript. |
| 8 | data.completed_lessons | Completed lessons | completed_lessons | int64 | No | lessons + lesson_progress | id/status/completed_at | 4.1 | Count each PUBLISHED lesson once when an owned row is COMPLETED or has completed_at. | 0 when none. | DERIVED. |
| 9 | data.total_lessons | Eligible lessons | total_lessons | int64 | No | lessons | id/status | 4.1 | Count PUBLISHED lessons in the course. | 0 when none. | Mirrors current #37 source predicate. |
| 10 | data.completed_quizzes | Completed quizzes | completed_quizzes | int64 | No | quizzes + quiz_attempts | id/status | 4.1 | Count each PUBLISHED quiz once when the Student has any GRADED attempt. | 0 when none. | DERIVED; ignores duplicate attempts. |
| 11 | data.total_quizzes | Eligible quizzes | total_quizzes | int64 | No | quizzes | id/status | 4.1 | Count PUBLISHED quizzes in the course. | 0 when none. | DERIVED. |
| 12 | data.completed_assignments | Submitted assignments | completed_assignments | int64 | No | assignments + assignment_submissions | id/status | 4.1 | Count each assignment once when the Student has any SUBMITTED submission. | 0 when none. | DERIVED; candidate assignments table has no publication status. |
| 13 | data.total_assignments | Eligible assignments | total_assignments | int64 | No | assignments | id/course_id | 4.1 | Count all assignments for the course. | 0 when none. | DERIVED because checked-in assignment DDL has no publication status. |
| 14 | data.progress_percent | Overall completion | progress_percent | int32 | No | Derived aggregate | N/A | 4.1 | Floor((completed lessons + quizzes + assignments) × 100 / all eligible items); 0 when denominator is 0. | 0–100. | Equal item weighting is DERIVED. |
| 15 | data.has_content | Has eligible content | has_content | boolean | No | Derived aggregate | N/A | 4.1 | True when total lesson + quiz + assignment count is greater than 0. | false when all counts are 0. | DERIVED. |

## Ví dụ thành công

Đây là ví dụ theo `ApiEnvelope<CourseProgress>` hiện được catalog khai báo; aggregate rules remain DERIVED and need owner confirmation.

```json
{
  "success": true,
  "businessCode": "DESIGN_RESOURCE_RETRIEVED",
  "message": "Resource retrieved",
  "data": {
    "course_id": "9223372036854775807",
    "completed_lessons": 2,
    "total_lessons": 5,
    "completed_quizzes": 1,
    "total_quizzes": 3,
    "completed_assignments": 1,
    "total_assignments": 2,
    "progress_percent": 40,
    "has_content": true
  },
  "meta": {},
  "traceId": "00000000-0000-4000-8000-000000000037"
}
```

## Ví dụ lỗi

Ví dụ lỗi 404 theo ApiEnvelope/guideline; điều kiện nghiệp vụ cụ thể dẫn tới 404 còn mở trong [OPEN_QUESTIONS.md](./OPEN_QUESTIONS.md).

```json
{
  "success": false,
  "businessCode": "DESIGN_RESOURCE_NOT_FOUND",
  "message": "Resource not found",
  "data": null,
  "meta": {},
  "traceId": "00000000-0000-4000-8000-000000000037"
}
```

## Task-local contract resolution

- API catalog and current source use `ApiEnvelope<CourseProgress>`; UserProfile is not returned by this endpoint.
- The progress DTO fields and category rules above are DERIVED from AC-18 and checked-in candidate tables; owner approval/live schema remain unverified.
- A course with an ACTIVE enrollment and no eligible content returns HTTP 200 with zero counts, `progress_percent: 0`, and `has_content: false`.

---
---
## Phụ lục đối chiếu nguồn Excel
- Workbook nguồn: `DD_API_Template(1).xlsx`
- Sheet nguồn: `2.Response`
- Dimension: `A2:BR45`
- Trạng thái: `visible`
- Số ô có dữ liệu/công thức: `52`
- Số vùng merge: `15`

<details>
<summary>Danh sách vùng merge</summary>

- `B14:C15`
- `B16:C16`
- `B21:C21`
- `B22:BA22`
- `B23:C23`
- `B24:C24`
- `D14:S14`
- `T14:AK14`
- `AL14:BA15`
- `B20:C20`
- `B17:C17`
- `B18:C18`
- `T18:AB18`
- `AC18:AK18`
- `B19:BA19`

</details>

<details>
<summary>Bản ghi từng ô có dữ liệu hoặc công thức</summary>

| Hàng | Ô | Giá trị nguồn | Công thức nguồn |
|---:|---|---|---|
| 2 | `B2` | Giải thích |  |
| 4 | `C4` | Giá trị trả về khi call API |  |
| 9 | `B9` | Format |  |
| 9 | `L9` | JSON |  |
| 10 | `B10` | Code ký tự |  |
| 10 | `L10` | UTF-8 |  |
| 11 | `B11` | Content-Type |  |
| 11 | `L11` | application/json |  |
| 14 | `B14` | No |  |
| 14 | `D14` | Response item name |  |
| 14 | `T14` | Refer DB |  |
| 14 | `AL14` | Remarks |  |
| 15 | `D15` | Tên logic |  |
| 15 | `L15` | Tên vật lý |  |
| 15 | `T15` | Table nguồn get |  |
| 15 | `AC15` | Field nguồn get |  |
| 16 | `B16` | 1 |  |
| 16 | `D16` | HTTP Status |  |
| 16 | `L16` | HTTPStatus |  |
| 16 | `AL16` | Thành công: 200/ Phát sinh lỗi: 500/ Validate lỗi: 400 |  |
| 17 | `B17` | 2 |  |
| 17 | `D17` | Status |  |
| 17 | `L17` | status |  |
| 17 | `AL17` | Thành công: 1/phát sinh error: 2 |  |
| 18 | `B18` | 3 |  |
| 18 | `D18` | Nội dung response |  |
| 18 | `L18` | response |  |
| 19 | `B19` | Trường hợp thành công |  |
| 20 | `B20` | 3.1 |  |
| 21 | `B21` | 3.2 |  |
| 22 | `B22` | Các trường hợp lỗi của API |  |
| 23 | `B23` | 3.1 |  |
| 23 | `D23` | Error code |  |
| 23 | `M23` | error_code |  |
| 24 | `B24` | 3.2 |  |
| 24 | `D24` | Error Message id |  |
| 24 | `M24` | error_message_id |  |
| 26 | `B26` | Ví dụ |  |
| 27 | `M27` | Trường hợp thành công |  |
| 28 | `N28` | { |  |
| 29 | `O29` |   "status": 1, |  |
| 30 | `O30` |   "response":{ |  |
| 33 | `O33` | } |  |
| 34 | `N34` | } |  |
| 36 | `M36` | Trường hợp lỗi |  |
| 37 | `N37` | { |  |
| 38 | `O38` | "status" : 2 , |  |
| 39 | `O39` | "response" : {  |  |
| 40 | `P40` | "error_code" : "9999", |  |
| 41 | `P41` | "error_message_id" : "DLG000000" |  |
| 42 | `O42` |  } |  |
| 43 | `N43` |  } |  |

</details>
