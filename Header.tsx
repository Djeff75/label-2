import { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Badge } from './ui/badge';
import { Menu, Wallet, User, LogOut, Settings } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';
import exampleImage from 'figma:asset/7f04071765bd07a9c5e74d5d739c00cd0b398444.png';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Header({ currentPage, onPageChange }: HeaderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress] = useState('0x742d...5f1e');
  const [nestBalance] = useState('1,250.50');

  const navigationItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'campaigns', label: 'Campagnes' },
    { id: 'labels', label: 'Labels' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'dao', label: 'Gouvernance' },
    { id: 'staking', label: 'Staking' }
  ];

  const connectWallet = () => {
    // Simulation de connexion wallet
    setIsConnected(true);
  };

  const disconnectWallet = () => {
    setIsConnected(false);
  };

  return (
    <header className="bg-nest-blue border-b border-nest-gold/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src={exampleImage} alt="LabelNest" className="h-10 w-auto" />
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-3 py-2 rounded-md transition-colors font-medium ${
                  currentPage === item.id
                    ? 'text-nest-gold bg-nest-gold/10'
                    : 'text-white hover:text-nest-gold hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Wallet & User Section */}
          <div className="flex items-center space-x-4">
            {isConnected ? (
              <div className="flex items-center space-x-3">
                <Badge variant="outline" className="bg-nest-gold/10 text-nest-gold border-nest-gold">
                  {nestBalance} $NEST
                </Badge>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-10 w-10 rounded-full p-0 text-white hover:bg-white/10">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-nest-gold text-nest-blue">
                          {walletAddress.slice(2, 4).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">Wallet connecté</p>
                      <p className="text-xs text-muted-foreground">{walletAddress}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      Profil
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Paramètres
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={disconnectWallet} className="text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Déconnecter
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Button 
                onClick={connectWallet}
                className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue font-medium"
              >
                <Wallet className="mr-2 h-4 w-4" />
                Connecter Wallet
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-nest-blue border-nest-gold/20">
                <nav className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onPageChange(item.id)}
                      className={`px-4 py-3 rounded-lg text-left transition-colors font-medium ${
                        currentPage === item.id
                          ? 'text-nest-gold bg-nest-gold/10'
                          : 'text-white hover:text-nest-gold hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}