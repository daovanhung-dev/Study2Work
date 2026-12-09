---
title: "Response"
order: 4
source_workbook: "DD_API_Template(1).xlsx"
source_sheet: "2.Response"
format: markdown
---

# Response

## Format

| Thuộc tính | Giá trị |
|---|---|
| Format | JSON |
| Character encoding | UTF-8 |
| Content-Type | application/json |

## Response fields

| No | Path | Logical name | Physical name | Type | Nullable | Source table | Source column | Source step | Transform | Null/empty/omit rule | Remarks |
|---:|---|---|---|---|---|---|---|---|---|---|---|
| 1 | HTTPStatus | HTTP Status | HTTPStatus | integer | No | N/A | N/A | 4.1/4.2/4.3/4.4 | Fixed by branch: 200/401/403/422/500 | N/A | Protocol status from catalog. |
| 2 | success | Success flag | success | boolean | No | N/A | N/A | 4.1/4.2/4.3/4.4 | true on success; false on error | N/A | ApiEnvelope<T> field. |
| 3 | businessCode | Business code | businessCode | string | No | N/A | N/A | 4.1/4.2/4.3/4.4 | Fixed by branch | N/A | Exact design codes are listed below. |
| 4 | message | Message | message | string | No | N/A | N/A | 4.1/4.2/4.3/4.4 | Branch message | Exact text not specified | Do not treat sample text as message catalog. |
| 5 | data | Course page | data | `Page<CourseSummary>` | No on success | enrollments + courses | N/A | 4.1 | `items` + `pagination` per current catalog; no progress fields. | Empty result is an empty `items` array in current source. | Task-local resolution of the former UserProfile/course-list mismatch. |
| 5.1 | data.items | Course summaries | items | `CourseSummary[]` | No | enrollments + courses | Query projection | 4.1 | Map each returned course row to `CourseSummary`. | Empty array when no row matches. | AC-13 merges progress separately at the client via API #21. |
| 5.2 | data.items[].course_id | Course ID | course_id | int64 | No | courses | id | 4.1 | Direct projection from `courses.id`. | N/A | Current API #20 client/server models use number. |
| 5.3 | data.items[].name | Course name | name | string | No | courses | name | 4.1 | Direct projection. | N/A | Required course-list field. |
| 5.4 | data.items[].description | Description | description | string | Optional | courses | description | 4.1 | Direct projection. | Null/omit behavior follows current model. | N/A |
| 5.5 | data.items[].thumbnail_url | Thumbnail URL | thumbnail_url | uri | Optional | courses | thumbnail_url | 4.1 | Direct projection. | Null/omit behavior follows current model. | N/A |
| 5.6 | data.items[].price | Price | price | decimal-string | Optional | courses | price | 4.1 | Decimal serialized as JSON string by the response envelope. | Null/omit behavior follows current model. | N/A |
| 5.7 | data.items[].course_status | Course status | course_status | CourseStatus | Optional | courses | status | 4.1 | Direct projection. | Null/omit behavior follows current model. | N/A |
| 5.8 | data.items[].enrollment_status | Enrollment status | enrollment_status | string | No | enrollments | status | 4.1 | Direct projection. | N/A | Current status filter targets enrollment status. |
| 5.9 | data.items[].enrolled_at | Enrollment time | enrolled_at | date-time | No | enrollments | enrolled_at | 4.1 | ISO-8601 response serialization. | N/A | N/A |
| 5.10 | data.pagination | Page metadata | pagination | `PageMeta` | No | Derived from query | N/A | 4.1 | page, size, total, total_pages. | Current source returns total_pages 0 when total is 0. | Page size/order policy remains Draft. |
| 6 | meta | Envelope metadata | meta | object | No | N/A | N/A | 4.1/4.2/4.3/4.4 | ApiEnvelope metadata | Object content unspecified | Page metadata is nested under `data.pagination`. |
| 7 | traceId | Trace ID | traceId | uuid | No | N/A | N/A | 4.1/4.2/4.3/4.4 | ApiEnvelope trace ID | Required by shared schema | Local source returns traceId; deployment is unverified. |

## Business code by status

| HTTP status | Business code | Contract meaning |
|---:|---|---|
| 200 | DESIGN_RESOURCE_RETRIEVED | Retrieved resource |
| 401 | DESIGN_AUTHENTICATION_REQUIRED | Bearer JWT is missing or invalid |
| 403 | DESIGN_ACCESS_DENIED | Role/access denied |
| 422 | DESIGN_VALIDATION_ERROR | Request validation error |
| 500 | DESIGN_INTERNAL_ERROR | Internal error |

## Ví dụ thành công — HTTP 200

~~~json
{
  "success": true,
  "businessCode": "DESIGN_RESOURCE_RETRIEVED",
  "message": "Message text is not specified by the contract.",
  "data": {
    "items": [
      {
        "course_id": 101,
        "name": "Course example",
        "description": "Example description",
        "thumbnail_url": "https://example.test/course.png",
        "price": "199.00",
        "course_status": "PUBLISHED",
        "enrollment_status": "ACTIVE",
        "enrolled_at": "2026-09-20T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "size": 20,
      "total": 1,
      "total_pages": 1
    }
  },
  "meta": {},
  "traceId": "00000000-0000-0000-0000-000000000001"
}
~~~

> Example values are illustrative and do not define the API #20 default page size or status enum. The response shape follows the current `Page<CourseSummary>` catalog; message text is a placeholder, not an approved message.

## Ví dụ lỗi — HTTP 401

~~~json
{
  "success": false,
  "businessCode": "DESIGN_AUTHENTICATION_REQUIRED",
  "message": "Message text is not specified by the contract.",
  "data": {},
  "meta": {},
  "traceId": "00000000-0000-0000-0000-000000000002"
}
~~~

> Ví dụ minh họa envelope hiện hành; contract không chốt message text hoặc error metadata cụ thể.

---
## Phụ lục đối chiếu template Markdown

- Template: [04_Response.md](../../../../../.agents/skills/create_dd_api/docs/dd/DD_API_Template_MD/04_Response.md).
- Sheet nguồn: 2.Response.
