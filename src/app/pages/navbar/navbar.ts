import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [ RouterLink, RouterLinkActive ],
  templateUrl: './navbar.html',
  styles: `
    nav {
      display: flex;
      gap: 1rem;
      justify-content: center;
      align-items: center;
    }
    .active {
      font-weight: bold;
      color: #341162;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {}
