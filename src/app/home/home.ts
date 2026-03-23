import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private router: Router) {}

  startLernmodus() {
    this.router.navigate(['/questions', 1], { queryParams: { modus: 'lern' } });
  }

  startPruefmodus() {
    this.router.navigate(['/questions', 1], { queryParams: { modus: 'pruef' } });
  }

  fragenListe() {
    this.router.navigate(['/questions']);
  }
}