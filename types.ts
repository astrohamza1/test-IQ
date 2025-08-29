
export enum GameState {
  START = 'START',
  GENERATING = 'GENERATING',
  TESTING = 'TESTING',
  RESULTS = 'RESULTS',
}

export interface IQQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}
