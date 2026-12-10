import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Profile } from '../profile-modal/Profile';
import { ProfileComponent } from '../profile-modal/profile-modal.component';
import { ProfileService } from '../profile-modal/profile.service';
import { MatSidenavContainer, MatSidenav, MatSidenavContent } from '@angular/material/sidenav';
import { MatToolbar } from '@angular/material/toolbar';
import { MatNavList, MatListItem } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconButton, MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-main-nav2',
    templateUrl: './main-nav2.component.html',
    styleUrls: ['./main-nav2.component.css'],
    imports: [MatSidenavContainer, MatSidenav, MatToolbar, MatNavList, MatListItem, RouterLink, RouterLinkActive, MatSidenavContent, MatIconButton, MatIcon, MatButton, AsyncPipe]
})
export class MainNav2Component implements OnInit {
    private breakpointObserver = inject(BreakpointObserver);
    private profileService = inject(ProfileService);
    private profileDialog = inject(MatDialog);

    isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
        .pipe(
            map(result => result.matches)
    );

    profile$: Observable<Profile> | undefined;

    ngOnInit(): void {
        this.profileService.getProfileHttp();
    }

    showProfileDialog() {

        const profileDialogRef = this.profileDialog.open<ProfileComponent, Profile>(ProfileComponent, {});

        profileDialogRef.afterClosed().subscribe( () => {
            this.profile$ = this.profileService.getProfileValue();
        })
    }
}
