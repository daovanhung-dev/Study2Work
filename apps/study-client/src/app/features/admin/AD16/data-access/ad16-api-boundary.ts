import type { AdminScreenApiBoundary } from '../../../../shared/ui/admin-screen.model';

export const AD16_API_BOUNDARY: AdminScreenApiBoundary = {
  "apiReferences": [
    "#73",
    "#88",
    "#89",
    "#112"
  ],
  "sourceState": "data-backed",
  "sourceNote": "Create mode reads courses from #73 and sends the #88 outer string body. Edit mode loads ordered question/choice data with correct-answer flags from local #112, then submits the same full-replacement body to #89. This request composition is user-authorized DERIVED from current Study source; API DD owner approval remains open."
};
