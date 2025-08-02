import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Music, Search, Filter, Play, Calendar, Users, TrendingUp, Star, Heart, ExternalLink } from 'lucide-react';

export function CampaignsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('trending');

  const campaigns = [
    {
      id: 1,
      artist: 'Luna Echo',
      title: 'Album "Neon Dreams"',
      description: 'Un voyage électronique à travers les rêves urbains et les néons de la nuit.',
      genre: 'Electronic',
      status: 'active',
      raised: 45000,
      goal: 75000,
      investors: 127,
      daysLeft: 18,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      roi: '24.5%',
      rating: 4.8,
      featured: true,
      tags: ['Synthwave', 'Ambient', 'Futuristic']
    },
    {
      id: 2,
      artist: 'The Midnight Collective',
      title: 'EP "City Lights"',
      description: 'Quatre morceaux indie rock capturant l\'essence des lumières urbaines.',
      genre: 'Indie Rock',
      status: 'active',
      raised: 28500,
      goal: 40000,
      investors: 89,
      daysLeft: 12,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      roi: '18.2%',
      rating: 4.6,
      featured: false,
      tags: ['Alternative', 'Urban', 'Melodic']
    },
    {
      id: 3,
      artist: 'Cosmic Sounds',
      title: 'Single "Stardust"',
      description: 'Une exploration sonore de l\'espace avec des textures ambiantes uniques.',
      genre: 'Ambient',
      status: 'active',
      raised: 12750,
      goal: 15000,
      investors: 34,
      daysLeft: 7,
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
      roi: '32.1%',
      rating: 4.9,
      featured: false,
      tags: ['Space', 'Meditation', 'Instrumental']
    },
    {
      id: 4,
      artist: 'Bass Revolution',
      title: 'Album "Deep Frequencies"',
      description: 'Un album de bass music qui repousse les limites de la production électronique.',
      genre: 'Bass Music',
      status: 'active',
      raised: 67800,
      goal: 85000,
      investors: 203,
      daysLeft: 25,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      roi: '19.7%',
      rating: 4.7,
      featured: true,
      tags: ['Dubstep', 'Future Bass', 'Heavy']
    },
    {
      id: 5,
      artist: 'Vintage Vibes',
      title: 'EP "Retro Soul"',
      description: 'Un retour aux sources de la soul avec des productions modernes.',
      genre: 'Soul',
      status: 'completed',
      raised: 50000,
      goal: 50000,
      investors: 156,
      daysLeft: 0,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      roi: '28.3%',
      rating: 4.8,
      featured: false,
      tags: ['Vintage', 'Classic', 'Vocals']
    },
    {
      id: 6,
      artist: 'Digital Dreams',
      title: 'Album "Virtual Reality"',
      description: 'Une expérience musicale immersive pour l\'ère numérique.',
      genre: 'Electronic',
      status: 'upcoming',
      raised: 0,
      goal: 60000,
      investors: 0,
      daysLeft: 30,
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop',
      roi: 'N/A',
      rating: 0,
      featured: false,
      tags: ['VR', 'Experimental', 'Interactive']
    }
  ];

  const genres = ['Electronic', 'Indie Rock', 'Ambient', 'Bass Music', 'Soul', 'Hip Hop', 'Jazz'];
  const statuses = [
    { value: 'active', label: 'Actives' },
    { value: 'completed', label: 'Terminées' },
    { value: 'upcoming', label: 'À venir' }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || campaign.genre === selectedGenre;
    const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus;
    
    return matchesSearch && matchesGenre && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800">Terminée</Badge>;
      case 'upcoming':
        return <Badge variant="outline">À venir</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  const getProgressPercentage = (raised: number, goal: number) => {
    return goal > 0 ? (raised / goal) * 100 : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-nest-blue mb-2">Campagnes de Financement</h1>
        <p className="text-muted-foreground">Découvrez et investissez dans les projets musicaux les plus prometteurs</p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Rechercher artiste ou titre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger>
                <SelectValue placeholder="Genre musical" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les genres</SelectItem>
                {genres.map(genre => (
                  <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {statuses.map(status => (
                  <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trending">Tendances</SelectItem>
                <SelectItem value="newest">Plus récent</SelectItem>
                <SelectItem value="ending">Fin bientôt</SelectItem>
                <SelectItem value="funded">Mieux financé</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Featured Campaigns */}
      {filteredCampaigns.some(c => c.featured) && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-nest-blue mb-4 flex items-center">
            <Star className="mr-2 h-5 w-5 text-nest-gold" />
            Campagnes en Vedette
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCampaigns.filter(c => c.featured).map((campaign) => (
              <Card key={campaign.id} className="group hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <Badge className="bg-nest-gold text-nest-blue">
                      {campaign.genre}
                    </Badge>
                    <Badge className="bg-nest-gold/10 text-nest-gold border-nest-gold">
                      Featured
                    </Badge>
                  </div>
                  <Button 
                    size="sm" 
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">{campaign.title}</h3>
                    <p className="text-sm opacity-90">par {campaign.artist}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 line-clamp-2">{campaign.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {campaign.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>€{campaign.raised.toLocaleString()} levés</span>
                        <span>€{campaign.goal.toLocaleString()} objectif</span>
                      </div>
                      <Progress value={getProgressPercentage(campaign.raised, campaign.goal)} className="h-2" />
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{campaign.investors}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{campaign.daysLeft}j</span>
                        </span>
                        {campaign.rating > 0 && (
                          <span className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-nest-gold text-nest-gold" />
                            <span>{campaign.rating}</span>
                          </span>
                        )}
                      </div>
                      <Badge variant="outline" className="text-green-600">
                        ROI {campaign.roi}
                      </Badge>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button className="flex-1 bg-nest-blue hover:bg-nest-blue/90">
                        Investir
                      </Button>
                      <Button variant="outline" size="sm">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Campaigns */}
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-nest-blue">
          Toutes les Campagnes ({filteredCampaigns.length})
        </h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filtres avancés
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.filter(c => !c.featured).map((campaign) => (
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
              <div className="absolute top-4 right-4 flex space-x-2">
                {getStatusBadge(campaign.status)}
                <Button 
                  size="sm" 
                  className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                >
                  <Play className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <CardHeader>
              <CardTitle className="text-nest-blue">{campaign.title}</CardTitle>
              <CardDescription>par {campaign.artist}</CardDescription>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {campaign.description}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {campaign.tags.slice(0, 2).map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="space-y-4">
                {campaign.status === 'active' && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>€{campaign.raised.toLocaleString()} levés</span>
                      <span>€{campaign.goal.toLocaleString()} objectif</span>
                    </div>
                    <Progress value={getProgressPercentage(campaign.raised, campaign.goal)} className="h-2" />
                  </div>
                )}
                
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{campaign.investors}</span>
                    </span>
                    {campaign.daysLeft > 0 && (
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{campaign.daysLeft}j</span>
                      </span>
                    )}
                  </div>
                  {campaign.roi !== 'N/A' && (
                    <Badge variant="outline" className="text-green-600">
                      ROI {campaign.roi}
                    </Badge>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    className="flex-1 bg-nest-blue hover:bg-nest-blue/90" 
                    disabled={campaign.status === 'upcoming'}
                  >
                    {campaign.status === 'active' ? 'Investir' : 
                     campaign.status === 'completed' ? 'Voir Résultats' : 'Bientôt'}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <Music className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-muted-foreground mb-2">Aucune campagne trouvée</h3>
          <p className="text-muted-foreground">Essayez de modifier vos filtres de recherche</p>
        </div>
      )}

      {/* Load More */}
      {filteredCampaigns.length > 0 && (
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Charger plus de campagnes
          </Button>
        </div>
      )}
    </div>
  );
}