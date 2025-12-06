import React, { useState } from 'react';
import { X, Calendar, Users, Clock, MapPin, DollarSign, CreditCard, User, Phone, Mail, UtensilsCrossed, Coffee, Soup, Pizza, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';

interface Restaurant {
  id: number;
  name: string;
  mealType: 'desayuno' | 'almuerzo' | 'refrigerio';
  price: number;
  description: string;
  rating: number;
}

interface TourBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tour: {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: string;
    difficulty: string;
    location: string;
    capacity: number;
    rating: number;
    reviews: number;
    image: string;
  };
  type?: 'ruta' | 'paquete';
  availableRestaurants?: Restaurant[];
}

export function TourBookingModal({ isOpen, onClose, tour, type = 'ruta', availableRestaurants = [] }: TourBookingModalProps) {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: '',
    participants: 1,
    specialRequests: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    emergencyContact: '',
    emergencyPhone: '',
    paymentMethod: 'full',
    selectedRestaurants: [] as number[]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Mock restaurants for routes - only shown for 'ruta' type
  const mockRestaurants: Restaurant[] = type === 'ruta' ? (availableRestaurants.length > 0 ? availableRestaurants : [
    {
      id: 1,
      name: 'Café del Sendero',
      mealType: 'desayuno',
      price: 20000,
      description: 'Desayuno típico colombiano con café orgánico',
      rating: 4.7
    },
    {
      id: 2,
      name: 'El Mirador',
      mealType: 'almuerzo',
      price: 32000,
      description: 'Almuerzo completo con vista panorámica',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Sabores del Páramo',
      mealType: 'refrigerio',
      price: 15000,
      description: 'Refrigerio con productos locales',
      rating: 4.6
    }
  ]) : [];
  
  const totalSteps = type === 'ruta' && mockRestaurants.length > 0 ? 4 : 3;

  const handleInputChange = (field: string, value: any) => {
    setBookingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTotal = () => {
    const basePrice = tour.price * bookingData.participants;
    const restaurantsCost = bookingData.selectedRestaurants.reduce((total, restaurantId) => {
      const restaurant = mockRestaurants.find(r => r.id === restaurantId);
      return total + (restaurant ? restaurant.price * bookingData.participants : 0);
    }, 0);
    return basePrice + restaurantsCost;
  };
  
  const toggleRestaurant = (restaurantId: number) => {
    setBookingData(prev => ({
      ...prev,
      selectedRestaurants: prev.selectedRestaurants.includes(restaurantId)
        ? prev.selectedRestaurants.filter(id => id !== restaurantId)
        : [...prev.selectedRestaurants, restaurantId]
    }));
  };
  
  const getMealTypeIcon = (type: string) => {
    switch(type) {
      case 'desayuno': return Coffee;
      case 'almuerzo': return Soup;
      case 'refrigerio': return Pizza;
      default: return UtensilsCrossed;
    }
  };
  
  const getMealTypeColor = (type: string) => {
    switch(type) {
      case 'desayuno': return 'bg-orange-100 text-orange-700';
      case 'almuerzo': return 'bg-green-100 text-green-700';
      case 'refrigerio': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!bookingData.date || bookingData.participants < 1) {
        toast.error('Por favor completa todos los campos obligatorios');
        return;
      }
    } else if (step === 2) {
      if (!bookingData.contactName || !bookingData.contactPhone || !bookingData.contactEmail) {
        toast.error('Por favor completa la información de contacto');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePreviousStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate booking creation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('¡Reserva creada exitosamente!', {
      description: 'Recibirás un correo con los detalles de tu reserva y las instrucciones de pago.'
    });
    
    setIsSubmitting(false);
    onClose();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil':
        return 'bg-green-100 text-green-800';
      case 'Moderado':
        return 'bg-yellow-100 text-yellow-800';
      case 'Difícil':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] bg-white shadow-xl border-2 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
          <div>
            <CardTitle className="text-xl">Reservar {type === 'ruta' ? 'Ruta' : 'Paquete'}</CardTitle>
            <p className="text-sm text-muted-foreground">Paso {step} de {totalSteps}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-red-100"
          >
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>

        <CardContent className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Tour Summary */}
          <div className="bg-green-50 p-4 rounded-lg mb-6">
            <div className="flex items-center space-x-4">
              <img
                src={tour.image}
                alt={tour.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-green-800">{tour.name}</h3>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {tour.location}
                  </div>
                  <Badge className={getDifficultyColor(tour.difficulty)}>
                    {tour.difficulty}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">
                  ${tour.price.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">por persona</p>
              </div>
            </div>
          </div>

          {/* Step 1: Fecha y Participantes */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Detalles de la Reserva</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha del Tour *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="participants">Número de Participantes *</Label>
                    <Select onValueChange={(value: string) => handleInputChange('participants', parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: Math.min(tour.capacity, 10) }, (_, i) => (
                          <SelectItem key={i + 1} value={(i + 1).toString()}>
                            {i + 1} persona{i + 1 > 1 ? 's' : ''}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2 mt-4">
                  <Label htmlFor="specialRequests">Solicitudes Especiales (opcional)</Label>
                  <Textarea
                    id="specialRequests"
                    placeholder="Dietas especiales, alergias, necesidades de accesibilidad, etc."
                    value={bookingData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Selección de Restaurantes (solo para rutas) */}
          {step === 2 && type === 'ruta' && mockRestaurants.length > 0 && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <UtensilsCrossed className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-semibold">Servicios de Alimentación Opcionales</h4>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800">
                    Puedes agregar servicios de alimentación a tu ruta. Estos son opcionales y se sumarán al costo total de tu reserva.
                  </p>
                </div>

                <div className="space-y-4">
                  {mockRestaurants.map((restaurant) => {
                    const MealIcon = getMealTypeIcon(restaurant.mealType);
                    const isSelected = bookingData.selectedRestaurants.includes(restaurant.id);
                    
                    return (
                      <div 
                        key={restaurant.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          isSelected 
                            ? 'border-emerald-500 bg-emerald-50' 
                            : 'border-gray-200 hover:border-emerald-300'
                        }`}
                        onClick={() => toggleRestaurant(restaurant.id)}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() => toggleRestaurant(restaurant.id)}
                              className="mt-1"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <h5 className="font-medium text-gray-900">{restaurant.name}</h5>
                                <Badge variant="secondary" className={getMealTypeColor(restaurant.mealType)}>
                                  <MealIcon className="w-3 h-3 mr-1" />
                                  {restaurant.mealType.charAt(0).toUpperCase() + restaurant.mealType.slice(1)}
                                </Badge>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-emerald-600">
                                  ${restaurant.price.toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500">por persona</p>
                              </div>
                            </div>
                            
                            <p className="text-sm text-gray-600 mb-2">{restaurant.description}</p>
                            
                            <div className="flex items-center gap-1">
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < Math.floor(restaurant.rating)
                                        ? 'text-amber-400 fill-current'
                                        : 'text-gray-300'
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                              <span className="text-sm text-gray-600 ml-1">{restaurant.rating}</span>
                            </div>
                            
                            {isSelected && (
                              <div className="mt-3 pt-3 border-t border-emerald-200">
                                <p className="text-sm text-emerald-700">
                                  Subtotal: ${(restaurant.price * bookingData.participants).toLocaleString()} 
                                  <span className="text-xs text-emerald-600"> ({bookingData.participants} persona{bookingData.participants > 1 ? 's' : ''})</span>
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {bookingData.selectedRestaurants.length === 0 && (
                  <div className="text-center py-4 text-gray-500 text-sm">
                    No has seleccionado ningún servicio de alimentación. Puedes continuar sin estos servicios opcionales.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3 (or 2 if no restaurants): Información de Contacto */}
          {((step === 3 && type === 'ruta' && mockRestaurants.length > 0) || (step === 2 && (type === 'paquete' || mockRestaurants.length === 0))) && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Información de Contacto</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Nombre Completo *</Label>
                    <Input
                      id="contactName"
                      placeholder="Juan Pérez"
                      value={bookingData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Teléfono *</Label>
                    <Input
                      id="contactPhone"
                      placeholder="+57 300 123 4567"
                      value={bookingData.contactPhone}
                      onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="contactEmail">Correo Electrónico *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="juan@email.com"
                      value={bookingData.contactEmail}
                      onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                    />
                  </div>
                </div>

                <Separator className="my-6" />

                <h5 className="font-medium mb-4">Contacto de Emergencia</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">Nombre</Label>
                    <Input
                      id="emergencyContact"
                      placeholder="María García"
                      value={bookingData.emergencyContact}
                      onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Teléfono</Label>
                    <Input
                      id="emergencyPhone"
                      placeholder="+57 301 234 5678"
                      value={bookingData.emergencyPhone}
                      onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 (or 3): Resumen y Pago */}
          {step === totalSteps && (
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-4">Resumen de la Reserva</h4>
                
                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                  <div className="flex justify-between">
                    <span>{type === 'ruta' ? 'Ruta:' : 'Paquete:'}</span>
                    <span className="font-medium">{tour.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fecha:</span>
                    <span className="font-medium">{bookingData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Participantes:</span>
                    <span className="font-medium">{bookingData.participants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Contacto:</span>
                    <span className="font-medium">{bookingData.contactName}</span>
                  </div>
                  
                  {/* Selected Restaurants */}
                  {bookingData.selectedRestaurants.length > 0 && (
                    <div className="pt-3 border-t border-gray-300">
                      <span className="block text-sm font-medium mb-2">Servicios de Alimentación:</span>
                      <div className="space-y-2">
                        {bookingData.selectedRestaurants.map(restaurantId => {
                          const restaurant = mockRestaurants.find(r => r.id === restaurantId);
                          if (!restaurant) return null;
                          const MealIcon = getMealTypeIcon(restaurant.mealType);
                          return (
                            <div key={restaurantId} className="flex items-center justify-between bg-white p-2 rounded">
                              <div className="flex items-center gap-2">
                                <MealIcon className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm">{restaurant.name}</span>
                              </div>
                              <span className="text-sm font-medium text-emerald-600">
                                ${(restaurant.price * bookingData.participants).toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  
                  {bookingData.specialRequests && (
                    <div className="pt-3 border-t border-gray-300">
                      <span className="block text-sm font-medium mb-1">Solicitudes especiales:</span>
                      <span className="text-sm text-muted-foreground">{bookingData.specialRequests}</span>
                    </div>
                  )}
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <h5 className="font-medium">Método de Pago</h5>
                  <Select onValueChange={(value: string) => handleInputChange('paymentMethod', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar método de pago" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Pago completo</SelectItem>
                      <SelectItem value="partial">Abono del 50%</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                    {/* Price Breakdown */}
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>{type === 'ruta' ? 'Ruta' : 'Paquete'} ({bookingData.participants} persona{bookingData.participants > 1 ? 's' : ''}):</span>
                        <span>${(tour.price * bookingData.participants).toLocaleString()}</span>
                      </div>
                      {bookingData.selectedRestaurants.length > 0 && (
                        <div className="flex justify-between">
                          <span>Alimentación ({bookingData.selectedRestaurants.length} servicio{bookingData.selectedRestaurants.length > 1 ? 's' : ''}):</span>
                          <span>${bookingData.selectedRestaurants.reduce((total, restaurantId) => {
                            const restaurant = mockRestaurants.find(r => r.id === restaurantId);
                            return total + (restaurant ? restaurant.price * bookingData.participants : 0);
                          }, 0).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                    
                    <Separator className="bg-blue-200" />
                    
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Total a pagar:</span>
                      <span className="text-xl font-bold text-green-600">
                        ${calculateTotal().toLocaleString()}
                      </span>
                    </div>
                    {bookingData.paymentMethod === 'partial' && (
                      <p className="text-sm text-blue-700 pt-2">
                        Abono inicial: ${(calculateTotal() * 0.5).toLocaleString()} | 
                        Saldo: ${(calculateTotal() * 0.5).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>

        {/* Navigation Buttons */}
        <div className="p-6 border-t bg-gray-50 flex justify-between">
          <Button
            variant="outline"
            onClick={step === 1 ? onClose : handlePreviousStep}
            disabled={isSubmitting}
          >
            {step === 1 ? 'Cancelar' : 'Anterior'}
          </Button>
          
          {step < totalSteps ? (
            <Button
              onClick={handleNextStep}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              Siguiente
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? 'Procesando...' : 'Confirmar Reserva'}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}