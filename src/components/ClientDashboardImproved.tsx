import React, { useState } from 'react';
import { useAuth } from '../App';
import { motion } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Star, 
  Clock, 
  Users,
  Package,
  CreditCard,
  Heart,
  Eye,
  TreePine,
  Route,
  Building,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Plus,
  Award,
  Camera,
  MessageCircle,
  Download,
  TrendingUp,
  DollarSign,
  Phone,
  Mail
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './ui/table';
import { DashboardLayout, DashboardSection, DashboardGrid } from './DashboardLayout';
import { 
  mockPackages,
  mockFarms,
  mockRoutes,
  mockBookings,
  mockSales
} from '../utils/adminMockData';

export function ClientDashboardImproved() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Client's data filtered by user
  const myBookings = mockBookings.filter(booking => 
    booking.clientName === user?.name || booking.clientEmail === user?.email
  );
  
  const mySales = mockSales.filter(sale => 
    sale.clientName === user?.name || sale.clientEmail === user?.email
  );

  // Mock favorites (would come from user preferences)
  const myFavorites = [
    { ...mockPackages[0], type: 'paquete' },
    { ...mockFarms[0], type: 'finca' },
    { ...mockRoutes[0], type: 'ruta' }
  ];

  // Client statistics
  const clientStats = {
    totalBookings: myBookings.length,
    completedBookings: myBookings.filter(b => b.status === 'Confirmada').length,
    totalSpent: mySales.reduce((sum, sale) => sum + sale.totalAmount, 0),
    favoriteServices: myFavorites.length,
    loyaltyPoints: 245,
    memberSince: '2023'
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-green-800">¡Bienvenido, {user?.name}!</h2>
        <Badge variant="outline" className="bg-green-50 text-green-700">
          Cliente Premium
        </Badge>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="w-8 h-8 text-white/80" />
              <div>
                <p className="text-sm text-green-100">Mis Reservas</p>
                <p className="text-2xl font-semibold">{clientStats.totalBookings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card className="bg-white border-green-200 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Completadas</p>
                <p className="text-2xl font-semibold text-green-700">{clientStats.completedBookings}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="bg-gradient-to-br from-green-600 to-emerald-700 text-white border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-8 h-8 text-white/80" />
              <div>
                <p className="text-sm text-green-100">Total Gastado</p>
                <p className="text-2xl font-semibold">${clientStats.totalSpent.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="bg-white border-green-200 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Award className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Puntos</p>
                <p className="text-2xl font-semibold text-green-700">{clientStats.loyaltyPoints}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        </motion.div>
      </div>

      {/* Recent Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Próximas Reservas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myBookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Package className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{booking.packageName}</p>
                      <p className="text-sm text-gray-600">{booking.date} - {booking.participants} personas</p>
                    </div>
                  </div>
                  <Badge variant={booking.status === 'Confirmada' ? 'default' : 'outline'}>
                    {booking.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Mis Favoritos</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myFavorites.slice(0, 3).map((favorite, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      {favorite.type === 'paquete' && <Package className="w-5 h-5 text-red-600" />}
                      {favorite.type === 'finca' && <Building className="w-5 h-5 text-red-600" />}
                      {favorite.type === 'ruta' && <Route className="w-5 h-5 text-red-600" />}
                    </div>
                    <div>
                      <p className="font-medium">{favorite.name}</p>
                      <p className="text-sm text-gray-600 capitalize">{favorite.type}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full" onClick={() => setActiveTab('favorites')}>
                Ver Todos los Favoritos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Loyalty Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="w-5 h-5" />
            <span>Programa de Lealtad</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Progreso hacia el siguiente nivel</span>
              <span className="text-sm text-gray-600">{clientStats.loyaltyPoints}/500 puntos</span>
            </div>
            <Progress value={(clientStats.loyaltyPoints / 500) * 100} className="h-2" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>Cliente Premium</span>
              <span>Cliente VIP</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Mis Reservas</h3>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Reserva
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Servicio</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Participantes</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {myBookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{booking.packageName}</p>
                      <p className="text-sm text-gray-600">Guía: {booking.guide}</p>
                    </div>
                  </TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>{booking.participants}</TableCell>
                  <TableCell>${booking.total.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={booking.status === 'Confirmada' ? 'default' : 'outline'}>
                      {booking.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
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

  const renderFavorites = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Mis Favoritos</h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myFavorites.map((favorite, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 rounded-t-lg flex items-center justify-center">
              {favorite.type === 'paquete' && <Package className="w-12 h-12 text-green-600" />}
              {favorite.type === 'finca' && <Building className="w-12 h-12 text-green-600" />}
              {favorite.type === 'ruta' && <Route className="w-12 h-12 text-green-600" />}
            </div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium">{favorite.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">{favorite.description}</p>
                  <div className="flex items-center mt-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm ml-1">{favorite.rating || '4.5'}</span>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                </Button>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="text-lg font-semibold text-green-600">
                  ${favorite.price?.toLocaleString() || 'Consultar'}
                </div>
                <Button size="sm">
                  Ver Detalles
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Mi Perfil</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Información Personal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-green-100 text-green-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-medium">{user?.name}</h4>
                <p className="text-sm text-gray-600">{user?.email}</p>
                <Badge variant="outline" className="mt-1">Cliente desde {clientStats.memberSince}</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Teléfono</label>
                <div className="flex items-center space-x-2 mt-1">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{user?.phone || 'No registrado'}</span>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <div className="flex items-center space-x-2 mt-1">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{user?.email}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Estadísticas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{clientStats.loyaltyPoints}</div>
              <div className="text-sm text-gray-600">Puntos de Lealtad</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold">{clientStats.totalBookings}</div>
                <div className="text-xs text-gray-600">Reservas</div>
              </div>
              <div>
                <div className="text-lg font-semibold">{myFavorites.length}</div>
                <div className="text-xs text-gray-600">Favoritos</div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="text-center">
                <div className="text-lg font-semibold">${clientStats.totalSpent.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Gastado</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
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
            <TabsList className="grid w-full grid-cols-2 bg-gradient-to-r from-green-50 to-white border border-green-200">
              <TabsTrigger 
                value="overview"
                className="data-[state=active]:bg-green-700 data-[state=active]:text-white transition-all duration-200"
              >
                Resumen
              </TabsTrigger>
              <TabsTrigger 
                value="favorites"
                className="data-[state=active]:bg-green-700 data-[state=active]:text-white transition-all duration-200"
              >
                Favoritos
              </TabsTrigger>
            </TabsList>

          <TabsContent value="overview">
            {renderOverview()}
          </TabsContent>

          <TabsContent value="favorites">
            {renderFavorites()}
          </TabsContent>
        </Tabs>
        </motion.div>
      </DashboardSection>
    </DashboardLayout>
  );
}