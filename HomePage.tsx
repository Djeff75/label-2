import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Music, Users, TrendingUp, Shield, Coins, Vote, Play, ExternalLink } from 'lucide-react';

export function HomePage() {
  const featuredCampaigns = [
    {
      id: 1,
      artist: 'Luna Echo',
      title: 'Album "Neon Dreams"',
      genre: 'Electronic',
      raised: 45000,
      goal: 75000,
      investors: 127,
      daysLeft: 18,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      artist: 'The Midnight Collective',
      title: 'EP "City Lights"',
      genre: 'Indie Rock',
      raised: 28500,
      goal: 40000,
      investors: 89,
      daysLeft: 12,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      artist: 'Cosmic Sounds',
      title: 'Single "Stardust"',
      genre: 'Ambient',
      raised: 12750,
      goal: 15000,
      investors: 34,
      daysLeft: 7,
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop'
    }
  ];

  const stats = [
    { label: 'Artistes Actifs', value: '2,847', icon: Music },
    { label: 'Investisseurs', value: '15,293', icon: Users },
    { label: 'Total Levé', value: '€2.8M', icon: TrendingUp },
    { label: 'Projets Financés', value: '1,204', icon: Shield }
  ];

  const features = [
    {
      icon: Coins,
      title: 'Token $NEST',
      description: 'Utilisez les tokens $NEST pour investir, staker et participer à la gouvernance de la plateforme.'
    },
    {
      icon: Shield,
      title: 'Smart Contracts Auditées',
      description: 'Tous nos contrats sont auditées par CertiK pour garantir la sécurité de vos investissements.'
    },
    {
      icon: Vote,
      title: 'Gouvernance DAO',
      description: 'Participez aux décisions importantes de la plateforme via notre système de vote décentralisé.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-nest-blue via-nest-blue/90 to-nest-gold/20 py-24">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23D4A017%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              L'Avenir de la
              <span className="gradient-text-nest block">Musique Web3</span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Rejoignez l'écosystème décentralisé qui révolutionne le financement musical. 
              Investissez dans vos artistes préférés et recevez des royalties via la blockchain NestChain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue font-medium">
                Découvrir les Campagnes
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                En savoir plus
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-nest-gold/10 mb-4">
                  <stat.icon className="h-6 w-6 text-nest-gold" />
                </div>
                <div className="text-3xl font-bold text-nest-blue mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-nest-blue mb-4">Campagnes en Vedette</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez les projets musicaux les plus prometteurs et investissez dans l'avenir de la musique.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCampaigns.map((campaign) => (
              <Card key={campaign.id} className="group hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-nest-gold/90 text-nest-blue">
                      {campaign.genre}
                    </Badge>
                  </div>
                  <Button 
                    size="sm" 
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-nest-blue">{campaign.title}</CardTitle>
                  <CardDescription>par {campaign.artist}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>€{campaign.raised.toLocaleString()} levés</span>
                        <span>€{campaign.goal.toLocaleString()} objectif</span>
                      </div>
                      <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                    </div>
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{campaign.investors} investisseurs</span>
                      <span>{campaign.daysLeft} jours restants</span>
                    </div>
                    
                    <Button className="w-full bg-nest-blue hover:bg-nest-blue/90">
                      Investir Maintenant
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-nest-blue text-nest-blue hover:bg-nest-blue/5">
              Voir Toutes les Campagnes
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-nest-blue mb-4">Écosystème Web3 Complet</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              LabelNest utilise la blockchain NestChain pour offrir transparence, sécurité et autonomie.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-nest-gold/10 mb-6">
                  <feature.icon className="h-8 w-8 text-nest-gold" />
                </div>
                <h3 className="text-xl font-semibold text-nest-blue mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-nest-blue">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à Révolutionner la Musique ?
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Que vous soyez artiste cherchant un financement ou investisseur passionné de musique, 
            LabelNest vous offre les outils pour réussir dans l'économie Web3.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
              Créer une Campagne
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Commencer à Investir
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}