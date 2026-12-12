# SH-07 model boundary

`sh07-operation.models.ts` defines `SH07NotificationOperation`, `isOperationUuid`,
and `parseSH07Operation` strictly for the approved notification-only API #18
projection (`QUEUED` | `SENT` | `FAILED`). Generic payment/export operation
result models remain out of scope until approved.
