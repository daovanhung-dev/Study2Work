import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PublicSiteLayout } from '../../../../shared/ui/public-site-layout';

@Component({
  imports: [PublicSiteLayout, RouterLink],
  selector: 'study-sh06-page',
  styleUrl: './sh06-page.css',
  templateUrl: './sh06-page.html',
})
export class SH06Page {}
