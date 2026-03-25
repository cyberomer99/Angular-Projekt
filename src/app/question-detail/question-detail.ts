import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Frage } from '../frage';
import { FragenService } from '../fragen';

@Component({
  selector: 'app-question-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './question-detail.html',
  styleUrl: './question-detail.css'
})
export class QuestionDetail implements OnInit {
  frage: Frage | undefined;
  alleFragen: Frage[] = [];
  aktuellerIndex: number = 0;
  modus: 'lern' | 'pruef' | 'teil' = 'lern';
  quizBeendet: boolean = false;
  alleAntworten: { [frageId: number]: string[] } = {};

  // Teil-Prüfmodus Variablen
  teilFeedback: string = '';
  teilRichtig: boolean = false;
  teilGeprueft: boolean = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private fragenService: FragenService
  ) {}

  ngOnInit(): void {
    this.alleFragen = this.fragenService.getFragen();
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.aktuellerIndex = this.alleFragen.findIndex(f => f.id === id);
      this.frage = this.alleFragen[this.aktuellerIndex];
      this.quizBeendet = false;
      this.teilFeedback = '';
      this.teilGeprueft = false;
    });
  }

  modusWechseln(neuerModus: 'lern' | 'pruef' | 'teil'): void {
    this.modus = neuerModus;
    this.alleAntworten = {};
    this.quizBeendet = false;
    this.teilFeedback = '';
    this.teilGeprueft = false;
  }

  istRichtig(antwort: string): boolean {
    return this.frage?.loesung.includes(antwort) ?? false;
  }

  aktuelleAntworten(): string[] {
    if (!this.frage) return [];
    return this.alleAntworten[this.frage.id] ?? [];
  }

  waehleAntwort(antwort: string): void {
    if (this.modus === 'lern' || !this.frage) return;
    if (this.modus === 'teil' && this.teilGeprueft) return;

    if (!this.alleAntworten[this.frage.id]) {
      this.alleAntworten[this.frage.id] = [];
    }

    if (this.frage.typ === 'multi') {
      const index = this.alleAntworten[this.frage.id].indexOf(antwort);
      if (index === -1) {
        this.alleAntworten[this.frage.id].push(antwort);
      } else {
        this.alleAntworten[this.frage.id].splice(index, 1);
      }
    } else {
      this.alleAntworten[this.frage.id] = [antwort];
    }
  }

  // Teil-Prüfmodus: Antwort prüfen
  teilAntwortPruefen(): void {
    if (!this.frage) return;
    const gegeben = this.aktuelleAntworten();
    const richtig = this.frage.loesung.every(l => gegeben.includes(l)) &&
                    gegeben.length === this.frage.loesung.length;

    this.teilGeprueft = true;
    this.teilRichtig = richtig;

    if (richtig) {
      this.teilFeedback = '✅ Richtig! Weiter so!';
    } else {
      this.teilFeedback = '❌ Falsch! Richtig wäre: ' + this.frage.loesung.join(', ');
    }
  }

  // Teil-Prüfmodus: Fehler bestätigen und weiter
  teilFehlerBestaetigen(): void {
    this.teilFeedback = '';
    this.teilGeprueft = false;
    this.teilRichtig = false;
    if (this.frage) {
      this.alleAntworten[this.frage.id] = [];
    }
    this.naechsteFrage();
  }

  quizAuswerten(): void {
    this.quizBeendet = true;
  }

  frageRichtigBeantwortet(frage: Frage): boolean {
    const gegeben = this.alleAntworten[frage.id] ?? [];
    return frage.loesung.every(l => gegeben.includes(l)) &&
           gegeben.length === frage.loesung.length;
  }

  naechsteFrage(): void {
    this.teilFeedback = '';
    this.teilGeprueft = false;
    if (this.aktuellerIndex < this.alleFragen.length - 1) {
      const naechsteId = this.alleFragen[this.aktuellerIndex + 1].id;
      this.router.navigate(['/questions', naechsteId]);
    }
  }

  vorherigeFrage(): void {
    this.teilFeedback = '';
    this.teilGeprueft = false;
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

  sichtbareNummern(): number[] {
    const bereich = 2;
    const start = Math.max(0, this.aktuellerIndex - bereich);
    const end = Math.min(this.alleFragen.length - 1, this.aktuellerIndex + bereich);
    const nummern = [];
    for (let i = start; i <= end; i++) {
      nummern.push(this.alleFragen[i].id);
    }
    return nummern;
  }
}