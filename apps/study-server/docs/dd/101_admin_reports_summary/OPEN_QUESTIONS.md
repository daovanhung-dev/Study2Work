# OPEN_QUESTIONS — Study API #101

**Status:** Draft — Needs Confirmation
**Endpoint:** `GET /api/v1/admin/reports/summary`

## Q-101-01 — KPI set, key, label and formula

**Evidence:** AC-38 only requires aggregate KPI summary. Current local source returns four counts from users, courses, enrollments and discussions with fixed keys/labels; `ImpactMetric[]` and the catalog still do not define their meaning.

**Impact:** Dashboard không thể dựa vào tên, đơn vị, semantics hay công thức ổn định.

**Decision needed:** Phê duyệt metric keys, labels, định nghĩa population, công thức, đơn vị và thứ tự hiển thị. Bốn row counts trong DD là `DERIVED` proposal.

## Q-101-02 — Effective date range and defaults

**Evidence:** Query `from?:date`, `to?:date` are optional and response `Report.period` requires both. Current local source implements inclusive bounds, a 30-day `Asia/Ho_Chi_Minh` default, and one-sided bound rules; those rules remain `DERIVED`, not approved.

**Impact:** Chưa xác định period trả về khi thiếu một hoặc cả hai query bound.

**Decision needed:** Chốt default window và semantics inclusive/exclusive. Rolling 30 ngày trong DD chỉ là `DERIVED` proposal.

## Q-101-03 — Invalid range and date error mapping

**Evidence:** Catalog #101 lists only 401/403/500. Current local source returns 422 `DESIGN_VALIDATION_ERROR` for invalid calendar dates and `from > to`; the catalog has no matching error declaration.

**Impact:** Không thể xác định response được duyệt cho ngày sai định dạng hoặc range đảo ngược.

**Decision needed:** Xác nhận parser, timezone/calendar boundary, invalid-range behavior và mapping theo business code hiện có; không tự thêm error code.

## Q-101-04 — Legacy aggregate versus pilot snapshot

**Evidence:** Current local #101 source executes four independent counts over `users.created_at`, `courses.created_at`, `enrollments.enrolled_at` and `discussions.created_at`. Legacy DDL has candidate timestamps but no report relation; pilot `report_snapshots` has no approved API mapping. Live schema remains unverified.

**Impact:** Chưa chọn được nguồn query executable hoặc chứng minh những bảng nào hiện có trong live DB.

**Decision needed:** Chọn live aggregate source hay snapshot; nếu snapshot, chỉ định report code, schema JSON, writer/freshness, retention, watermark và API mapping.

## Q-101-05 — Population and filters per candidate metric

**Evidence:** Current local queries apply no role/status/root filters and count each enrollment/discussion row. Existing timestamp columns do not establish approved user role, course/enrollment status, uniqueness or discussion scope.

**Impact:** Các count có thể trả nghĩa khác nhau dù dùng cùng kỳ thời gian.

**Decision needed:** Chốt population và predicate cho từng metric; các query không lọc status/role/root hiện chỉ là `DERIVED` proposal.

## Q-101-06 — Admin/report authorization

**Evidence:** Catalog requires an Admin Bearer JWT. Current local #101 calls the shared `validate_current_user_request(..., role="ADMIN")` guard before date parsing/querying; no separate report-permission policy is established.

**Impact:** The Admin role is currently guarded in source, but the approved issuer/claim semantics and dedicated report permission remain unresolved.

**Decision needed:** Xác nhận issuer/claim semantics, role mapping, dedicated report permission and principal identity. Treat the shared `ADMIN` guard as current local source behavior, not proof of a separately approved analytics permission.

## Q-101-07 — `generated_at` and consistency

**Evidence:** `Report.generated_at` is date-time. Current local source sets it with `datetime.now(UTC)`; catalog/diagram still do not define clock approval or consistency across the four independent queries.

**Impact:** Client không biết thời điểm dữ liệu và các metric có cùng read snapshot hay không.

**Decision needed:** Confirm clock/timezone and read consistency, and whether metrics are direct aggregates or snapshots. Current UTC assembly time is a source fact but remains `DERIVED` policy.

## Q-101-08 — Empty metric behavior and numeric bounds

**Evidence:** `ImpactMetric.value` is decimal-string. Current local source serializes each `COUNT(*)` result to a decimal string and returns `"0"` for empty counts; the catalog does not approve empty behavior, count range or overflow policy.

**Impact:** Không rõ trả metric value `"0"`, bỏ metric, hay coi metric unavailable; downstream formatting chưa có giới hạn.

**Decision needed:** Phê duyệt zero/missing semantics, numeric range và serialization expectations.

## Q-101-09 — Cross-API AC-38 contract consistency

**Evidence:** #102 khai báo date query kiểu string, khác #101 kiểu date. #103 endpoint row nêu `ApiEnvelope<Report>` với HTTP 202, còn operation-tracking paragraph nói export trả `Operation`.

**Impact:** Chưa chắc cùng date semantics và export response model khi kết hợp dashboard, community metrics và async export.

**Decision needed:** Contract owner xác nhận date semantics, response model và producer/poll contract; không tự sửa catalog.

**Historical macro-review checkpoint (2026-10-24; predates the local #101 route/view implementation):**
