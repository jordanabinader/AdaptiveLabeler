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
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600',
    alt: 'Electric scooter on street',
    thumbnailUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=80'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600',
    alt: 'Electric scooter parked',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=80'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1544191696-15693072e669?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600',
    alt: 'Electric scooter in city',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544191696-15693072e669?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=80'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600',
    alt: 'Multiple electric scooters',
    thumbnailUrl: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&h=80'
  }
];

export default function Home() {
  const [demoState, setDemoState] = useState<DemoState>({
    currentImageIndex: 0,
    isRunning: false,
    hasLearned: false,
    currentStep: 'Ready',
    standardLabel: 'Motorcycle',
    adaptiveLabel: 'Motorcycle',
    standardResult: null,
    adaptiveResult: null,
    showCorrection: false,
    showLearningConfirmation: false,
    showBusinessImpact: false
  });

  const startDemo = useCallback(() => {
    if (demoState.isRunning) return;
    
    setDemoState(prev => ({
      ...prev,
      isRunning: true,
      currentImageIndex: 0,
      hasLearned: false,
      currentStep: '1 - Initial Classification',
      standardResult: null,
      adaptiveResult: null,
      showCorrection: false,
      showLearningConfirmation: false,
      showBusinessImpact: false
    }));

    // Step 1: Show first image with incorrect labels
    setTimeout(() => {
      setDemoState(prev => ({
        ...prev,
        standardLabel: 'Motorcycle',
        adaptiveLabel: 'Motorcycle'
      }));

      setTimeout(() => {
        setDemoState(prev => ({
          ...prev,
          showCorrection: true,
          currentStep: '2 - Ready for Correction'
        }));
      }, 1500);
    }, 1000);
  }, [demoState.isRunning]);

  const resetDemo = useCallback(() => {
    setDemoState({
      currentImageIndex: 0,
      isRunning: false,
      hasLearned: false,
      currentStep: 'Ready',
      standardLabel: 'Motorcycle',
      adaptiveLabel: 'Motorcycle',
      standardResult: null,
      adaptiveResult: null,
      showCorrection: false,
      showLearningConfirmation: false,
      showBusinessImpact: false
    });
  }, []);

  const handleCorrection = useCallback((correction: string) => {
    setDemoState(prev => ({
      ...prev,
      adaptiveLabel: correction,
      showCorrection: false,
      showLearningConfirmation: true,
      hasLearned: true,
      currentStep: '3 - Learning Applied'
    }));

    setTimeout(() => {
      setDemoState(prev => ({
        ...prev,
        showLearningConfirmation: false,
        currentStep: '4 - Testing Learning'
      }));
      
      proceedToNextImages();
    }, 2000);
  }, []);

  const proceedToNextImages = useCallback(() => {
    const processNextImage = (index: number) => {
      if (index >= demoImages.length) {
        setDemoState(prev => ({
          ...prev,
          showBusinessImpact: true,
          currentStep: '5 - Business Impact'
        }));
        
        setTimeout(() => {
          setDemoState(prev => ({
            ...prev,
            isRunning: false
          }));
        }, 3000);
        return;
      }

      setDemoState(prev => ({
        ...prev,
        currentImageIndex: index,
        standardResult: null,
        adaptiveResult: null
      }));

      setTimeout(() => {
        setDemoState(prev => ({
          ...prev,
          standardLabel: 'Motorcycle',
          standardResult: 'incorrect',
          adaptiveLabel: prev.hasLearned ? 'Scooter' : 'Motorcycle',
          adaptiveResult: prev.hasLearned ? 'correct' : 'incorrect'
        }));

        setTimeout(() => {
          processNextImage(index + 1);
        }, 2000);
      }, 1000);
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
              <h1 className="text-2xl font-semibold text-foreground">Interactive Labeling Tool</h1>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <PlayCircle className="w-4 h-4" />
              <span>Demo Mode</span>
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
            title="Standard Auto-Labeler"
            icon={<Bot className="mr-3 text-muted-foreground" />}
            image={demoImages[demoState.currentImageIndex]}
            label={demoState.standardLabel}
            result={demoState.standardResult}
            confidence={87}
            isAdaptive={false}
            showCorrection={false}
            showLearningConfirmation={false}
            onCorrection={() => {}}
            data-testid="panel-standard"
          />
          
          <DemoPanel
            title="Your Adaptive Labeler"
            icon={<Brain className="mr-3 text-primary" />}
            image={demoImages[demoState.currentImageIndex]}
            label={demoState.adaptiveLabel}
            result={demoState.adaptiveResult}
            confidence={87}
            isAdaptive={true}
            showCorrection={demoState.showCorrection}
            showLearningConfirmation={demoState.showLearningConfirmation}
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
