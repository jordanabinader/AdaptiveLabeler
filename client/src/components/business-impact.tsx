import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, Cpu } from 'lucide-react';

export default function BusinessImpact({ 'data-testid': dataTestId }: { 'data-testid'?: string }) {
  const metrics = [
    {
      icon: <TrendingUp className="text-2xl text-blue-600" />,
      value: 'Seconds',
      subtext: 'vs Days/Weeks',
      description: 'Feedback Loop Time',
      bgColor: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      subtextColor: 'text-blue-600',
      descColor: 'text-blue-500'
    },
    {
      icon: <Zap className="text-2xl text-green-600" />,
      value: '95%',
      subtext: 'Reduction',
      description: 'Redundant Corrections',
      bgColor: 'from-green-50 to-green-100',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      subtextColor: 'text-green-600',
      descColor: 'text-green-500'
    },
    {
      icon: <Target className="text-2xl text-purple-600" />,
      value: '100%',
      subtext: 'After 1st Fix',
      description: 'Scooter Accuracy',
      bgColor: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      subtextColor: 'text-purple-600',
      descColor: 'text-purple-500'
    },
    {
      icon: (
        <div className="relative">
          <Cpu className="text-2xl text-red-600" />
          <div className="absolute top-0 left-0 text-red-400 text-3xl font-thin rotate-45">
            /
          </div>
        </div>
      ),
      value: 'Zero',
      subtext: 'GPU Hours',
      description: 'Retraining Cost',
      bgColor: 'from-red-50 to-red-100',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
      subtextColor: 'text-red-600',
      descColor: 'text-red-500'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6" data-testid={dataTestId}>
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-foreground mb-6 flex items-center"
      >
        <TrendingUp className="w-6 h-6 mr-3 text-primary" />
        Business Impact Summary
      </motion.h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-r ${metric.bgColor} border ${metric.borderColor} rounded-lg p-6 text-center`}
            data-testid={`metric-${index}`}
          >
            <div className="flex items-center justify-center mb-3">
              {metric.icon}
            </div>
            <div className={`text-3xl font-bold ${metric.textColor} mb-1`}>
              {metric.value}
            </div>
            <div className={`text-sm ${metric.subtextColor} mb-2`}>
              {metric.subtext}
            </div>
            <div className={`text-xs ${metric.descColor}`}>
              {metric.description}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Accuracy Comparison Chart */}
      <div className="bg-muted/50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-foreground mb-4">
          Accuracy Comparison: Scooter Classification
        </h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Standard Model</span>
            <div className="flex items-center space-x-2">
              <div className="w-64 bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '0%' }}
                  className="bg-destructive h-3 rounded-full"
                />
              </div>
              <span className="text-sm font-semibold text-destructive">0%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Adaptive Model</span>
            <div className="flex items-center space-x-2">
              <div className="w-64 bg-gray-200 rounded-full h-3">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-green-500 h-3 rounded-full"
                />
              </div>
              <span className="text-sm font-semibold text-green-600">100%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
