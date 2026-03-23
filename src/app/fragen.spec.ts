import { TestBed } from '@angular/core/testing';

import { Fragen } from './fragen';

describe('Fragen', () => {
  let service: Fragen;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Fragen);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
