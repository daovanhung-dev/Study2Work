---
title: "Request"
order: 3
dd_id: "034"
api_name: "Upload file"
status: "Published"
source_status: "VERIFIED"
format: markdown
---

# Request

## Route signature

### `upload_file` — `POST /api/v1/uploads`

```python
def upload_file(request: Request, file: UploadFile = upload_file_part_dependency, purpose: UploadPurpose = upload_purpose_form_dependency, course_id: int | None = upload_course_id_form_dependency, authorization: str | None = Header(default=None, alias='Authorization'), db: Session = db_dependency, provider: UploadStorageProvider = upload_storage_provider_dependency)
```

## Pydantic/source models

Các khai báo dưới đây được trích từ `models.py` trong module hiện hành, gồm kiểu và default/requiredness khai báo trong source.

*Không có khai báo model có field trong `models.py` của module này.*

## Ghi chú request

- Route signature và request models trong source là căn cứ cho path/query/header/body. FastAPI dependencies được giữ nguyên như source.
- Không thêm field, requiredness hoặc validation không có trong module/router hiện tại.
- Với source status `VERIFIED`, xem [Overview](./02_Overview.md) để biết giới hạn triển khai.
