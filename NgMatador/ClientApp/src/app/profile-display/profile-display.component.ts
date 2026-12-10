import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { ProfileService } from '../profile-modal/profile.service';
import { MatCard, MatCardHeader, MatCardAvatar, MatCardTitle, MatCardSubtitle, MatCardImage, MatCardContent, MatCardActions } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-profile-display',
    templateUrl: './profile-display.component.html',
    styleUrl: './profile-display.component.scss',
    imports: [MatCard, MatCardHeader, MatCardAvatar, MatCardTitle, MatCardSubtitle, MatCardImage, MatCardContent, MatCardActions, MatButton]
})
export class ProfileDisplayComponent {
    private profileService = inject(ProfileService);

    /** The current profile; the subscription is cleaned up automatically when the component is destroyed. */
    readonly profile = toSignal(this.profileService.getProfileValue().pipe(
        tap(() => console.log("Profile updated via observable!"))
    ));
}
