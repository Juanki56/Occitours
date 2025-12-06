import React, { useState } from 'react';
import { useAuth } from '../App';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Users, 
  Calendar, 
  CheckCircle,
  Clock,
  Star,
  Route,
  Package,
  AlertTriangle,
  Navigation,
  Camera,
  Settings,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  MessageCircle,
  Phone,
  Mail,
  Award,
  TreePine,
  Building,
  Shield,
  FileText,
  DollarSign,
  TrendingUp,
  Download,
  Loader2,
  AlertCircle,
  Bus,
  UserCheck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { DashboardLayout, DashboardSection, DashboardGrid } from './DashboardLayout';
import { toast } from 'sonner';
import { ProgrammingManagement } from './ProgrammingManagement';

interface GuideDashboardImprovedProps {
  initialTab?: string;
}

interface RouteAssignment {
  id: string;
  type: 'route' | 'package';
  name: string;
  description: string;
  difficulty?: string;
  distance?: string;
  duration?: string;
  price: number;
  status: 'Activa' | 'Inactiva';
  guideStatus: 'available' | 'unavailable';
  nextScheduled?: string;
  totalBookings: number;
  lastClient?: string;
}

interface PastClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string;
  lastServiceDate: string;
  serviceName: string;
  serviceType: 'route' | 'package';
  participants: number;
  totalServices: number;
  rating: number;
  totalSpent: number;
  notes?: string;
}

export function GuideDashboardImproved({ initialTab = 'overview' }: GuideDashboardImprovedProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedRoute, setSelectedRoute] = useState<RouteAssignment | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Rutas y paquetes asignados al guía
  const myRoutes: RouteAssignment[] = [
    {
      id: '1',
      type: 'package',
      name: 'Tour Cafetero Premium',
      description: 'Paquete completo que incluye visita a 3 fincas cafeteras, degustación profesional y almuerzo típico',
      difficulty: 'Fácil',
      duration: '10 horas',
      price: 450000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-10-27',
      totalBookings: 24,
      lastClient: 'Juan Carlos Pérez'
    },
    {
      id: '2',
      type: 'route',
      name: 'Ruta de los Colibríes',
      description: 'Experiencia de avistamiento de aves en reserva natural con caminata guiada',
      difficulty: 'Moderado',
      distance: '8 km',
      duration: '5 horas',
      price: 65000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-10-28',
      totalBookings: 18,
      lastClient: 'María González'
    },
    {
      id: '3',
      type: 'route',
      name: 'Sendero del Café y las Mariposas',
      description: 'Ruta ecológica que combina plantaciones de café con mariposario natural',
      difficulty: 'Fácil',
      distance: '6 km',
      duration: '6 horas',
      price: 85000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-02',
      totalBookings: 15,
      lastClient: 'Andrea López'
    },
    {
      id: '4',
      type: 'package',
      name: 'Aventura Extrema Full Day',
      description: 'Paquete de aventura con rafting, canopy, rappel y almuerzo campestre',
      difficulty: 'Avanzado',
      duration: '12 horas',
      price: 1200000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-05',
      totalBookings: 12,
      lastClient: 'Miguel Ángel Torres'
    },
    {
      id: '5',
      type: 'route',
      name: 'Cascadas del Bosque Nublado',
      description: 'Caminata de alta montaña hacia cascadas escondidas en bosque nublado',
      difficulty: 'Avanzado',
      distance: '14 km',
      duration: '11 horas',
      price: 425000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-08',
      totalBookings: 9,
      lastClient: 'Carlos Mendoza'
    },
    {
      id: '6',
      type: 'package',
      name: 'Experiencia Cultural Indígena',
      description: 'Paquete cultural con visita a comunidad indígena, ritual tradicional y artesanías',
      difficulty: 'Fácil',
      duration: '9 horas',
      price: 540000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-10',
      totalBookings: 8,
      lastClient: 'Isabella Fernández'
    },
    {
      id: '7',
      type: 'route',
      name: 'Sendero de los Frailejones',
      description: 'Ruta de páramo alto para observación de frailejones y fauna endémica',
      difficulty: 'Moderado',
      distance: '10 km',
      duration: '7 horas',
      price: 340000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-12',
      totalBookings: 11,
      lastClient: 'Fernando Ruiz'
    },
    {
      id: '8',
      type: 'package',
      name: 'Experiencia Nocturna en la Selva',
      description: 'Paquete de aventura nocturna con caminata, observación de fauna y fogata',
      difficulty: 'Moderado',
      duration: '6.5 horas',
      price: 950000,
      status: 'Activa',
      guideStatus: 'available',
      nextScheduled: '2025-11-15',
      totalBookings: 7,
      lastClient: 'Valentina Morales'
    }
  ];

  // Clientes atendidos en rutas y paquetes pasados
  const pastClients: PastClient[] = [
    {
      id: '1',
      name: 'Juan Carlos Pérez Rodríguez',
      email: 'juan.perez@email.com',
      phone: '+57 320 555 0123',
      document: '1234567890',
      lastServiceDate: '2025-09-15',
      serviceName: 'Tour Cafetero Premium',
      serviceType: 'package',
      participants: 4,
      totalServices: 3,
      rating: 5.0,
      totalSpent: 1350000,
      notes: 'Cliente VIP, muy satisfecho con el servicio'
    },
    {
      id: '2',
      name: 'María González Sánchez',
      email: 'maria.g@email.com',
      phone: '+57 310 555 0456',
      document: '9876543210',
      lastServiceDate: '2025-09-20',
      serviceName: 'Ruta de los Colibríes',
      serviceType: 'route',
      participants: 2,
      totalServices: 2,
      rating: 4.9,
      totalSpent: 130000,
      notes: 'Observadora de aves experimentada'
    },
    {
      id: '3',
      name: 'Andrea López Ramírez',
      email: 'andrea.lopez@email.com',
      phone: '+57 318 555 0654',
      document: '4445556660',
      lastServiceDate: '2025-09-22',
      serviceName: 'Sendero del Café y las Mariposas',
      serviceType: 'route',
      participants: 3,
      totalServices: 1,
      rating: 4.8,
      totalSpent: 255000,
      notes: 'Grupo vegetariano, muy amables'
    },
    {
      id: '4',
      name: 'Miguel Ángel Torres',
      email: 'miguel.torres@email.com',
      phone: '+57 300 555 0321',
      document: '7778889990',
      lastServiceDate: '2025-09-25',
      serviceName: 'Aventura Extrema Full Day',
      serviceType: 'package',
      participants: 8,
      totalServices: 2,
      rating: 5.0,
      totalSpent: 2400000,
      notes: 'Excelente grupo de aventureros'
    },
    {
      id: '5',
      name: 'Carlos Mendoza Suárez',
      email: 'carlos.mendoza@email.com',
      phone: '+57 315 555 0987',
      document: '3334445550',
      lastServiceDate: '2025-09-28',
      serviceName: 'Cascadas del Bosque Nublado',
      serviceType: 'route',
      participants: 5,
      totalServices: 1,
      rating: 4.7,
      totalSpent: 425000,
      notes: 'Grupo experimentado en montañismo'
    },
    {
      id: '6',
      name: 'Isabella Fernández',
      email: 'isabella.f@email.com',
      phone: '+57 310 555 0246',
      document: '6667778880',
      lastServiceDate: '2025-10-01',
      serviceName: 'Experiencia Cultural Indígena',
      serviceType: 'package',
      participants: 6,
      totalServices: 1,
      rating: 4.9,
      totalSpent: 540000,
      notes: 'Familia multigeneracional'
    },
    {
      id: '7',
      name: 'Fernando Ruiz García',
      email: 'fernando.ruiz@email.com',
      phone: '+57 320 555 0135',
      document: '9998887770',
      lastServiceDate: '2025-10-05',
      serviceName: 'Sendero de los Frailejones',
      serviceType: 'route',
      participants: 4,
      totalServices: 2,
      rating: 4.8,
      totalSpent: 680000,
      notes: 'Familia interesada en botánica'
    },
    {
      id: '8',
      name: 'Valentina Morales',
      email: 'valentina.m@email.com',
      phone: '+57 310 555 0579',
      document: '4445556660',
      lastServiceDate: '2025-10-08',
      serviceName: 'Experiencia Nocturna en la Selva',
      serviceType: 'package',
      participants: 10,
      totalServices: 1,
      rating: 5.0,
      totalSpent: 950000,
      notes: 'Grupo joven muy entusiasta'
    },
    {
      id: '9',
      name: 'Roberto Silva Vargas',
      email: 'r.silva@email.com',
      phone: '+57 315 555 0789',
      document: '5551234567',
      lastServiceDate: '2025-10-10',
      serviceName: 'Tour Cafetero Premium',
      serviceType: 'package',
      participants: 6,
      totalServices: 1,
      rating: 4.6,
      totalSpent: 480000,
      notes: 'Familia numerosa, requieren ritmo pausado'
    },
    {
      id: '10',
      name: 'Laura Martínez Castro',
      email: 'laura.m@email.com',
      phone: '+57 300 555 0321',
      document: '7778889990',
      lastServiceDate: '2025-10-12',
      serviceName: 'Ruta de los Colibríes',
      serviceType: 'route',
      participants: 2,
      totalServices: 3,
      rating: 5.0,
      totalSpent: 390000,
      notes: 'Cliente frecuente, fotógrafa profesional'
    },
    {
      id: '11',
      name: 'Diego Castro Hernández',
      email: 'diego.castro@email.com',
      phone: '+57 318 555 0864',
      document: '2223334440',
      lastServiceDate: '2025-10-14',
      serviceName: 'Aventura Extrema Full Day',
      serviceType: 'package',
      participants: 4,
      totalServices: 1,
      rating: 4.9,
      totalSpent: 1200000,
      notes: 'Grupo corporativo de team building'
    },
    {
      id: '12',
      name: 'Patricia Gómez Ruiz',
      email: 'patricia.gomez@email.com',
      phone: '+57 315 555 0975',
      document: '1112223330',
      lastServiceDate: '2025-10-16',
      serviceName: 'Sendero del Café y las Mariposas',
      serviceType: 'route',
      participants: 3,
      totalServices: 2,
      rating: 4.7,
      totalSpent: 510000,
      notes: 'Amigas viajeras frecuentes'
    }
  ];

  // Guide statistics
  const guideStats = {
    totalTours: myRoutes.reduce((sum, route) => sum + route.totalBookings, 0),
    activeRoutes: myRoutes.filter(r => r.status === 'Activa').length,
    totalClients: pastClients.length,
    averageRating: (pastClients.reduce((sum, client) => sum + client.rating, 0) / pastClients.length).toFixed(1),
    totalRevenue: pastClients.reduce((sum, client) => sum + client.totalSpent, 0),
    upcomingTours: myRoutes.filter(r => r.nextScheduled).length
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleChangeStatus = (routeId: string, newStatus: 'available' | 'unavailable') => {
    const route = myRoutes.find(r => r.id === routeId);
    if (route) {
      toast.success(`Estado de "${route.name}" cambiado a ${newStatus === 'available' ? 'Disponible' : 'No Disponible'}`);
    }
  };

  const handleViewDetails = (route: RouteAssignment) => {
    setSelectedRoute(route);
    setShowDetailsDialog(true);
  };

  const handleDownload = async (route: RouteAssignment) => {
    setIsDownloading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success(`Información de "${route.name}" descargada`);
    setIsDownloading(false);
  };

  const getDifficultyColor = (difficulty?: string) => {
    if (!difficulty) return 'bg-gray-100 text-gray-700';
    switch (difficulty.toLowerCase()) {
      case 'fácil': return 'bg-emerald-100 text-emerald-700';
      case 'moderado': return 'bg-amber-100 text-amber-700';
      case 'avanzado': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Filtrar rutas por búsqueda
  const filteredRoutes = myRoutes.filter(route =>
    route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
          Panel del Guía - {user?.name}
        </h2>
        <Badge className="bg-emerald-600 text-white px-4 py-2">
          <Award className="w-4 h-4 mr-2" />
          Guía Certificado
        </Badge>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-gradient-to-br from-emerald-500 to-green-600 text-white border-0 shadow-lg hover:shadow-xl transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-emerald-100">Tours Totales</p>
                  <p className="text-3xl mt-2">{guideStats.totalTours}</p>
                  <p className="text-xs text-emerald-100 mt-2">{guideStats.activeRoutes} rutas activas</p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Route className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Clientes Atendidos</p>
                  <p className="text-3xl text-emerald-600 mt-2">{guideStats.totalClients}</p>
                  <p className="text-xs text-gray-600 mt-2">Total histórico</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Rating Promedio</p>
                  <p className="text-3xl text-emerald-600 mt-2">{guideStats.averageRating}</p>
                  <div className="flex items-center mt-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.floor(Number(guideStats.averageRating))
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <Star className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Ingresos Generados</p>
                  <p className="text-2xl text-emerald-600 mt-2">
                    ${(guideStats.totalRevenue / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-xs text-gray-600 mt-2">Total servicios</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <DollarSign className="w-8 h-8 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid grid-cols-1 gap-6">
        <Card className="shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-emerald-50">
            <CardTitle className="text-blue-800 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Clientes Recientes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {pastClients.slice(0, 4).map((client) => (
                <div key={client.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-white to-blue-50 border border-blue-100 rounded-lg hover:shadow-md transition-all">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-emerald-100 text-emerald-600">
                        {client.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-gray-900">{client.name}</p>
                      <p className="text-sm text-gray-600">{client.serviceName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{client.rating}</span>
                  </div>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full border-blue-200 text-blue-700 hover:bg-blue-50" 
                onClick={() => setActiveTab('clients')}
              >
                Ver Todos los Clientes
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card className="shadow-lg border-0">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-emerald-50">
          <CardTitle className="text-purple-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Rendimiento General
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl text-emerald-600">{guideStats.upcomingTours}</div>
              <div className="text-sm text-gray-600 mt-1">Tours Próximos</div>
              <Progress value={75} className="mt-3 h-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl text-blue-600">{guideStats.averageRating}</div>
              <div className="text-sm text-gray-600 mt-1">Rating Promedio</div>
              <div className="flex items-center justify-center mt-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.floor(Number(guideStats.averageRating))
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-purple-600">98%</div>
              <div className="text-sm text-gray-600 mt-1">Tasa de Finalización</div>
              <Progress value={98} className="mt-3 h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderRoutes = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
          Mis Rutas y Paquetes Asignados
        </h3>
        <div className="flex space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input 
              placeholder="Buscar rutas o paquetes..." 
              className="pl-10 w-64 border-emerald-200 focus:border-emerald-500" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoutes.map((route, index) => (
          <motion.div
            key={route.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="h-full hover:shadow-xl transition-all border-0 shadow-lg overflow-hidden">
              <div className={`h-2 ${route.type === 'route' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl ${route.type === 'route' ? 'bg-emerald-100' : 'bg-blue-100'}`}>
                      {route.type === 'route' ? (
                        <Route className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <Package className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {route.type === 'route' ? 'Ruta' : 'Paquete'}
                    </Badge>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h4 className="text-gray-900 mb-2">{route.name}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{route.description}</p>
                  </div>
                  
                  {/* Details */}
                  <div className="space-y-2">
                    {route.difficulty && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Dificultad:</span>
                        <Badge className={getDifficultyColor(route.difficulty)} variant="outline">
                          {route.difficulty}
                        </Badge>
                      </div>
                    )}
                    {route.distance && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Distancia:</span>
                        <span className="text-gray-900">{route.distance}</span>
                      </div>
                    )}
                    {route.duration && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Duración:</span>
                        <span className="text-gray-900">{route.duration}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Total Reservas:</span>
                      <span className="text-emerald-600">{route.totalBookings} tours</span>
                    </div>
                    {route.nextScheduled && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Próximo Tour:</span>
                        <span className="text-gray-900">
                          {new Date(route.nextScheduled).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' })}
                        </span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Status Selector */}
                  <div className="space-y-2">
                    <label className="text-sm text-gray-600">Mi Disponibilidad:</label>
                    <Select
                      value={route.guideStatus}
                      onValueChange={(value) => handleChangeStatus(route.id, value as 'available' | 'unavailable')}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                            Disponible
                          </div>
                        </SelectItem>
                        <SelectItem value="unavailable">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-red-500" />
                            No Disponible
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price & Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="text-xl text-emerald-600">
                      {formatCurrency(route.price)}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewDetails(route)}
                        className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDownload(route)}
                        disabled={isDownloading}
                        className="border-blue-200 text-blue-700 hover:bg-blue-50"
                      >
                        {isDownloading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Download className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderClients = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
          Clientes Atendidos en Rutas y Paquetes
        </h3>
        <Badge className="bg-emerald-100 text-emerald-700 px-4 py-2">
          {pastClients.length} clientes totales
        </Badge>
      </div>

      <Card className="shadow-xl border-0">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-emerald-50 to-green-50">
                <TableHead>Cliente</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Último Servicio</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Participantes</TableHead>
                <TableHead>Total Servicios</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Total Gastado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pastClients.map((client) => (
                <TableRow key={client.id} className="hover:bg-emerald-50/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback className="bg-emerald-100 text-emerald-600">
                          {client.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p>{client.name}</p>
                        <p className="text-sm text-gray-600">Doc: {client.document}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Phone className="w-3 h-3 mr-1 text-gray-400" />
                        {client.phone}
                      </div>
                      <div className="flex items-center text-sm">
                        <Mail className="w-3 h-3 mr-1 text-gray-400" />
                        {client.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-gray-900">{client.serviceName}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(client.lastServiceDate).toLocaleDateString('es-CO', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={client.serviceType === 'route' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}>
                      {client.serviceType === 'route' ? 'Ruta' : 'Paquete'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{client.participants}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-emerald-100 text-emerald-700">
                      {client.totalServices} {client.totalServices === 1 ? 'servicio' : 'servicios'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{client.rating.toFixed(1)}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-emerald-600">{formatCurrency(client.totalSpent)}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-emerald-200 hover:bg-emerald-50">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="border-blue-200 hover:bg-blue-50">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <DashboardLayout>
      <DashboardSection>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-emerald-50 to-white border border-emerald-200">
              <TabsTrigger 
                value="overview"
                className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white transition-all duration-200"
              >
                Resumen
              </TabsTrigger>
              <TabsTrigger 
                value="routes"
                className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white transition-all duration-200"
              >
                Mis Rutas
              </TabsTrigger>
              <TabsTrigger 
                value="clients"
                className="data-[state=active]:bg-emerald-700 data-[state=active]:text-white transition-all duration-200"
              >
                Clientes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              {renderOverview()}
            </TabsContent>

            <TabsContent value="routes">
              {renderRoutes()}
            </TabsContent>

            <TabsContent value="clients">
              {renderClients()}
            </TabsContent>
          </Tabs>
        </motion.div>
      </DashboardSection>

      {/* Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-emerald-700 flex items-center gap-2">
              {selectedRoute?.type === 'route' ? <Route className="w-5 h-5" /> : <Package className="w-5 h-5" />}
              Detalles de {selectedRoute?.type === 'route' ? 'la Ruta' : 'el Paquete'}
            </DialogTitle>
            <DialogDescription>{selectedRoute?.name}</DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-4">
            {selectedRoute && (
              <div className="space-y-4 py-4">
                <Card className="border-emerald-200 bg-emerald-50/50">
                  <CardContent className="p-4">
                    <h4 className="text-emerald-800 mb-3">Información General</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tipo:</span>
                        <Badge>{selectedRoute.type === 'route' ? 'Ruta' : 'Paquete'}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Descripción:</span>
                        <span className="text-gray-900 text-right max-w-md">{selectedRoute.description}</span>
                      </div>
                      {selectedRoute.difficulty && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Dificultad:</span>
                          <Badge className={getDifficultyColor(selectedRoute.difficulty)}>
                            {selectedRoute.difficulty}
                          </Badge>
                        </div>
                      )}
                      {selectedRoute.distance && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Distancia:</span>
                          <span className="text-gray-900">{selectedRoute.distance}</span>
                        </div>
                      )}
                      {selectedRoute.duration && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Duración:</span>
                          <span className="text-gray-900">{selectedRoute.duration}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-600">Precio:</span>
                        <span className="text-emerald-600">{formatCurrency(selectedRoute.price)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-blue-200 bg-blue-50/50">
                  <CardContent className="p-4">
                    <h4 className="text-blue-800 mb-3">Estadísticas</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total de Reservas:</span>
                        <span className="text-gray-900">{selectedRoute.totalBookings} tours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Estado:</span>
                        <Badge className={selectedRoute.status === 'Activa' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'}>
                          {selectedRoute.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Mi Disponibilidad:</span>
                        <Badge className={selectedRoute.guideStatus === 'available' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}>
                          {selectedRoute.guideStatus === 'available' ? 'Disponible' : 'No Disponible'}
                        </Badge>
                      </div>
                      {selectedRoute.nextScheduled && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Próximo Tour:</span>
                          <span className="text-gray-900">
                            {new Date(selectedRoute.nextScheduled).toLocaleDateString('es-CO', {
                              weekday: 'long',
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                      {selectedRoute.lastClient && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Último Cliente:</span>
                          <span className="text-gray-900">{selectedRoute.lastClient}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </ScrollArea>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowDetailsDialog(false)}>
              Cerrar
            </Button>
            <Button 
              onClick={() => {
                if (selectedRoute) {
                  handleDownload(selectedRoute);
                }
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar Info
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}