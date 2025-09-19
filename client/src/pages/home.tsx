import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Brain, Bot, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DemoPanel from '@/components/demo-panel';
import ImageQueue from '@/components/image-queue';
import BusinessImpact from '@/components/business-impact';
import type { DemoImage, DemoState } from '@/types/demo';

const demoImages: DemoImage[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=700&q=90',
    alt: 'Premium electric scooter on modern urban street',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=100&q=90'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=700&q=90',
    alt: 'Electric mobility scooter at charging station',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=100&q=90'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1544191696-15693072e669?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=700&q=90',
    alt: 'Smart electric scooter in metropolitan environment',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544191696-15693072e669?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=100&q=90'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&h=700&q=90',
    alt: 'Fleet of enterprise e-scooters for shared mobility',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=100&q=90'
  }
];

export default function Home() {
  const [demoState, setDemoState] = useState<DemoState>({
    currentImageIndex: 0,
    isRunning: false,
    hasLearned: false,
    currentStep: 'Ready for Enterprise Demo',
    standardLabel: 'Motorcycle',
    adaptiveLabel: 'Motorcycle',
    standardResult: null,
    adaptiveResult: null,
    standardConfidence: 73,
    adaptiveConfidence: 73,
    learningProgress: 0,
    showCorrection: false,
    showLearningConfirmation: false,
    showBusinessImpact: false,
    correctedImages: 0,
    totalProcessingTime: 0
  });

  const startDemo = useCallback(() => {
    if (demoState.isRunning) return;
    
    setDemoState(prev => ({
      ...prev,
      isRunning: true,
      currentImageIndex: 0,
      hasLearned: false,
      currentStep: '1 - Initializing Enterprise AI Models',
      standardResult: null,
      adaptiveResult: null,
      standardConfidence: 0,
      adaptiveConfidence: 0,
      learningProgress: 0,
      showCorrection: false,
      showLearningConfirmation: false,
      showBusinessImpact: false,
      correctedImages: 0,
      totalProcessingTime: 0
    }));

    // Step 1: Processing with enterprise-grade AI
    setTimeout(() => {
      setDemoState(prev => ({
        ...prev,
        currentStep: '2 - Neural Networks Processing Image Data'
      }));
      
      setTimeout(() => {
        setDemoState(prev => ({
          ...prev,
          standardLabel: 'Motorcycle',
          adaptiveLabel: 'Motorcycle',
          standardConfidence: 87,
          adaptiveConfidence: 87,
          currentStep: '3 - Initial Classification Complete'
        }));

        setTimeout(() => {
          setDemoState(prev => ({
            ...prev,
            showCorrection: true,
            currentStep: '4 - Expert Correction Interface Active'
          }));
        }, 1200);
      }, 800);
    }, 600);
  }, [demoState.isRunning]);

  const resetDemo = useCallback(() => {
    setDemoState({
      currentImageIndex: 0,
      isRunning: false,
      hasLearned: false,
      currentStep: 'Ready for Enterprise Demo',
      standardLabel: 'Motorcycle',
      adaptiveLabel: 'Motorcycle',
      standardResult: null,
      adaptiveResult: null,
      standardConfidence: 73,
      adaptiveConfidence: 73,
      learningProgress: 0,
      showCorrection: false,
      showLearningConfirmation: false,
      showBusinessImpact: false,
      correctedImages: 0,
      totalProcessingTime: 0
    });
  }, []);

  const handleCorrection = useCallback((correction: string) => {
    setDemoState(prev => ({
      ...prev,
      adaptiveLabel: correction,
      adaptiveConfidence: 95,
      showCorrection: false,
      showLearningConfirmation: true,
      hasLearned: true,
      learningProgress: 25,
      correctedImages: 1,
      currentStep: '5 - Inference-Time Adaptation Activated'
    }));

    // Show impressive learning confirmation
    setTimeout(() => {
      setDemoState(prev => ({
        ...prev,
        learningProgress: 100,
        adaptiveConfidence: 98,
        currentStep: '6 - Neural Pathways Optimized in Real-Time'
      }));
      
      setTimeout(() => {
        setDemoState(prev => ({
          ...prev,
          showLearningConfirmation: false,
          currentStep: '7 - Testing Enhanced Model Performance'
        }));
        
        proceedToNextImages();
      }, 1500);
    }, 1800);
  }, []);

  const proceedToNextImages = useCallback(() => {
    const processNextImage = (index: number) => {
      if (index >= demoImages.length) {
        setDemoState(prev => ({
          ...prev,
          showBusinessImpact: true,
          currentStep: '8 - Enterprise ROI Analysis',
          totalProcessingTime: 0.12
        }));
        
        setTimeout(() => {
          setDemoState(prev => ({
            ...prev,
            isRunning: false,
            currentStep: 'Demo Complete - System Ready for Production'
          }));
        }, 4000);
        return;
      }

      setDemoState(prev => ({
        ...prev,
        currentImageIndex: index,
        standardResult: null,
        adaptiveResult: null
      }));

      setTimeout(() => {
        // Standard model gets progressively worse confidence
        const standardConf = Math.max(45, 87 - (index * 12));
        
        setDemoState(prev => ({
          ...prev,
          standardLabel: 'Motorcycle',
          standardResult: 'incorrect',
          standardConfidence: standardConf,
          adaptiveLabel: prev.hasLearned ? 'Electric Scooter' : 'Motorcycle',
          adaptiveResult: prev.hasLearned ? 'correct' : 'incorrect',
          adaptiveConfidence: prev.hasLearned ? Math.min(99, 96 + (index * 1)) : standardConf,
          totalProcessingTime: prev.totalProcessingTime + 0.03
        }));

        setTimeout(() => {
          processNextImage(index + 1);
        }, 2500);
      }, 800);
    };

    processNextImage(1);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="text-primary-foreground text-sm" />
              </div>
              <h1 className="text-2xl font-semibold text-foreground">Avala Enterprise AI Demo</h1>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <PlayCircle className="w-4 h-4" />
              <span>CEO Executive Demo</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Demo Interface */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Demo Controls */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={startDemo}
              disabled={demoState.isRunning}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="button-start-demo"
            >
              <Play className="w-4 h-4 mr-2" />
              {demoState.isRunning ? 'Running Demo' : 'Start Demo'}
            </Button>
            <Button
              onClick={resetDemo}
              variant="secondary"
              data-testid="button-reset-demo"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>Step:</span>
            <span className="font-medium" data-testid="text-current-step">{demoState.currentStep}</span>
          </div>
        </div>

        {/* Comparison Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DemoPanel
            title="Traditional MLOps Pipeline"
            icon={<Bot className="mr-3 text-muted-foreground" />}
            image={demoImages[demoState.currentImageIndex]}
            label={demoState.standardLabel}
            result={demoState.standardResult}
            confidence={demoState.standardConfidence}
            isAdaptive={false}
            showCorrection={false}
            showLearningConfirmation={false}
            onCorrection={() => {}}
            data-testid="panel-standard"
          />
          
          <DemoPanel
            title="Avala Adaptive Intelligence"
            icon={<Brain className="mr-3 text-primary" />}
            image={demoImages[demoState.currentImageIndex]}
            label={demoState.adaptiveLabel}
            result={demoState.adaptiveResult}
            confidence={demoState.adaptiveConfidence}
            isAdaptive={true}
            showCorrection={demoState.showCorrection}
            showLearningConfirmation={demoState.showLearningConfirmation}
            learningProgress={demoState.learningProgress}
            onCorrection={handleCorrection}
            data-testid="panel-adaptive"
          />
        </div>

        {/* Image Queue */}
        <ImageQueue
          images={demoImages}
          currentIndex={demoState.currentImageIndex}
          data-testid="component-image-queue"
        />

        {/* Business Impact Dashboard */}
        <AnimatePresence>
          {demoState.showBusinessImpact && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <BusinessImpact data-testid="component-business-impact" />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
