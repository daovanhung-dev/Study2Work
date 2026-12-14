import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD21_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#94",
    "#95",
    "#96"
  ],
  "sourceState": "data-backed",
  "sourceNote": "API #96 reads the aggregate Notification projection; only ID/title/content/channels/status/created_at are rendered. #94 updates title/content and #95 deletes only when the server confirms every delivery remains QUEUED. The client requires explicit delete acknowledgment and reconciles uncertain writes via #96. Recipient and per-channel progress remain unavailable."
};
