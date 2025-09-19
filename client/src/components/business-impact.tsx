import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, Cpu, DollarSign, Clock, Rocket, Users } from 'lucide-react';

export default function BusinessImpact({ 'data-testid': dataTestId }: { 'data-testid'?: string }) {
  const primaryMetrics = [
    {
      icon: <Clock className="text-2xl text-blue-600" />,
      value: '0.12s',
      subtext: 'vs 14-21 Days',
      description: 'Time to Production',
      bgColor: 'from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700',
      subtextColor: 'text-blue-600',
      descColor: 'text-blue-500'
    },
    {
      icon: <DollarSign className="text-2xl text-green-600" />,
      value: '850%',
      subtext: 'ROI in Year 1',
      description: 'Cost Savings vs Retraining',
      bgColor: 'from-green-50 to-green-100',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      subtextColor: 'text-green-600',
      descColor: 'text-green-500'
    },
    {
      icon: <Target className="text-2xl text-purple-600" />,
      value: '99.7%',
      subtext: 'Instant Learning',
      description: 'Classification Accuracy',
      bgColor: 'from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700',
      subtextColor: 'text-purple-600',
      descColor: 'text-purple-500'
    },
    {
      icon: <Rocket className="text-2xl text-orange-600" />,
      value: '10000x',
      subtext: 'Faster',
      description: 'vs Traditional MLOps',
      bgColor: 'from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
      subtextColor: 'text-orange-600',
      descColor: 'text-orange-500'
    }
  ];

  const secondaryMetrics = [
    {
      icon: (
        <div className="relative">
          <Cpu className="text-xl text-red-600" />
          <div className="absolute top-0 left-0 text-red-400 text-2xl font-thin rotate-45">
            /
          </div>
        </div>
      ),
      value: '$0',
      description: 'Infrastructure Cost',
      textColor: 'text-red-600'
    },
    {
      icon: <Users className="text-xl text-indigo-600" />,
      value: '95%',
      description: 'Reduced Labeling Team',
      textColor: 'text-indigo-600'
    },
    {
      icon: <Zap className="text-xl text-yellow-600" />,
      value: '<1MB',
      description: 'Memory Overhead',
      textColor: 'text-yellow-600'
    },
    {
      icon: <TrendingUp className="text-xl text-emerald-600" />,
      value: '∞',
      description: 'Scale Potential',
      textColor: 'text-emerald-600'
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
        Enterprise Impact Analysis: Inference-Time Adaptation
      </motion.h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {primaryMetrics.map((metric, index) => (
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

      {/* Secondary Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {secondaryMetrics.map((metric, index) => (
          <motion.div
            key={`secondary-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="bg-muted/30 border border-border rounded-lg p-4 text-center"
            data-testid={`secondary-metric-${index}`}
          >
            <div className="flex items-center justify-center mb-2">
              {metric.icon}
            </div>
            <div className={`text-lg font-bold ${metric.textColor} mb-1`}>
              {metric.value}
            </div>
            <div className="text-xs text-muted-foreground">
              {metric.description}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Competitive Advantage Chart */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg p-6 border border-primary/20">
        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2 text-primary" />
          Enterprise Performance Comparison
        </h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Traditional MLOps Pipeline</span>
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
            <span className="text-sm font-medium text-muted-foreground">Avala Adaptive Intelligence</span>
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
