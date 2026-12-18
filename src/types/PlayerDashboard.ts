export interface Player {
  id: number;
  name: string;
  team: string;
  position: 'Portero' | 'Defensa' | 'Centrocampista' | 'Delantero';
  goals: number;
  assists: number;
  minutesPlayed: number;
  rating: number;
}
