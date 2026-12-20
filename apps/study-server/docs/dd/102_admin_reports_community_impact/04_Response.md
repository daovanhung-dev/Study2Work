---
title: "Response"
order: 4
dd_id: "102"
api_name: "Lấy dữ liệu tác động cộng đồng"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Response

## Route response declaration

| Thuộc tính | Giá trị |
|---|---|
| HTTP status khi route handler trả success | `200` |
| Response model | `GetCommunityImpactEnvelope` |
| Runtime response type | Xem return type và response helper tại source handler/module |

## Response model declarations

### `GetCommunityImpactEnvelope`

| Field | Type | Default/requiredness |
|---|---|---|
| `success` | `bool` | `required` |
| `businessCode` | `str` | `required` |
| `message` | `str` | `required` |
| `data` | `AdminCommunityImpactReport` | `required` |
| `meta` | `dict[str, Any]` | `required` |
| `traceId` | `str` | `required` |

### `AdminCommunityImpactReport`

| Field | Type | Default/requiredness |
|---|---|---|
| `period` | `AdminReportPeriod` | `required` |
| `metrics` | `list[AdminReportMetric]` | `required` |
| `series` | `list[AdminCommunityImpactDay]` | `Field(default_factory=list)` |
| `generated_at` | `datetime` | `required` |

### `AdminReportPeriod`

| Field | Type | Default/requiredness |
|---|---|---|
| `from_date` | `date` | `Field(alias='from')` |
| `to_date` | `date` | `Field(alias='to')` |

### `AdminReportMetric`

| Field | Type | Default/requiredness |
|---|---|---|
| `key` | `str` | `required` |
| `value` | `str` | `required` |
| `label` | `str` | `required` |

### `AdminCommunityImpactDay`

| Field | Type | Default/requiredness |
|---|---|---|
| `date` | `date` | `required` |
| `metrics` | `list[AdminReportMetric]` | `required` |

## Success payload expressions

| Source | Business code | `data` expression in source |
|---|---|---|
| `view.py:179` | `'DESIGN_RESOURCE_RETRIEVED'` | `report.model_dump(mode='json', by_alias=True)` |

> A variable expression is recorded as written in source; its value is owned by the referenced view/query function.

## Response branches hiện diện trong module

| Helper | HTTP status literal | Business code literal |
|---|---|---|
| `success_response` | Không trích xuất literal trực tiếp | `DESIGN_RESOURCE_RETRIEVED` |
| `error_response` | `422`, `500` | `DESIGN_VALIDATION_ERROR`, `DESIGN_INTERNAL_ERROR` |

> Danh sách literal là static extraction từ module trực tiếp; helper được gọi gián tiếp có thể định nghĩa nhánh khác.
