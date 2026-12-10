import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Profile } from '../profile-modal/Profile';
import { ProfileService } from '../profile-modal/profile.service';
import { ProfileDisplayComponent } from './profile-display.component';

describe('ProfileDisplayComponent', () => {
  let component: ProfileDisplayComponent;
  let fixture: ComponentFixture<ProfileDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileDisplayComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the profile once the service publishes one', async () => {
    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('Loading...');

    TestBed.inject(ProfileService).setProfile(new Profile('Ada', 'Lovelace', 'ada@example.com'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(element.textContent).not.toContain('Loading...');
    expect(element.textContent).toContain('Ada');
    expect(element.textContent).toContain('Lovelace');
  });
});
