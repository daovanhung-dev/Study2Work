# SH-07 data access boundary

`SH07OperationService` calls API #18 (`GET /api/v1/operations/{operation_id}`)
for the approved notification-only slice (UUID owner-bound lookup, initial load
plus explicit manual refresh, no polling). Producers are ME-14 (`#63`) and
AD-20 (`#93`). Generic non-notification operation lifecycle/results (payment,
export) remain out of scope until their canonical contracts are approved.
