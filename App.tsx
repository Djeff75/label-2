import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CampaignsPage } from './components/CampaignsPage';
import { ArtistDashboard } from './components/ArtistDashboard';
import { DAOGovernance } from './components/DAOGovernance';
import { LabelManagement } from './components/LabelManagement';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import { Coins, TrendingUp, Users, Zap, Star, Gift } from 'lucide-react';

// Staking Page Component
function StakingPage() {
  const stakingPools = [
    {
      id: 1,
      name: 'NEST General Pool',
      apr: '18.5%',
      totalStaked: '2,450,000',
      userStaked: '0',
      minStake: '100',
      lockPeriod: '30 jours',
      rewards: '450.23'
    },
    {
      id: 2,
      name: 'Artist Supporter Pool',
      apr: '24.2%',
      totalStaked: '1,200,000',
      userStaked: '5,000',
      minStake: '500',
      lockPeriod: '90 jours',
      rewards: '1,234.56'
    },
    {
      id: 3,
      name: 'DAO Governance Pool',
      apr: '15.0%',
      totalStaked: '3,100,000',
      userStaked: '2,500',
      minStake: '1,000',
      lockPeriod: '180 jours',
      rewards: '89.45'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-nest-blue mb-2">Staking $NEST</h1>
        <p className="text-muted-foreground">Stakez vos tokens $NEST pour gagner des récompenses et soutenir l'écosystème</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staké</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">6.75M $NEST</div>
            <p className="text-xs text-green-600">+5.2% ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vos Récompenses</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">1,774.24</div>
            <p className="text-xs text-blue-600">$NEST disponibles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">APR Moyen</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">19.2%</div>
            <p className="text-xs text-muted-foreground">Rendement annuel</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stakers Actifs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">2,847</div>
            <p className="text-xs text-green-600">+127 nouveaux</p>
          </CardContent>
        </Card>
      </div>

      {/* Staking Pools */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stakingPools.map((pool) => (
          <Card key={pool.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-nest-blue flex items-center space-x-2">
                    <span>{pool.name}</span>
                    {pool.id === 2 && <Star className="h-4 w-4 text-nest-gold" />}
                  </CardTitle>
                  <CardDescription>Min. stake: {pool.minStake} $NEST</CardDescription>
                </div>
                <Badge className="bg-nest-gold/10 text-nest-gold border-nest-gold">
                  APR {pool.apr}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Total Staké</span>
                  <span>{pool.totalStaked} $NEST</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>

              {pool.userStaked !== '0' && (
                <div className="bg-nest-gold/5 p-3 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Vos tokens stakés</span>
                    <span className="font-medium">{pool.userStaked} $NEST</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Récompenses accumulées</span>
                    <span className="font-medium text-nest-gold">{pool.rewards} $NEST</span>
                  </div>
                </div>
              )}

              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Période de lock</span>
                <span>{pool.lockPeriod}</span>
              </div>

              <div className="flex space-x-2">
                <Button className="flex-1 bg-nest-blue hover:bg-nest-blue/90">
                  {pool.userStaked === '0' ? 'Staker' : 'Staker Plus'}
                </Button>
                {pool.userStaked !== '0' && (
                  <Button variant="outline" className="text-nest-gold border-nest-gold">
                    Réclamer
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Ambassador Program */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-nest-gold" />
            <span>Programme Ambassadeur</span>
          </CardTitle>
          <CardDescription>
            Devenez ambassadeur LabelNest et gagnez des récompenses exclusives
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-nest-gold/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-8 w-8 text-nest-gold" />
              </div>
              <h4 className="font-medium mb-2">Bronze Ambassador</h4>
              <p className="text-sm text-muted-foreground mb-3">Stakez 10,000+ $NEST</p>
              <Badge variant="outline">+2% Bonus APR</Badge>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-nest-gold/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-8 w-8 text-nest-gold" />
              </div>
              <h4 className="font-medium mb-2">Silver Ambassador</h4>
              <p className="text-sm text-muted-foreground mb-3">Stakez 50,000+ $NEST</p>
              <Badge variant="outline">+5% Bonus APR</Badge>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-nest-gold/30 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-8 w-8 text-nest-gold" />
              </div>
              <h4 className="font-medium mb-2">Gold Ambassador</h4>
              <p className="text-sm text-muted-foreground mb-3">Stakez 100,000+ $NEST</p>
              <Badge variant="outline">+10% Bonus APR</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'campaigns':
        return <CampaignsPage />;
      case 'dashboard':
        return <ArtistDashboard />;
      case 'dao':
        return <DAOGovernance />;
      case 'staking':
        return <StakingPage />;
      case 'labels':
        return <LabelManagement />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      
      {/* Footer */}
      <footer className="bg-nest-blue text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">LabelNest</h3>
              <p className="text-white/80 text-sm">
                La plateforme Web3 qui révolutionne le financement musical sur blockchain.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Plateforme</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-nest-gold">Campagnes</a></li>
                <li><a href="#" className="hover:text-nest-gold">Labels</a></li>
                <li><a href="#" className="hover:text-nest-gold">Staking</a></li>
                <li><a href="#" className="hover:text-nest-gold">Gouvernance</a></li>
                <li><a href="#" className="hover:text-nest-gold">Explorer</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-nest-gold">Documentation</a></li>
                <li><a href="#" className="hover:text-nest-gold">API</a></li>
                <li><a href="#" className="hover:text-nest-gold">White Paper</a></li>
                <li><a href="#" className="hover:text-nest-gold">Audits</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Communauté</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-nest-gold">Discord</a></li>
                <li><a href="#" className="hover:text-nest-gold">Twitter</a></li>
                <li><a href="#" className="hover:text-nest-gold">Telegram</a></li>
                <li><a href="#" className="hover:text-nest-gold">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2025 LabelNest. Tous droits réservés. Propulsé par NestChain.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}