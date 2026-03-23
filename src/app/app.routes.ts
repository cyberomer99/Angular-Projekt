import { Routes } from '@angular/router';
import { QuestionList } from './question-list/question-list';
import { QuestionDetail } from './question-detail/question-detail';
import { Home } from './home/home';

export const routes: Routes = [
      {
    path: '',
    component: Home
  },
  {
    path: 'questions',
    component: QuestionList
  },
  {
    path: 'questions/:id',
    component: QuestionDetail
  },
  {
    path: '',
    redirectTo: 'questions',
    pathMatch: 'full'
  }
];