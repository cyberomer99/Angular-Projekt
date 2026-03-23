export interface Frage {
  id: number;
  typ: 'single' | 'multi' | 'fillin';
  fragestellung: string;
  optionen: string[];
  loesung: string[];
}