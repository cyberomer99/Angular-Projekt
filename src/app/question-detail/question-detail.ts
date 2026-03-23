import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';import { CommonModule } from '@angular/common';
import { Frage } from '../frage';
import { FragenService } from '../fragen';

@Component({
  selector: 'app-question-detail',
imports: [CommonModule, RouterLink],  templateUrl: './question-detail.html',
  styleUrl: './question-detail.css'
})
export class QuestionDetail implements OnInit {
  frage: Frage | undefined;
  alleFragen: Frage[] = [];
  aktuellerIndex: number = 0;
  modus: 'lern' | 'pruef' = 'lern';
  quizBeendet: boolean = false;

  // Speichert Antworten für ALLE Fragen: { frageId: [antworten] }
  alleAntworten: { [frageId: number]: string[] } = {};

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
    });
  }

  modusWechseln(neuerModus: 'lern' | 'pruef'): void {
    this.modus = neuerModus;
    this.alleAntworten = {};
    this.quizBeendet = false;
  }

  istRichtig(antwort: string): boolean {
    return this.frage?.loesung.includes(antwort) ?? false;
  }

  // Gibt die aktuell gewählten Antworten für die aktuelle Frage zurück
  aktuelleAntworten(): string[] {
    if (!this.frage) return [];
    return this.alleAntworten[this.frage.id] ?? [];
  }

  waehleAntwort(antwort: string): void {
    if (this.modus === 'lern' || !this.frage) return;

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

  quizAuswerten(): void {
    this.quizBeendet = true;
  }

  // Prüft ob eine Frage richtig beantwortet wurde
  frageRichtigBeantwortet(frage: Frage): boolean {
    const gegeben = this.alleAntworten[frage.id] ?? [];
    return frage.loesung.every(l => gegeben.includes(l)) &&
           gegeben.length === frage.loesung.length;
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

  // ← HIER einfügen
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

} // ← das ist die letzte geschweifte Klammer

  
