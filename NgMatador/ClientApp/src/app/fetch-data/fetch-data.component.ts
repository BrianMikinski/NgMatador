import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from '../base-url.token';

@Component({
    selector: 'app-fetch-data',
    templateUrl: './fetch-data.component.html'
})
export class FetchDataComponent {
  public readonly forecasts = signal<WeatherForecast[] | undefined>(undefined);

  constructor() {
    const http = inject(HttpClient);
    const baseUrl = inject(BASE_URL);

    http.get<WeatherForecast[]>(baseUrl + 'api/SampleData/WeatherForecasts').subscribe({
      next: result => this.forecasts.set(result),
      error: error => console.error(error)
    });
  }
}

interface WeatherForecast {
  dateFormatted: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}
