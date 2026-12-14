import { Component, Input } from '@angular/core';

export type StudyIconName =
  | 'activity'
  | 'arrow'
  | 'arrow-left'
  | 'award'
  | 'bell'
  | 'book'
  | 'brand'
  | 'calendar'
  | 'chart'
  | 'chat'
  | 'check'
  | 'checklist'
  | 'chevron'
  | 'close'
  | 'dashboard'
  | 'database'
  | 'file'
  | 'filter'
  | 'home'
  | 'info'
  | 'layers'
  | 'lock'
  | 'logout'
  | 'mail'
  | 'menu'
  | 'person'
  | 'play'
  | 'refresh'
  | 'search'
  | 'server'
  | 'shield'
  | 'sparkle'
  | 'users';

@Component({
  selector: 'study-icon',
  styleUrl: './study-icon.css',
  templateUrl: './study-icon.html',
})
export class StudyIcon {
  @Input({ required: true }) name!: StudyIconName;
}
