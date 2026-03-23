import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Frage } from '../frage';
import { FragenService } from '../fragen';

@Component({
  selector: 'app-question-detail',
  imports: [],
  templateUrl: './question-detail.html',
  styleUrl: './question-detail.css'
})
export class QuestionDetailComponent implements OnInit {
  frage: Frage | undefined;
  alleFragen: Frage[] = [];
  aktuellerIndex: number = 0;
  ausgewaehlteAntworten: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fragenService: FragenService
  ) {}

  ngOnInit(): void {
    this.alleFragen = this.fragenService.getFragen();
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.aktuellerIndex = this.alleFragen.findIndex(f => f.id === id);
      this.frage = this.alleFragen[this.aktuellerIndex];
      this.ausgewaehlteAntworten = [];
    });
  }

  naechsteFrage(): void {
    if (this.aktuellerIndex < this.alleFragen.length - 1) {
      const naechsteId = this.alleFragen[this.aktuellerIndex + 1].id;
      this.router.navigate(['/questions', naechsteId]);
    }
  }

  vorherigeFrage(): void {
    if (this.aktuellerIndex > 0) {
      const vorherigeId = this.alleFragen[this.aktuellerIndex - 1].id;
      this.router.navigate(['/questions', vorherigeId]);
    }
  }

  ersteFrage(): void {
    this.router.navigate(['/questions', this.alleFragen[0].id]);
  }

  letzteFrage(): void {
    const letzteId = this.alleFragen[this.alleFragen.length - 1].id;
    this.router.navigate(['/questions', letzteId]);
  }

  waehleAntwort(antwort: string): void {
    this.ausgewaehlteAntworten = [antwort];
  }
}