import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScoreCircleProps {
  score: number;
  maxScore?: number;
  size?: 'sm' | 'md' | 'lg';
  showStars?: boolean;
  className?: string;
}

export function ScoreCircle({ 
  score, 
  maxScore = 10, 
  size = 'md',
  showStars = true,
  className 
}: ScoreCircleProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const percentage = (score / maxScore) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  // Determine color based on score
  const getScoreColor = (s: number) => {
    if (s >= 9) return 'text-emerald-500';
    if (s >= 7) return 'text-blue-500';
    if (s >= 5) return 'text-amber-500';
    return 'text-red-500';
  };
  
  const getStrokeColor = (s: number) => {
    if (s >= 9) return 'stroke-emerald-500';
    if (s >= 7) return 'stroke-blue-500';
    if (s >= 5) return 'stroke-amber-500';
    return 'stroke-red-500';
  };

  // Animate score on mount
  useEffect(() => {
    const duration = 800;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
      } else {
        setAnimatedScore(current);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [score]);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  const starSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className={cn('flex flex-col items-center gap-2', className)}>
      <div className={cn('relative', sizeClasses[size])}>
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-100"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={cn('transition-all duration-1000 ease-out', getStrokeColor(score))}
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
            }}
          />
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('font-bold', textSizes[size], getScoreColor(score))}>
            {animatedScore.toFixed(1)}
          </span>
          <span className="text-xs text-slate-400">/{maxScore}</span>
        </div>
      </div>
      
      {/* Stars */}
      {showStars && (
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={cn(
                starSizes[size],
                star <= Math.round(score / 2) 
                  ? 'fill-amber-400 text-amber-400' 
                  : 'fill-slate-100 text-slate-200'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
