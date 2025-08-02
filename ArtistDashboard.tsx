import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Plus, TrendingUp, Users, Coins, Music, Calendar, Play, Settings, ExternalLink } from 'lucide-react';

export function ArtistDashboard() {
  const campaignData = [
    { name: 'Jan', investments: 4000, royalties: 1200 },
    { name: 'Feb', investments: 3000, royalties: 1800 },
    { name: 'Mar', investments: 5000, royalties: 2200 },
    { name: 'Apr', investments: 2780, royalties: 1900 },
    { name: 'Mai', investments: 1890, royalties: 2400 },
    { name: 'Jun', investments: 2390, royalties: 2100 }
  ];

  const tokenDistribution = [
    { name: 'Staking Pool', value: 35, color: '#003E6B' },
    { name: 'Investisseurs', value: 45, color: '#D4A017' },
    { name: 'Équipe', value: 15, color: '#6366F1' },
    { name: 'Marketing', value: 5, color: '#10B981' }
  ];

  const campaigns = [
    {
      id: 1,
      title: 'Album "Neon Dreams"',
      status: 'active',
      raised: 45000,
      goal: 75000,
      investors: 127,
      daysLeft: 18,
      nftsMinted: 89,
      roi: '+24.5%'
    },
    {
      id: 2,
      title: 'EP "Midnight Vibes"',
      status: 'completed',
      raised: 30000,
      goal: 30000,
      investors: 95,
      daysLeft: 0,
      nftsMinted: 95,
      roi: '+18.2%'
    },
    {
      id: 3,
      title: 'Single "Stardust"',
      status: 'draft',
      raised: 0,
      goal: 15000,
      investors: 0,
      daysLeft: 30,
      nftsMinted: 0,
      roi: 'N/A'
    }
  ];

  const recentTransactions = [
    { type: 'investment', amount: '2,500 $NEST', investor: '0x742d...5f1e', date: 'Il y a 2h' },
    { type: 'royalty', amount: '850 $NEST', source: 'Spotify', date: 'Il y a 4h' },
    { type: 'investment', amount: '1,200 $NEST', investor: '0x8b3a...2c9d', date: 'Il y a 6h' },
    { type: 'nft_mint', amount: '1 NFT', investor: '0x9f4e...7a1b', date: 'Il y a 8h' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800">Terminé</Badge>;
      case 'draft':
        return <Badge variant="outline">Brouillon</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-nest-blue">Dashboard Artiste</h1>
          <p className="text-muted-foreground">Gérez vos campagnes et suivez vos performances</p>
        </div>
        <Button className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle Campagne
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Levé</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">€75,000</div>
            <p className="text-xs text-green-600">+20.1% ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investisseurs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">222</div>
            <p className="text-xs text-green-600">+12 nouveaux</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">NFTs Mintés</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">184</div>
            <p className="text-xs text-blue-600">82% du total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Royalties Mensuelles</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">€2,100</div>
            <p className="text-xs text-green-600">+8.3% vs mois dernier</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Analytics Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Performances des Campagnes</CardTitle>
              <CardDescription>Évolution des investissements et royalties</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={campaignData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="investments" stroke="#003E6B" strokeWidth={2} />
                  <Line type="monotone" dataKey="royalties" stroke="#D4A017" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Campaigns Management */}
          <Card>
            <CardHeader>
              <CardTitle>Mes Campagnes</CardTitle>
              <CardDescription>Gérez et suivez toutes vos campagnes de financement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-nest-gold/10 rounded-lg flex items-center justify-center">
                        <Music className="h-6 w-6 text-nest-gold" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{campaign.title}</h4>
                          {getStatusBadge(campaign.status)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          €{campaign.raised.toLocaleString()} / €{campaign.goal.toLocaleString()} • {campaign.investors} investisseurs
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-green-600">
                        ROI {campaign.roi}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Token Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Distribution des Tokens</CardTitle>
              <CardDescription>Répartition de vos $NEST</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={tokenDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {tokenDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {tokenDistribution.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span>{item.name}</span>
                    </div>
                    <span>{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Transactions Récentes</CardTitle>
              <CardDescription>Activité sur vos campagnes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTransactions.map((tx, index) => (
                  <div key={index} className="flex justify-between items-center py-2">
                    <div>
                      <div className="text-sm font-medium">
                        {tx.type === 'investment' && '💰 Investissement'}
                        {tx.type === 'royalty' && '🎵 Royalties'}
                        {tx.type === 'nft_mint' && '🖼️ NFT Minté'}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {tx.type === 'investment' && `par ${tx.investor}`}
                        {tx.type === 'royalty' && `de ${tx.source}`}
                        {tx.type === 'nft_mint' && `par ${tx.investor}`}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-nest-gold">{tx.amount}</div>
                      <div className="text-xs text-muted-foreground">{tx.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Programmer une Release
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Play className="mr-2 h-4 w-4" />
                Lancer une Campagne
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Contacter Investisseurs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}