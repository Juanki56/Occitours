import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  MapPin,
  Users,
  Home,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockFarms } from '../utils/mockData';

interface FarmsManagementProps {
  canDelete?: boolean; // Admin puede eliminar, Asesor no
}

export function FarmsManagement({ canDelete = true }: FarmsManagementProps) {
  const [farms, setFarms] = useState(mockFarms);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedFarm, setSelectedFarm] = useState<any>(null);
  
  const itemsPerPage = 4;

  // Filtrar fincas
  const filteredFarms = farms.filter(farm => {
    const matchesSearch = farm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         farm.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = locationFilter === 'all' || farm.location.includes(locationFilter);
    const matchesStatus = statusFilter === 'all' || farm.status === statusFilter;
    
    return matchesSearch && matchesLocation && matchesStatus;
  });

  // Paginación
  const totalPages = Math.ceil(filteredFarms.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFarms = filteredFarms.slice(startIndex, endIndex);

  // Cambiar página
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Cambiar estado de finca
  const handleStatusChange = (farmId: string, newStatus: string) => {
    setFarms(farms.map(farm => 
      farm.id === farmId ? { ...farm, status: newStatus } : farm
    ));
  };

  // Acciones
  const handleView = (farm: any) => {
    setSelectedFarm(farm);
    setIsViewModalOpen(true);
  };

  const handleEdit = (farm: any) => {
    setSelectedFarm(farm);
    setIsEditModalOpen(true);
  };

  const handleDelete = (farm: any) => {
    setFarms(farms.filter(f => f.id !== farm.id));
  };

  const handleCreate = () => {
    setIsCreateModalOpen(true);
  };

  // Obtener badge de estado
  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      active: { label: 'Activa', className: 'bg-green-100 text-green-800 hover:bg-green-100' },
      inactive: { label: 'Inactiva', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' },
      maintenance: { label: 'Mantenimiento', className: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100' },
      available: { label: 'Disponible', className: 'bg-blue-100 text-blue-800 hover:bg-blue-100' },
    };
    
    const config = statusConfig[status] || statusConfig.active;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  // Formulario de crear/editar
  const FarmForm = ({ farm, onClose, isEdit }: { farm?: any; onClose: () => void; isEdit?: boolean }) => {
    const [formData, setFormData] = useState(farm || {
      name: '',
      location: '',
      area: '',
      capacity: '',
      pricePerNight: '',
      owner: '',
      image: '',
      status: 'active'
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (isEdit && farm) {
        setFarms(farms.map(f => f.id === farm.id ? { ...f, ...formData } : f));
      } else {
        const newFarm = {
          ...formData,
          id: `farm-${Date.now()}`,
          rating: 4.5,
          image: formData.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400'
        };
        setFarms([...farms, newFarm]);
      }
      
      onClose();
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <Label htmlFor="name">Nombre de la Finca *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ej: Finca El Paraíso"
              required
            />
          </div>

          <div>
            <Label htmlFor="location">Ubicación *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Ej: Zona Cafetera"
              required
            />
          </div>

          <div>
            <Label htmlFor="area">Área</Label>
            <Input
              id="area"
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              placeholder="Ej: 5 hectáreas"
            />
          </div>

          <div>
            <Label htmlFor="capacity">Capacidad (personas) *</Label>
            <Input
              id="capacity"
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              placeholder="Ej: 20"
              required
            />
          </div>

          <div>
            <Label htmlFor="pricePerNight">Precio por Noche *</Label>
            <Input
              id="pricePerNight"
              type="number"
              value={formData.pricePerNight}
              onChange={(e) => setFormData({ ...formData, pricePerNight: e.target.value })}
              placeholder="Ej: 150000"
              required
            />
          </div>

          <div>
            <Label htmlFor="owner">Propietario</Label>
            <Input
              id="owner"
              value={formData.owner}
              onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
              placeholder="Nombre del propietario"
            />
          </div>

          <div>
            <Label htmlFor="status">Estado</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => setFormData({ ...formData, status: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Activa</SelectItem>
                <SelectItem value="inactive">Inactiva</SelectItem>
                <SelectItem value="maintenance">Mantenimiento</SelectItem>
                <SelectItem value="available">Disponible</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="col-span-2">
            <Label htmlFor="image">URL de Imagen</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">
            {isEdit ? 'Guardar Cambios' : 'Crear Finca'}
          </Button>
        </DialogFooter>
      </form>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header con filtros y búsqueda */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-4 rounded-lg shadow-sm border border-green-200"
      >
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          {/* Búsqueda */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-700 w-4 h-4" />
            <Input
              placeholder="Buscar fincas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-green-300 focus:border-green-500"
            />
          </div>

          {/* Filtro de ubicación */}
          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger className="w-full sm:w-48 border-green-300">
              <SelectValue placeholder="Ubicación" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las ubicaciones</SelectItem>
              <SelectItem value="Zona Cafetera">Zona Cafetera</SelectItem>
              <SelectItem value="Llanos">Llanos Orientales</SelectItem>
              <SelectItem value="Bosque">Bosque Andino</SelectItem>
              <SelectItem value="Valle">Valle del Cauca</SelectItem>
            </SelectContent>
          </Select>

          {/* Filtro de estado */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40 border-green-300">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Activa</SelectItem>
              <SelectItem value="inactive">Inactiva</SelectItem>
              <SelectItem value="maintenance">Mantenimiento</SelectItem>
              <SelectItem value="available">Disponible</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Botón de crear */}
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreate} className="bg-green-700 hover:bg-green-800">
              <Plus className="w-4 h-4 mr-2" />
              Crear Finca
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Crear Nueva Finca</DialogTitle>
              <DialogDescription>
                Complete los campos para registrar una nueva finca en el sistema.
              </DialogDescription>
            </DialogHeader>
            <FarmForm onClose={() => setIsCreateModalOpen(false)} />
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Lista de Fincas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {currentFarms.length > 0 ? (
          currentFarms.map((farm, index) => (
            <motion.div
              key={farm.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-green-200 hover:border-green-400">
                <div className="flex">
                  {/* Imagen */}
                  <div className="w-40 h-40 flex-shrink-0">
                    <ImageWithFallback
                      src={farm.image}
                      alt={farm.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">{farm.name}</h3>
                        <div className="flex items-center text-sm text-gray-600 mb-1">
                          <MapPin className="w-3 h-3 mr-1" />
                          {farm.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Users className="w-3 h-3 mr-1" />
                          {farm.capacity} personas
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg text-green-600">
                          ${farm.pricePerNight?.toLocaleString() || 'N/A'}
                        </p>
                        <p className="text-xs text-gray-500">por noche</p>
                      </div>
                    </div>

                    {/* Estado con Switch */}
                    <div className="mb-3 flex items-center gap-2">
                      <Switch
                        checked={farm.status === 'active'}
                        onCheckedChange={(checked) => 
                          handleStatusChange(farm.id, checked ? 'active' : 'inactive')
                        }
                        className="data-[state=checked]:bg-green-600"
                      />
                      <span className="text-sm text-gray-700">
                        {farm.status === 'active' ? 'Activa' : 'Inactiva'}
                      </span>
                    </div>

                    {/* Acciones */}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleView(farm)}
                        className="flex-1"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Ver
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEdit(farm)}
                        className="flex-1"
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        Editar
                      </Button>
                      {canDelete && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Eliminar finca?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta acción no se puede deshacer. Se eliminará permanentemente la finca "{farm.name}".
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(farm)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Eliminar
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-2 text-center py-12">
            <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No se encontraron fincas</p>
          </div>
        )}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mt-6"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="border-green-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => handlePageChange(page)}
              className={
                currentPage === page
                  ? "bg-green-600 hover:bg-green-700"
                  : "border-green-300 hover:bg-green-50"
              }
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="border-green-300"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>
      )}

      {/* Modal de Ver Detalles */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalles de la Finca</DialogTitle>
            <DialogDescription>
              Información completa de la finca seleccionada.
            </DialogDescription>
          </DialogHeader>
          {selectedFarm && (
            <div className="space-y-4">
              <div className="aspect-video rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={selectedFarm.image}
                  alt={selectedFarm.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Nombre</Label>
                  <p className="font-medium">{selectedFarm.name}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Ubicación</Label>
                  <p className="font-medium">{selectedFarm.location}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Área</Label>
                  <p className="font-medium">{selectedFarm.area || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Capacidad</Label>
                  <p className="font-medium">{selectedFarm.capacity} personas</p>
                </div>
                <div>
                  <Label className="text-gray-500">Precio por Noche</Label>
                  <p className="font-medium text-green-600">
                    ${selectedFarm.pricePerNight?.toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-500">Propietario</Label>
                  <p className="font-medium">{selectedFarm.owner || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Estado</Label>
                  <div className="mt-1">{getStatusBadge(selectedFarm.status)}</div>
                </div>
                <div>
                  <Label className="text-gray-500">Rating</Label>
                  <p className="font-medium">⭐ {selectedFarm.rating || 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de Editar */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Finca</DialogTitle>
            <DialogDescription>
              Modifique los campos que desee actualizar.
            </DialogDescription>
          </DialogHeader>
          {selectedFarm && (
            <FarmForm
              farm={selectedFarm}
              onClose={() => setIsEditModalOpen(false)}
              isEdit
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}