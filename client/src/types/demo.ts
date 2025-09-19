export interface DemoImage {
  id: number;
  url: string;
  alt: string;
  thumbnailUrl: string;
}

export interface DemoState {
  currentImageIndex: number;
  isRunning: boolean;
  hasLearned: boolean;
  currentStep: string;
  standardLabel: string;
  adaptiveLabel: string;
  standardResult: 'correct' | 'incorrect' | null;
  adaptiveResult: 'correct' | 'incorrect' | null;
  showCorrection: boolean;
  showLearningConfirmation: boolean;
  showBusinessImpact: boolean;
}

export interface BusinessMetrics {
  feedbackLoopTime: string;
  efficiency: number;
  accuracy: number;
  retrainingCost: string;
}
