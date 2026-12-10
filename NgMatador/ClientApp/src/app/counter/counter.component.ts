import { Component, signal } from '@angular/core';

@Component({
    selector: 'app-counter-component',
    templateUrl: './counter.component.html'
})
export class CounterComponent {
  public readonly currentCount = signal(0);

  public incrementCounter() {
    this.currentCount.update(count => count + 1);
  }
}
