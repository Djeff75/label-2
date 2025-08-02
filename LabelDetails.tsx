import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Music, 
  Users, 
  TrendingUp, 
  Calendar, 
  Crown, 
  Play, 
  Download, 
  Share2, 
  Heart,
  UserPlus,
  MessageCircle,
  Globe,
  MapPin,
  Star
} from 'lucide-react';

interface LabelDetailsProps {
  labelId: number;
  onBack?: () => void;
}

export function LabelDetails({ labelId, onBack }: LabelDetailsProps) {
  // Données simulées du label
  const labelData = {
    id: 1,
    name: 'Cosmic Beats Records',
    description: 'Label spécialisé dans la musique électronique et ambient, créé pour soutenir les artistes émergents et établis dans leur quête créative. Nous croyons en la puissance de la musique pour transcender les frontières et connecter les âmes.',
    logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=400&fit=crop',
    founded: '2024-01-15',
    totalArtists: 8,
    totalReleases: 23,
    totalRevenue: 45600,
    monthlyGrowth: 12.3,
    status: 'active',
    genres: ['Electronic', 'Ambient', 'Techno', 'House'],
    royaltyShare: 15,
    website: 'https://cosmicbeats.music',
    location: 'Paris, France',
    followers: 2847,
    isFollowing: false,
    isOpenToApplications: true,
    founder: {
      id: 1,
      name: 'Luna Echo',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop',
      bio: 'Productrice électronique passionnée, fondatrice de Cosmic Beats Records'
    },
    members: [
      { 
        id: 1, 
        name: 'Luna Echo', 
        role: 'founder', 
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=40&h=40&fit=crop',
        joinDate: '2024-01-15',
        releases: 8,
        totalStreams: '2.4M'
      },
      { 
        id: 2, 
        name: 'Cosmic Sounds', 
        role: 'artist', 
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
        joinDate: '2024-02-10',
        releases: 5,
        totalStreams: '1.8M'
      },
      { 
        id: 3, 
        name: 'Digital Dreams', 
        role: 'artist', 
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop',
        joinDate: '2024-03-05',
        releases: 3,
        totalStreams: '1.2M'
      }
    ],
    recentReleases: [
      {
        id: 1,
        title: 'Neon Dreams',
        artist: 'Luna Echo',
        type: 'Album',
        releaseDate: '2024-11-15',
        streams: '456K',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
      },
      {
        id: 2,
        title: 'Stardust',
        artist: 'Cosmic Sounds',
        type: 'Single',
        releaseDate: '2024-10-28',
        streams: '289K',
        image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop'
      },
      {
        id: 3,
        title: 'Virtual Reality',
        artist: 'Digital Dreams',
        type: 'EP',
        releaseDate: '2024-10-12',
        streams: '325K',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop'
      }
    ]
  };

  const performanceData = [
    { month: 'Jan', streams: 120000, revenue: 3200 },
    { month: 'Fev', streams: 180000, revenue: 4800 },
    { month: 'Mar', streams: 240000, revenue: 6400 },
    { month: 'Avr', streams: 320000, revenue: 8500 },
    { month: 'Mai', streams: 380000, revenue: 10100 },
    { month: 'Jun', streams: 450000, revenue: 12000 }
  ];

  const genreDistribution = [
    { name: 'Electronic', value: 40, color: '#003E6B' },
    { name: 'Ambient', value: 30, color: '#D4A017' },
    { name: 'Techno', value: 20, color: '#6366F1' },
    { name: 'House', value: 10, color: '#10B981' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-8">
        <img 
          src={labelData.coverImage} 
          alt={labelData.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Back Button */}
        {onBack && (
          <Button 
            variant="outline" 
            className="absolute top-4 left-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border-white/30"
            onClick={onBack}
          >
            ← Retour
          </Button>
        )}

        {/* Label Info Overlay */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-end space-x-6">
            <img 
              src={labelData.logo} 
              alt={labelData.name}
              className="w-24 h-24 rounded-xl border-4 border-white shadow-lg"
            />
            <div className="flex-1 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{labelData.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Badge className="bg-white/20 text-white border-white/30">
                  {labelData.totalArtists} Artistes
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  {labelData.totalReleases} Sorties
                </Badge>
                <Badge className="bg-green-500/80 text-white">
                  {labelData.isOpenToApplications ? 'Recrute' : 'Fermé'}
                </Badge>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <span className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{labelData.location}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Fondé en {new Date(labelData.founded).getFullYear()}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{labelData.followers.toLocaleString()} followers</span>
                </span>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                <Heart className="mr-2 h-4 w-4" />
                Suivre
              </Button>
              <Button className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
                <UserPlus className="mr-2 h-4 w-4" />
                Postuler
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Aperçu</TabsTrigger>
          <TabsTrigger value="artists">Artistes</TabsTrigger>
          <TabsTrigger value="releases">Sorties</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>À Propos du Label</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {labelData.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {labelData.genres.map((genre, index) => (
                      <Badge key={index} variant="outline">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance du Label</CardTitle>
                  <CardDescription>Évolution des streams et revenus</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="streams" stroke="#003E6B" strokeWidth={2} name="Streams" />
                      <Line type="monotone" dataKey="revenue" stroke="#D4A017" strokeWidth={2} name="Revenus (€)" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Recent Releases */}
              <Card>
                <CardHeader>
                  <CardTitle>Sorties Récentes</CardTitle>
                  <CardDescription>Les dernières releases du label</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {labelData.recentReleases.map((release) => (
                      <div key={release.id} className="flex items-center space-x-4 p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                        <img 
                          src={release.image} 
                          alt={release.title}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{release.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {release.artist} • {release.type}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{release.streams}</div>
                          <div className="text-xs text-muted-foreground">{release.releaseDate}</div>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Play className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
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
              {/* Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Statistiques</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Revenus totaux</span>
                    <span className="font-medium">€{labelData.totalRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Croissance mensuelle</span>
                    <span className="font-medium text-green-600">+{labelData.monthlyGrowth}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Part du label</span>
                    <span className="font-medium">{labelData.royaltyShare}%</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Site web</span>
                    <Button variant="ghost" size="sm" className="h-auto p-0">
                      <Globe className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Founder */}
              <Card>
                <CardHeader>
                  <CardTitle>Fondateur</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3 mb-3">
                    <Avatar>
                      <AvatarImage src={labelData.founder.avatar} />
                      <AvatarFallback>{labelData.founder.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{labelData.founder.name}</h4>
                        <Crown className="h-4 w-4 text-nest-gold" />
                      </div>
                      <p className="text-sm text-muted-foreground">Fondateur</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{labelData.founder.bio}</p>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Contacter
                  </Button>
                </CardContent>
              </Card>

              {/* Genre Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Distribution des Genres</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={genreDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {genreDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-4">
                    {genreDistribution.map((item, index) => (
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
            </div>
          </div>
        </TabsContent>

        <TabsContent value="artists">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labelData.members.map((member) => (
              <Card key={member.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <Avatar className="w-20 h-20 mx-auto mb-3">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h4 className="font-semibold flex items-center justify-center space-x-2">
                      <span>{member.name}</span>
                      {member.role === 'founder' && <Crown className="h-4 w-4 text-nest-gold" />}
                    </h4>
                    <p className="text-sm text-muted-foreground capitalize">{member.role}</p>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rejoint le:</span>
                      <span>{new Date(member.joinDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sorties:</span>
                      <span>{member.releases}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Streams totaux:</span>
                      <span>{member.totalStreams}</span>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full mt-4">
                    Voir Profil
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="releases">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labelData.recentReleases.map((release) => (
              <Card key={release.id} className="hover:shadow-md transition-shadow">
                <div className="relative">
                  <img 
                    src={release.image} 
                    alt={release.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Button 
                    size="sm" 
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-1">{release.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{release.artist}</p>
                  <div className="flex justify-between items-center text-sm">
                    <Badge variant="outline">{release.type}</Badge>
                    <span className="text-muted-foreground">{release.streams} streams</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{release.releaseDate}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="text-center py-12">
            <TrendingUp className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">Analytics Détaillées</h3>
            <p className="text-muted-foreground">Fonctionnalité réservée aux membres du label</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}