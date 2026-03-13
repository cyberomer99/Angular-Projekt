import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LPS-App');

 fragenKatalog= [
    {
      fragestellung: 'Was ist das Standard-Dateisystem für Linux?',
      optionen: ['ext4', 'NTFS', 'FAT32', 'APFS'],
      loesung: 'ext4'
    },
    {
      fragestellung: 'Welches Protokoll wird für Webseiten verwendet?',
      optionen: ['FTP', 'HTTP', 'SSH', 'SMTP'],
      loesung: 'HTTP'
    },
    {
      fragestellung: 'Was bedeutet die Abkürzung CPU?',
      optionen: ['Central Processing Unit', 'Control Power Unit', 'Computer Personal User', 'Central Print Unit'],
      loesung: 'Central Processing Unit'
    },
     {
      fragestellung: 'hi ?',
      optionen: ['hi', 'hallo', 'bye',], 
      loesung: 'hi'
    },
  ];

  index = 0;
  aktuelleFrage = this.fragenKatalog[this.index];
  

  punkte = 0;
  feedback = '';
  userEingabe = ''; // Variable für die Nutzereingabe
  // NEU: Hier speichert die App alle Antworten (graue Kästen) für jede Frage
  gegebeneAntworten: string[] = []; 

  // NEU: Diese Funktion markiert die Antwort nur, prüft aber noch nicht
  waehleAntwort(antwort: string) {
    this.gegebeneAntworten[this.index] = antwort;
  }

  // NEU: Diese Funktion rechnet am Ende alles auf einmal zusammen
  quizBeenden() {
    this.punkte = 0; // Punktestand vor der Zählung auf 0 setzen

    // Geht alle Fragen durch und vergleicht deine Markierungen mit der Lösung
    for (let i = 0; i < this.fragenKatalog.length; i++) {
      if (this.gegebeneAntworten[i] === this.fragenKatalog[i].loesung) {
        this.punkte++;
      }
    }

    this.feedback = 'Quiz beendet! Du hast ' + this.punkte + ' von ' + this.fragenKatalog.length + ' Fragen richtig.';
  }

  // ----- DEINE NAVIGATION (Bleibt fast komplett gleich) -----
  naechsteFrage() {
    if (this.index < this.fragenKatalog.length - 1) {
      this.index++;
      this.aktuelleFrage = this.fragenKatalog[this.index];
      this.feedback = ''; // Feedback leeren beim Blättern
    }
  }

  vorherigeFrage() {
    if (this.index > 0) {
      this.index--;
      this.aktuelleFrage = this.fragenKatalog[this.index];
      this.feedback = ''; 
    }
  }

  ersteFrage() {
    this.index = 0; // Habe hier nur deine () weggemacht, damit es sauberer ist
    this.aktuelleFrage = this.fragenKatalog[this.index];
    this.feedback = '';
  }

  letzteFrage() {
    this.index = this.fragenKatalog.length - 1;
    this.aktuelleFrage = this.fragenKatalog[this.index];  
    this.feedback = '';
  }

  geheZuFrage(zielIndex: number) {
    this.index = zielIndex;
    this.aktuelleFrage = this.fragenKatalog[this.index];
    this.feedback = '';
  }
}