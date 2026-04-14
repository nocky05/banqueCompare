import { useState } from 'react';
import { 
  Building2, 
  X, 
  Check, 
  CreditCard,
  Wallet,
  Globe,
  Smartphone,
  Info
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useProfileStore } from '@/stores/useProfileStore';

interface MyBankEditorProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MyBankEditor({ isOpen, onClose }: MyBankEditorProps) {
  const { profile, updateProfile } = useProfileStore();
  const [formData, setFormData] = useState(profile.userBankDetails || {
    name: '',
    monthlyFee: 0,
    withdrawalFee: 0,
    transferFee: 0,
    otherFees: 0,
    hasApp: true,
    hasWeb: true
  });

  const handleSave = () => {
    updateProfile({ userBankDetails: formData });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <DialogHeader className="px-6 py-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold flex items-center gap-3">
              <Building2 className="w-6 h-6" />
              Ma Banque Actuelle
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-white/80 hover:text-white hover:bg-white/10">
              <X className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-blue-100 text-sm mt-2">
            Renseignez vos frais actuels pour comparer précisément les économies possibles.
          </p>
        </DialogHeader>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bankName" className="text-slate-700 font-medium">Nom de votre banque</Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  id="bankName"
                  placeholder="Ex: Société Générale, BNP..."
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-10 border-slate-200 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="monthlyFee" className="text-slate-700 font-medium flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-blue-500" />
                  Tenue de compte
                </Label>
                <div className="relative">
                  <Input 
                    id="monthlyFee"
                    type="number"
                    value={formData.monthlyFee || ''}
                    onChange={(e) => setFormData({ ...formData, monthlyFee: Number(e.target.value) })}
                    className="pr-12 border-slate-200"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">FCFA</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="withdrawalFee" className="text-slate-700 font-medium flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
                  Retrait (Hors réseau)
                </Label>
                <div className="relative">
                  <Input 
                    id="withdrawalFee"
                    type="number"
                    value={formData.withdrawalFee || ''}
                    onChange={(e) => setFormData({ ...formData, withdrawalFee: Number(e.target.value) })}
                    className="pr-12 border-slate-200"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">FCFA</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="transferFee" className="text-slate-700 font-medium flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-purple-500" />
                  Virement national
                </Label>
                <div className="relative">
                  <Input 
                    id="transferFee"
                    type="number"
                    value={formData.transferFee || ''}
                    onChange={(e) => setFormData({ ...formData, transferFee: Number(e.target.value) })}
                    className="pr-12 border-slate-200"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">FCFA</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="otherFees" className="text-slate-700 font-medium flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                  Autres frais / mois
                </Label>
                <div className="relative">
                  <Input 
                    id="otherFees"
                    type="number"
                    value={formData.otherFees || ''}
                    onChange={(e) => setFormData({ ...formData, otherFees: Number(e.target.value) })}
                    className="pr-12 border-slate-200"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">FCFA</span>
                </div>
              </div>
            </div>

            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Application Mobile</p>
                    <p className="text-[10px] text-slate-500">Votre banque a-t-elle une app ?</p>
                  </div>
                </div>
                <Switch 
                  checked={formData.hasApp}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasApp: checked })}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Banque en ligne</p>
                    <p className="text-[10px] text-slate-500">Accès via navigateur web ?</p>
                  </div>
                </div>
                <Switch 
                  checked={formData.hasWeb}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasWeb: checked })}
                />
              </div>
            </div>
          </div>

          <Button 
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 rounded-xl shadow-lg transition-all active:scale-[0.98]"
          >
            <Check className="w-5 h-5 mr-2" />
            Enregistrer ma banque
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
