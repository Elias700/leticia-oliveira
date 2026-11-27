import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CursorComponent } from './shared/cursor/cursor.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HeaderComponent } from './shared/header/header.component';
import { WhatsappFabComponent } from './shared/whatsapp-fab/whatsapp-fab.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappFabComponent, CursorComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#conteudo" (click)="skip($event, main)">Pular para o conteúdo</a>
    <app-header />
    <main #main id="conteudo" tabindex="-1">
      <router-outlet />
    </main>
    <!-- fora da primeira dobra: renderizados no HTML, hidratados no tempo ocioso (menos TBT) -->
    @defer (hydrate on idle) {
      <app-footer />
    }
    @defer (hydrate on idle) {
      <app-whatsapp-fab />
      <app-cursor />
    }
  `,
  styles: `
    main:focus {
      outline: none;
    }
  `,
})
export class App {
  protected skip(event: MouseEvent, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
  }
}
