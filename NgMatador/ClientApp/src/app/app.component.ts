import { Component } from '@angular/core';
import { MainNav2Component } from './main-nav2/main-nav2.component';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [MainNav2Component, RouterOutlet]
})
export class AppComponent {
  title = 'app';
}
