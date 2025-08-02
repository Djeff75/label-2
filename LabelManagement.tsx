import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { 
  Plus, 
  Building, 
  Users, 
  TrendingUp, 
  Music, 
  Settings, 
  Upload, 
  Eye, 
  Edit, 
  Trash2, 
  UserPlus, 
  Crown, 
  Star,
  Coins,
  Calendar,
  Share2,
  Award
} from 'lucide-react';

export function LabelManagement() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState(null);

  // Données simulées pour les labels de l'utilisateur
  const userLabels = [
    {
      id: 1,
      name: 'Cosmic Beats Records',
      description: 'Label spécialisé dans la musique électronique et ambient',
      logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
      founded: '2024-01-15',
      totalArtists: 8,
      totalReleases: 23,
      totalRevenue: 45600,
      monthlyGrowth: 12.3,
      status: 'active',
      genres: ['Electronic', 'Ambient', 'Techno'],
      royaltyShare: 15, // Pourcentage pris par le label
      members: [
        { id: 1, name: 'Luna Echo', role: 'founder', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=40&h=40&fit=crop' },
        { id: 2, name: 'Cosmic Sounds', role: 'artist', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop' },
        { id: 3, name: 'Digital Dreams', role: 'artist', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop' }
      ]
    },
    {
      id: 2,
      name: 'Urban Pulse Music',
      description: 'Hip-hop et R&B contemporain avec une touche moderne',
      logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop',
      founded: '2024-03-10',
      totalArtists: 5,
      totalReleases: 12,
      totalRevenue: 28900,
      monthlyGrowth: 8.7,
      status: 'active',
      genres: ['Hip Hop', 'R&B', 'Trap'],
      royaltyShare: 20,
      members: [
        { id: 4, name: 'The Midnight Collective', role: 'founder', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop' }
      ]
    }
  ];

  // Données pour le marketplace des labels
  const allLabels = [
    ...userLabels,
    {
      id: 3,
      name: 'Indie Collective',
      description: 'Collectif d\'artistes indépendants partageant une vision commune',
      logo: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=100&h=100&fit=crop',
      founded: '2023-11-20',
      totalArtists: 15,
      totalReleases: 45,
      totalRevenue: 78300,
      monthlyGrowth: 15.2,
      status: 'recruiting',
      genres: ['Indie Rock', 'Alternative', 'Shoegaze'],
      royaltyShare: 12,
      isOpenToApplications: true
    },
    {
      id: 4,
      name: 'Bass Nation Records',
      description: 'Le label de référence pour la bass music et les genres adjacents',
      logo: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
      founded: '2023-08-05',
      totalArtists: 12,
      totalReleases: 67,
      totalRevenue: 95200,
      monthlyGrowth: 18.9,
      status: 'active',
      genres: ['Dubstep', 'Future Bass', 'Drum & Bass'],
      royaltyShare: 18,
      isOpenToApplications: false
    }
  ];

  const CreateLabelForm = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="labelName">Nom du Label *</Label>
            <Input id="labelName" placeholder="ex: Cosmic Beats Records" />
          </div>
          
          <div>
            <Label htmlFor="labelGenres">Genres Musicaux *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez les genres" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronic">Electronic</SelectItem>
                <SelectItem value="hiphop">Hip Hop</SelectItem>
                <SelectItem value="rock">Rock</SelectItem>
                <SelectItem value="pop">Pop</SelectItem>
                <SelectItem value="ambient">Ambient</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="royaltyShare">Part du Label (%) *</Label>
            <Input id="royaltyShare" type="number" min="5" max="50" defaultValue="15" />
            <p className="text-sm text-muted-foreground mt-1">
              Pourcentage des royalties prélevé par le label (recommandé: 10-20%)
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="openApplications" />
            <Label htmlFor="openApplications">Accepter les candidatures d'artistes</Label>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="labelLogo">Logo du Label</Label>
            <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
              <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                Glissez votre logo ici ou cliquez pour sélectionner
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                PNG, JPG jusqu'à 5MB (recommandé: 400x400px)
              </p>
            </div>
          </div>

          <div>
            <Label htmlFor="labelWebsite">Site Web (optionnel)</Label>
            <Input id="labelWebsite" placeholder="https://votre-label.com" />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="labelDescription">Description du Label *</Label>
        <Textarea 
          id="labelDescription" 
          placeholder="Décrivez la vision, le style musical et les valeurs de votre label..."
          rows={4}
        />
      </div>

      <div className="bg-nest-gold/5 p-4 rounded-lg">
        <h4 className="font-medium text-nest-blue mb-2">💡 Conseils pour créer un label réussi</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• Définissez clairement votre identité musicale</li>
          <li>• Fixez un pourcentage équitable pour attirer les artistes</li>
          <li>• Créez un logo professionnel et mémorable</li>
          <li>• Rédigez une description engageante qui inspire confiance</li>
        </ul>
      </div>

      <div className="flex justify-end space-x-3">
        <Button variant="outline" onClick={() => setShowCreateModal(false)}>
          Annuler
        </Button>
        <Button className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
          Créer le Label
        </Button>
      </div>
    </div>
  );

  const LabelDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Labels Créés</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">{userLabels.length}</div>
            <p className="text-xs text-green-600">+1 ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Artistes Totaux</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">
              {userLabels.reduce((sum, label) => sum + label.totalArtists, 0)}
            </div>
            <p className="text-xs text-blue-600">Dans vos labels</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenus Totaux</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">
              €{userLabels.reduce((sum, label) => sum + label.totalRevenue, 0).toLocaleString()}
            </div>
            <p className="text-xs text-green-600">+{Math.round(userLabels.reduce((sum, label) => sum + label.monthlyGrowth, 0) / userLabels.length)}% ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sorties Totales</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-nest-blue">
              {userLabels.reduce((sum, label) => sum + label.totalReleases, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Toutes plateformes</p>
          </CardContent>
        </Card>
      </div>

      {/* Labels List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-nest-blue">Mes Labels</h3>
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue"
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouveau Label
          </Button>
        </div>

        {userLabels.map((label) => (
          <Card key={label.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img 
                    src={label.logo} 
                    alt={label.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold text-nest-blue">{label.name}</h4>
                      <Badge className="bg-green-100 text-green-800">
                        {label.status === 'active' ? 'Actif' : 'Recrutement'}
                      </Badge>
                      <div className="flex space-x-1">
                        {label.genres.slice(0, 2).map((genre, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {genre}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{label.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Artistes:</span>
                        <span className="ml-1 font-medium">{label.totalArtists}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Sorties:</span>
                        <span className="ml-1 font-medium">{label.totalReleases}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Revenus:</span>
                        <span className="ml-1 font-medium">€{label.totalRevenue.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Croissance:</span>
                        <span className="ml-1 font-medium text-green-600">+{label.monthlyGrowth}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Members Preview */}
              <Separator className="my-4" />
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Membres du Label</span>
                  <Button variant="outline" size="sm">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Inviter
                  </Button>
                </div>
                <div className="flex space-x-2">
                  {label.members.map((member) => (
                    <div key={member.id} className="flex items-center space-x-2">
                      <img 
                        src={member.avatar} 
                        alt={member.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="text-xs">
                        <div className="font-medium">{member.name}</div>
                        <div className="text-muted-foreground flex items-center">
                          {member.role === 'founder' && <Crown className="h-3 w-3 mr-1 text-nest-gold" />}
                          {member.role === 'founder' ? 'Fondateur' : 'Artiste'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const LabelsMarketplace = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-nest-blue mb-2">Marketplace des Labels</h3>
        <p className="text-muted-foreground">Découvrez les labels de la communauté et postulez pour les rejoindre</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allLabels.filter(label => !userLabels.some(ul => ul.id === label.id)).map((label) => (
          <Card key={label.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <img 
                  src={label.logo} 
                  alt={label.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h4 className="font-semibold text-nest-blue mb-1">{label.name}</h4>
                <div className="flex justify-center space-x-1 mb-2">
                  {label.genres.slice(0, 2).map((genre, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {genre}
                    </Badge>
                  ))}
                </div>
                {label.isOpenToApplications && (
                  <Badge className="bg-green-100 text-green-800 mb-2">
                    Recrute Activement
                  </Badge>
                )}
              </div>

              <p className="text-sm text-muted-foreground text-center mb-4">
                {label.description}
              </p>

              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div className="text-center">
                  <div className="font-medium text-nest-blue">{label.totalArtists}</div>
                  <div className="text-muted-foreground">Artistes</div>
                </div>
                <div className="text-center">
                  <div className="font-medium text-nest-blue">{label.totalReleases}</div>
                  <div className="text-muted-foreground">Sorties</div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Part du label:</span>
                  <span className="font-medium">{label.royaltyShare}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Croissance:</span>
                  <span className="font-medium text-green-600">+{label.monthlyGrowth}%</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  disabled={!label.isOpenToApplications}
                >
                  {label.isOpenToApplications ? 'Postuler' : 'Fermé'}
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-nest-blue mb-2">Gestion des Labels</h1>
        <p className="text-muted-foreground">Créez et gérez vos labels musicaux sur la blockchain</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dashboard">Mes Labels</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard">
          <LabelDashboard />
        </TabsContent>

        <TabsContent value="marketplace">
          <LabelsMarketplace />
        </TabsContent>

        <TabsContent value="analytics">
          <div className="text-center py-12">
            <Award className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-muted-foreground mb-2">Analytics Avancées</h3>
            <p className="text-muted-foreground">Fonctionnalité en développement - Bientôt disponible</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Label Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-nest-gold" />
              <span>Créer un Nouveau Label</span>
            </DialogTitle>
            <DialogDescription>
              Lancez votre propre label musical sur LabelNest et commencez à recruter des artistes
            </DialogDescription>
          </DialogHeader>
          <CreateLabelForm />
        </DialogContent>
      </Dialog>
    </div>
  );
}