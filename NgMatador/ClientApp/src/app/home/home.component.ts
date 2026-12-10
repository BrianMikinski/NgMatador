import { Component } from '@angular/core';
import { ProfileDisplayComponent } from '../profile-display/profile-display.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    imports: [ProfileDisplayComponent]
})
export class HomeComponent {
}
