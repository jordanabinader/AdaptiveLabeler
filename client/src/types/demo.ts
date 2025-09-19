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
  standardConfidence: number;
  adaptiveConfidence: number;
  learningProgress: number;
  showCorrection: boolean;
  showLearningConfirmation: boolean;
  showBusinessImpact: boolean;
  correctedImages: number;
  totalProcessingTime: number;
}

export interface BusinessMetrics {
  feedbackLoopTime: string;
  efficiency: number;
  accuracy: number;
  retrainingCost: string;
  roi: string;
  deploymentTime: string;
  scalabilityFactor: string;
  dataRetentionReduction: string;
}
