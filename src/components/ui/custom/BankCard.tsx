import { Building2, Check, Star, TrendingDown, Wallet } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { Bank } from '@/types';
import { ScoreCircle } from './ScoreCircle';

interface BankCardProps {
  bank: Bank;
  isSelected?: boolean;
  isRecommended?: boolean;
  showCheckbox?: boolean;
  showDetails?: boolean;
  onSelect?: () => void;
  onViewDetails?: () => void;
  onChoose?: () => void;
  className?: string;
}

export function BankCard({
  bank,
  isSelected = false,
  isRecommended = false,
  showCheckbox = false,
  showDetails = true,
  onSelect,
  onViewDetails,
  onChoose,
  className
}: BankCardProps) {
  return (
    <Card 
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        isRecommended && 'border-2 border-blue-500 shadow-featured',
        isSelected && 'ring-2 ring-blue-500 ring-offset-2',
        'hover:shadow-card-hover hover:-translate-y-1',
        className
      )}
    >
      {/* Recommended Badge */}
      {isRecommended && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-1.5 px-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <Star className="w-4 h-4 fill-white" />
            <span className="text-sm font-semibold">BANQUE RECOMMANDÉE</span>
          </div>
        </div>
      )}

      <CardContent className={cn('p-6', isRecommended && 'pt-12')}>
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          {showCheckbox && (
            <div className="pt-1">
              <Checkbox 
                checked={isSelected}
                onCheckedChange={onSelect}
                className="w-5 h-5"
              />
            </div>
          )}

          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-900 text-lg">{bank.name}</h3>
                <p className="text-sm text-slate-500 truncate">{bank.fullName}</p>
              </div>
              <ScoreCircle score={bank.score} size="sm" showStars={false} />
            </div>

            {/* Features */}
            {showDetails && (
              <div className="mt-3 space-y-1">
                {bank.features.slice(0, 3).map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Cost */}
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">
                  {bank.monthlyCost.toLocaleString()} FCFA/mois
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-emerald-500" />
                <span className="text-sm text-emerald-600 font-medium">
                  {bank.yearlyCost.toLocaleString()} FCFA/an
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 flex items-center gap-3">
              {onViewDetails && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={onViewDetails}
                  className="flex-1"
                >
                  Voir les détails
                </Button>
              )}
              {onChoose && (
                <Button 
                  size="sm"
                  onClick={onChoose}
                  className={cn(
                    'flex-1',
                    isRecommended 
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700' 
                      : ''
                  )}
                >
                  {isRecommended ? 'Choisir cette banque' : 'Sélectionner'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
