import { Component, Input } from '@angular/core';

import { PublicSiteLayout } from '../../../../shared/ui/public-site-layout';

@Component({
  imports: [PublicSiteLayout],
  selector: 'study-guest-site-layout',
  styleUrl: './guest-site-layout.css',
  templateUrl: './guest-site-layout.html',
})
export class GuestSiteLayout {
  @Input() showSearch = false;
  @Input() studentContext = false;
}
