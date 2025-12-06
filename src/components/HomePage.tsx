import React from 'react';
import { ArrowRight, Star, MapPin, Clock, Users, Shield, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getFeaturedRoutes } from '../utils/mockData';
import heroImage from 'figma:asset/d8d3bc172f99829d8ecd1672db5f890e39054e24.png';

interface HomePageProps {
  onViewChange: (view: string, itemId?: string) => void;
}

export function HomePage({ onViewChange }: HomePageProps) {
  const featuredRoutes = getFeaturedRoutes();
  const featuredRoute = featuredRoutes[0]; // Primera ruta destacada

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={heroImage}
            alt="Paisaje montañoso colombiano con senderista contemplando la naturaleza"
            className="w-full h-full object-cover"
            style={{ filter: 'saturate(0.8) opacity(0.9)' }}
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl mb-6 text-white">
            Descubre la
            <span className="text-green-400 block">Naturaleza Colombiana</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Aventuras únicas en paisajes espectaculares con guías expertos y experiencias auténticas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => onViewChange('routes')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
            >
              Explorar Rutas
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => onViewChange('farms')}
              className="border-white text-white hover:bg-white hover:text-green-800 px-8 py-3 text-lg"
            >
              Ver Fincas
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Route Section */}
      {featuredRoute && (
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl mb-4 text-gray-800">Ruta Destacada</h2>
              <p className="text-xl text-gray-600">La experiencia más popular de esta temporada</p>
            </div>
            
            <Card className="overflow-hidden bg-white shadow-xl">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-full">
                  <ImageWithFallback
                    src={featuredRoute.image}
                    alt={featuredRoute.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-green-600 text-white">
                    Destacado
                  </Badge>
                </div>
                
                <CardContent className="p-8 flex flex-col justify-center">
                  <h3 className="text-3xl mb-4 text-gray-800">{featuredRoute.name}</h3>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    {featuredRoute.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{featuredRoute.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">Máx. {featuredRoute.maxGroupSize}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{featuredRoute.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{featuredRoute.difficulty}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl text-green-600">
                        ${featuredRoute.price.toLocaleString()}
                      </span>
                      <span className="text-gray-500 ml-2">por persona</span>
                    </div>
                    <Button 
                      onClick={() => onViewChange('route-detail', featuredRoute.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Ver Detalles
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-800">¿Por qué elegirnos?</h2>
            <p className="text-xl text-gray-600">Experiencias únicas con los más altos estándares de calidad</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl mb-4 text-gray-800">Seguridad Garantizada</h3>
              <p className="text-gray-600">
                Guías certificados y equipos de seguridad de primera calidad para todas nuestras actividades.
              </p>
            </Card>
            
            <Card className="text-center p-8 border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-4 text-gray-800">Grupos Pequeños</h3>
              <p className="text-gray-600">
                Experiencias personalizadas con grupos reducidos para una mejor conexión con la naturaleza.
              </p>
            </Card>
            
            <Card className="text-center p-8 border-none shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-4 text-gray-800">Destinos Únicos</h3>
              <p className="text-gray-600">
                Acceso exclusivo a lugares vírgenes y paisajes espectaculares fuera del turismo tradicional.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">¿Listo para tu próxima aventura?</h2>
          <p className="text-xl mb-8 text-green-100">
            Descubre paisajes únicos y vive experiencias inolvidables en la naturaleza colombiana
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onViewChange('routes')}
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
            >
              Explorar Rutas
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onViewChange('farms')}
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3"
            >
              Ver Fincas
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}