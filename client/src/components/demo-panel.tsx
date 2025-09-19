import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Edit, Check, X, Brain, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { DemoImage } from '@/types/demo';

interface DemoPanelProps {
  title: string;
  icon: React.ReactNode;
  image: DemoImage;
  label: string;
  result: 'correct' | 'incorrect' | null;
  confidence: number;
  isAdaptive: boolean;
  showCorrection: boolean;
  showLearningConfirmation: boolean;
  learningProgress?: number;
  onCorrection: (correction: string) => void;
  'data-testid'?: string;
}

export default function DemoPanel({
  title,
  icon,
  image,
  label,
  result,
  confidence,
  isAdaptive,
  showCorrection,
  showLearningConfirmation,
  learningProgress = 0,
  onCorrection,
  'data-testid': dataTestId
}: DemoPanelProps) {
  const [correctionValue, setCorrectionValue] = useState('');
  const [showCorrectionInput, setShowCorrectionInput] = useState(false);

  const handleCorrectClick = () => {
    setShowCorrectionInput(true);
  };

  const handleSubmitCorrection = () => {
    if (correctionValue.trim()) {
      onCorrection(correctionValue.trim());
      setCorrectionValue('');
      setShowCorrectionInput(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmitCorrection();
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6" data-testid={dataTestId}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground flex items-center">
          {icon}
          {title}
        </h2>
        <div className="flex items-center space-x-2">
          {isAdaptive && learningProgress > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center space-x-2 bg-primary/10 rounded-full px-3 py-1"
            >
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Learning: {learningProgress}%
              </span>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Image Display */}
      <div className="mb-4">
        <motion.img
          key={image.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          src={image.url}
          alt={image.alt}
          className="w-full h-64 object-cover rounded-md border border-border"
          data-testid={`img-demo-${isAdaptive ? 'adaptive' : 'standard'}`}
        />
      </div>
      
      {/* Label Display */}
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-muted rounded-md">
          <div className="flex items-center space-x-3 flex-1">
            <span className="text-sm font-medium text-muted-foreground">Predicted Label:</span>
            <motion.span
              key={label}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-semibold text-foreground"
              data-testid={`text-label-${isAdaptive ? 'adaptive' : 'standard'}`}
            >
              {label}
            </motion.span>
            
            {/* Correction Input */}
            <AnimatePresence>
              {isAdaptive && showCorrectionInput && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex items-center space-x-2"
                >
                  <Input
                    type="text"
                    placeholder="Enter correct label..."
                    value={correctionValue}
                    onChange={(e) => setCorrectionValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="correction-input w-40 text-sm"
                    autoFocus
                    data-testid="input-correction"
                  />
                  <Button
                    onClick={handleSubmitCorrection}
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="button-submit-correction"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <motion.div
            key={result}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-2xl"
            data-testid={`icon-result-${isAdaptive ? 'adaptive' : 'standard'}`}
          >
            {result === 'correct' && <Check className="text-green-500" />}
            {result === 'incorrect' && <X className="text-destructive" />}
          </motion.div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <span>Confidence: 
                <motion.span 
                  key={confidence}
                  initial={{ scale: 1.2, color: '#059669' }}
                  animate={{ scale: 1, color: 'inherit' }}
                  className="font-bold ml-1"
                >
                  {confidence}%
                </motion.span>
              </span>
            </div>
            {isAdaptive && confidence >= 95 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium"
              >
                🚀 Enterprise Ready
              </motion.div>
            )}
          </div>
          
          {isAdaptive && showCorrection && !showCorrectionInput && (
            <Button
              onClick={handleCorrectClick}
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary/80 font-medium"
              data-testid="button-correct-label"
            >
              <Edit className="w-4 h-4 mr-1" />
              Correct Label
            </Button>
          )}
        </div>
        
        {/* Learning Confirmation */}
        <AnimatePresence>
          {isAdaptive && showLearningConfirmation && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 bg-green-50 border border-green-200 rounded-md"
              data-testid="confirmation-learning"
            >
              <div className="flex items-center space-x-2 text-green-700">
                <Check className="w-4 h-4" />
                <span className="font-medium">✅ Correction Learned</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
