import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Frage } from '../frage';
import { FragenService } from '../fragen';

@Component({
  selector: 'app-question-list',
  imports: [RouterLink],
  templateUrl: './question-list.html',
  styleUrl: './question-list.css'
})
export class QuestionList implements OnInit {
  fragen: Frage[] = [];

  constructor(private fragenService: FragenService) {}

  ngOnInit(): void {
    this.fragen = this.fragenService.getFragen();
  }
}