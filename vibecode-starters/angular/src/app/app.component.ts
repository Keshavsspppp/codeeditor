import { Component } from "@angular/core";

@Component({
  selector: "app-root",
  standalone: true,
  template: `
    <div class="app">
      <h1>Angular Starter</h1>
      <button (click)="count = count + 1">count is {{ count }}</button>
      <p>Edit <code>src/app/app.component.ts</code> to get started.</p>
    </div>
  `,
  styles: [
    `
      .app {
        text-align: center;
        margin-top: 4rem;
      }
      button {
        padding: 0.5rem 1rem;
        font-size: 1rem;
        cursor: pointer;
      }
    `,
  ],
})
export class AppComponent {
  count = 0;
}
