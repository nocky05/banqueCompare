import { useState, useEffect } from 'react';
import { Building2, Menu, X, User, Crown, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/useAuthStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

export function Header({ onNavigate, currentView }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isLoggedIn, isPremium, user, loginAsFree, loginAsPremium, logout } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'comparator', label: 'Comparateur' },
    { id: 'tarifs', label: 'Tarifs' },
    { id: 'simulateur', label: 'Épargne' },
    { id: 'credit', label: 'Crédit' },
    { id: 'analyste', label: 'Analyse Expert' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className={cn(
              'font-bold text-lg transition-colors',
              'text-slate-900'
            )}>
              BanqueCompare
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  currentView === item.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Auth & CTA */}
          <div className="hidden md:flex items-center gap-4">
            {!isLoggedIn ? (
              <Button variant="outline" onClick={() => onNavigate('auth')}>
                Se connecter
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    {user?.avatar_url ? (
                      <img src={user?.avatar_url} alt="Avatar" className="rounded-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-200">
                        <User className="h-5 w-5 text-slate-500" />
                      </div>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                      <div className="mt-2">
                        {isPremium ? (
                          <Badge className="bg-gradient-to-r from-amber-400 to-amber-600 text-white border-0 cursor-default flex items-center gap-1 w-max">
                            <Crown className="w-3 h-3" /> Premium
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="cursor-default">
                            Plan Gratuit
                          </Badge>
                        )}
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onNavigate('dashboard')} className="cursor-pointer">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Mon Dashboard</span>
                  </DropdownMenuItem>
                  {!isPremium && (
                    <DropdownMenuItem onClick={() => onNavigate('tarifs')} className="cursor-pointer text-amber-600 focus:text-amber-700">
                      <Crown className="mr-2 h-4 w-4" />
                      <span>Passer Premium</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 focus:text-red-700">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Se déconnecter</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Button 
              onClick={() => onNavigate('profile')}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            >
              Comparer
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-600" />
            ) : (
              <Menu className="w-6 h-6 text-slate-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 bg-white">
            <nav className="flex flex-col gap-2 relative">
              {/* User mobile header */}
              {isLoggedIn && (
                 <div className="flex items-center gap-3 px-4 py-2 mb-2 border-b border-slate-100 pb-4">
                  {user?.avatar_url ? (
                    <img src={user.avatar_url} alt="Avatar" className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-slate-500" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-sm">{user?.name}</p>
                    {isPremium ? (
                      <Badge className="bg-amber-500 text-white mt-1 text-[10px] px-1 py-0 border-0 flex items-center gap-1 w-max">
                        <Crown className="w-3 h-3" /> Premium
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="mt-1 text-[10px] px-1 py-0">Plan Gratuit</Badge>
                    )}
                  </div>
                 </div>
              )}

              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    'px-4 py-3 rounded-lg text-left text-sm font-medium transition-all',
                    currentView === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  )}
                >
                  {item.label}
                </button>
              ))}

              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => {
                      onNavigate('dashboard');
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center px-4 py-3 rounded-lg text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
                  >
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Mon Dashboard
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center px-4 py-3 rounded-lg text-left text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                  >
                    <LogOut className="mr-2 h-4 w-4" /> Déconnexion
                  </button>
                </>
              ) : (
                <div className="px-4 mt-2 mb-2">
                  <Button variant="outline" className="w-full" onClick={() => { onNavigate('auth'); setIsMobileMenuOpen(false); }}>
                    Se connecter / S'inscrire
                  </Button>
                </div>
              )}

              <Button 
                onClick={() => {
                  onNavigate('profile');
                  setIsMobileMenuOpen(false);
                }}
                className="mt-2 mx-4 bg-gradient-to-r from-blue-500 to-blue-600"
              >
                Comparer maintenant
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
