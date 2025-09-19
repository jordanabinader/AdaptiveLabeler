import { motion } from 'framer-motion';
import { Images } from 'lucide-react';
import type { DemoImage } from '@/types/demo';

interface ImageQueueProps {
  images: DemoImage[];
  currentIndex: number;
  'data-testid'?: string;
}

export default function ImageQueue({ images, currentIndex, 'data-testid': dataTestId }: ImageQueueProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-8" data-testid={dataTestId}>
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Images className="w-5 h-5 mr-2" />
        Image Queue
      </h3>
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            className="thumbnail-item flex-shrink-0 relative"
            animate={{
              opacity: index <= currentIndex ? 1 : 0.6,
              scale: index === currentIndex ? 1.05 : 1
            }}
            transition={{ duration: 0.3 }}
            data-testid={`thumbnail-${index}`}
          >
            <img
              src={image.thumbnailUrl}
              alt={image.alt}
              className={`w-20 h-16 object-cover rounded border-2 transition-all duration-300 ${
                index === currentIndex
                  ? 'border-primary shadow-lg'
                  : 'border-border'
              }`}
            />
            <div
              className={`absolute -top-1 -right-1 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium ${
                index === currentIndex
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {index + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
