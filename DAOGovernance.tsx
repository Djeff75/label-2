import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Vote, Users, Clock, TrendingUp, Plus, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function DAOGovernance() {
  const userVotingPower = 12500; // $NEST tokens
  const totalVotingPower = 2850000;

  const activeProposals = [
    {
      id: 1,
      title: 'Réduction des frais de commission à 2%',
      description: 'Proposition de réduire les frais de commission de la plateforme de 3% à 2% pour attirer plus d\'artistes.',
      author: '0x742d...5f1e',
      status: 'active',
      votesFor: 156000,
      votesAgainst: 89000,
      totalVotes: 245000,
      endDate: '2025-02-15',
      daysLeft: 5,
      category: 'Économie',
      quorum: 300000
    },
    {
      id: 2,
      title: 'Intégration avec Chainlink Oracles',
      description: 'Ajouter l\'intégration avec Chainlink pour obtenir des données de streaming plus précises et en temps réel.',
      author: '0x9f4e...7a1b',
      status: 'active',
      votesFor: 298000,
      votesAgainst: 45000,
      totalVotes: 343000,
      endDate: '2025-02-18',
      daysLeft: 8,
      category: 'Technique',
      quorum: 300000
    },
    {
      id: 3,
      title: 'Programme d\'ambassadeurs communautaires',
      description: 'Lancer un programme d\'ambassadeurs avec des récompenses en $NEST pour promouvoir la plateforme.',
      author: '0x1a2b...3c4d',
      status: 'active',
      votesFor: 127000,
      votesAgainst: 203000,
      totalVotes: 330000,
      endDate: '2025-02-20',
      daysLeft: 10,
      category: 'Marketing',
      quorum: 300000
    }
  ];

  const pastProposals = [
    {
      id: 4,
      title: 'Audit de sécurité trimestrielle',
      description: 'Mise en place d\'audits de sécurité trimestriels pour tous les smart contracts.',
      status: 'passed',
      votesFor: 567000,
      votesAgainst: 123000,
      totalVotes: 690000,
      endDate: '2025-01-30',
      category: 'Sécurité'
    },
    {
      id: 5,
      title: 'Support multi-chaînes',
      description: 'Étendre la plateforme pour supporter Ethereum et Polygon en plus de NestChain.',
      status: 'rejected',
      votesFor: 198000,
      votesAgainst: 456000,
      totalVotes: 654000,
      endDate: '2025-01-25',
      category: 'Technique'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-blue-100 text-blue-800">Actif</Badge>;
      case 'passed':
        return <Badge className="bg-green-100 text-green-800">Adopté</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rejeté</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Économie':
        return 'text-nest-gold bg-nest-gold/10';
      case 'Technique':
        return 'text-blue-600 bg-blue-100';
      case 'Marketing':
        return 'text-green-600 bg-green-100';
      case 'Sécurité':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const calculateProgress = (votesFor: number, totalVotes: number) => {
    return totalVotes > 0 ? (votesFor / totalVotes) * 100 : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-nest-blue">Gouvernance DAO</h1>
          <p className="text-muted-foreground">Participez aux décisions importantes de LabelNest</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Proposition
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer une Nouvelle Proposition</DialogTitle>
              <DialogDescription>
                Soumettez une proposition pour améliorer la plateforme LabelNest
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Titre de la proposition</Label>
                <Input id="title" placeholder="ex: Réduction des frais de commission" />
              </div>
              <div>
                <Label htmlFor="category">Catégorie</Label>
                <select id="category" className="w-full p-2 border rounded-md">
                  <option value="economie">Économie</option>
                  <option value="technique">Technique</option>
                  <option value="marketing">Marketing</option>
                  <option value="securite">Sécurité</option>
                </select>
              </div>
              <div>
                <Label htmlFor="description">Description détaillée</Label>
                <Textarea 
                  id="description" 
                  placeholder="Décrivez votre proposition et ses bénéfices pour la communauté..."
                  rows={6}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline">Annuler</Button>
                <Button className="bg-nest-gold hover:bg-nest-gold/90 text-nest-blue">
                  Soumettre Proposition
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Voting Power */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Vote className="h-5 w-5 text-nest-gold" />
            <span>Votre Pouvoir de Vote</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-bold text-nest-blue">{userVotingPower.toLocaleString()} $NEST</div>
              <div className="text-sm text-muted-foreground">Tokens de gouvernance</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-nest-blue">
                {((userVotingPower / totalVotingPower) * 100).toFixed(3)}%
              </div>
              <div className="text-sm text-muted-foreground">Part du vote total</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-nest-blue">8</div>
              <div className="text-sm text-muted-foreground">Propositions votées</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList>
          <TabsTrigger value="active">Propositions Actives</TabsTrigger>
          <TabsTrigger value="past">Historique</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          {activeProposals.map((proposal) => (
            <Card key={proposal.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-nest-blue">{proposal.title}</CardTitle>
                      {getStatusBadge(proposal.status)}
                      <Badge variant="outline" className={getCategoryColor(proposal.category)}>
                        {proposal.category}
                      </Badge>
                    </div>
                    <CardDescription className="text-base">{proposal.description}</CardDescription>
                    <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                      <span>Par {proposal.author}</span>
                      <span>•</span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{proposal.daysLeft} jours restants</span>
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Vote Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-green-600">Pour: {proposal.votesFor.toLocaleString()} $NEST</span>
                      <span className="text-red-600">Contre: {proposal.votesAgainst.toLocaleString()} $NEST</span>
                    </div>
                    <div className="relative">
                      <Progress value={calculateProgress(proposal.votesFor, proposal.totalVotes)} className="h-3" />
                      <div 
                        className="absolute top-0 right-0 h-3 bg-red-200 rounded-r-full"
                        style={{ width: `${calculateProgress(proposal.votesAgainst, proposal.totalVotes)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{proposal.totalVotes.toLocaleString()} votes totaux</span>
                      <span>Quorum: {proposal.quorum.toLocaleString()} {proposal.totalVotes >= proposal.quorum ? '✅' : '❌'}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <Button className="flex-1 bg-green-600 hover:bg-green-700">
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Voter Pour
                    </Button>
                    <Button variant="outline" className="flex-1 border-red-600 text-red-600 hover:bg-red-50">
                      <XCircle className="mr-2 h-4 w-4" />
                      Voter Contre
                    </Button>
                    <Button variant="outline">
                      Détails
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="past" className="space-y-6">
          {pastProposals.map((proposal) => (
            <Card key={proposal.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <CardTitle className="text-nest-blue">{proposal.title}</CardTitle>
                      {getStatusBadge(proposal.status)}
                      <Badge variant="outline" className={getCategoryColor(proposal.category)}>
                        {proposal.category}
                      </Badge>
                    </div>
                    <CardDescription>{proposal.description}</CardDescription>
                    <div className="text-sm text-muted-foreground mt-2">
                      Terminé le {proposal.endDate}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-6 text-sm">
                    <span className="text-green-600">Pour: {proposal.votesFor.toLocaleString()}</span>
                    <span className="text-red-600">Contre: {proposal.votesAgainst.toLocaleString()}</span>
                    <span className="text-muted-foreground">Total: {proposal.totalVotes.toLocaleString()}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    Voir Résultats
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Propositions Totales</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-nest-blue">23</div>
                <p className="text-xs text-muted-foreground">+3 ce mois</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taux d'Adoption</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-nest-blue">73%</div>
                <p className="text-xs text-green-600">+5% vs mois dernier</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Participation</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-nest-blue">34%</div>
                <p className="text-xs text-blue-600">des détenteurs $NEST</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Votes Moyens</CardTitle>
                <Vote className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-nest-blue">425K</div>
                <p className="text-xs text-muted-foreground">$NEST par proposition</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Votre Historique de Vote</CardTitle>
              <CardDescription>Vos dernières participations aux votes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <div>
                    <div className="font-medium">Audit de sécurité trimestrielle</div>
                    <div className="text-sm text-muted-foreground">Voté Pour • 12,500 $NEST</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Adopté</Badge>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <div>
                    <div className="font-medium">Support multi-chaînes</div>
                    <div className="text-sm text-muted-foreground">Voté Contre • 12,500 $NEST</div>
                  </div>
                  <Badge className="bg-red-100 text-red-800">Rejeté</Badge>
                </div>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <div className="font-medium">Programme d'incitation développeurs</div>
                    <div className="text-sm text-muted-foreground">Voté Pour • 12,500 $NEST</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Adopté</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}