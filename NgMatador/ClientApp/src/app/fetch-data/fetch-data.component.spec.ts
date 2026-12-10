import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BASE_URL } from '../base-url.token';
import { FetchDataComponent } from './fetch-data.component';

describe('FetchDataComponent', () => {
  let fixture: ComponentFixture<FetchDataComponent>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FetchDataComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: BASE_URL, useValue: 'http://test/' }
      ]
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(FetchDataComponent);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => httpTesting.verify());

  it('should show a loading message, then the forecasts once they arrive', async () => {
    const element: HTMLElement = fixture.nativeElement;
    expect(element.textContent).toContain('Loading...');

    httpTesting.expectOne('http://test/api/SampleData/WeatherForecasts').flush([
      { dateFormatted: '1/1/2027', temperatureC: 20, temperatureF: 68, summary: 'Mild' },
      { dateFormatted: '1/2/2027', temperatureC: -5, temperatureF: 23, summary: 'Freezing' }
    ]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(element.textContent).not.toContain('Loading...');
    expect(element.querySelectorAll('tbody tr').length).toBe(2);
    expect(element.querySelector('tbody')?.textContent).toContain('Freezing');
  });
});
