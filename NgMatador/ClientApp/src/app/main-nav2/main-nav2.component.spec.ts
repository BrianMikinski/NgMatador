import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MainNav2Component } from './main-nav2.component';

describe('MainNav2Component', () => {
  let component: MainNav2Component;
  let fixture: ComponentFixture<MainNav2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainNav2Component],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(MainNav2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
