import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeriodicElementsComponent } from './periodic-elements.component';

describe('PeriodicElementsComponent', () => {
  let component: PeriodicElementsComponent;
  let fixture: ComponentFixture<PeriodicElementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeriodicElementsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(PeriodicElementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });

  it('should render the elements in the table', () => {
    const rows = fixture.nativeElement.querySelectorAll('tr.mat-mdc-row');
    expect(rows.length).toBe(20);
    expect(rows[0].textContent).toContain('Hydrogen');
  });
});
