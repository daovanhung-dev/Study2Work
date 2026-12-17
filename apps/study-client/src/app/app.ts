import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SowiAssistant } from './shared/sowi-assistant/sowi-assistant';

@Component({
  imports: [RouterOutlet, SowiAssistant],
  selector: 'study-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}
