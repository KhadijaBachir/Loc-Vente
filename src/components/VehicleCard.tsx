import React from 'react';
import { Calendar, Fuel, Settings, Star, Eye } from 'lucide-react';

interface Vehicle {
  id: number;
  name: string;
  brand: string;
  price: number;
  year: number;
  fuel: string;
  transmission: string;
  image: string;
  rating: number;
  type: 'sale' | 'rental';
}

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onViewDetails }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
      <div className="relative overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            vehicle.type === 'sale' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {vehicle.type === 'sale' ? 'À Vendre' : 'Location'}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{vehicle.rating}</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onViewDetails(vehicle)}
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center space-x-2"
          >
            <Eye className="h-4 w-4" />
            <span>Voir détails</span>
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {vehicle.name}
            </h3>
            <p className="text-gray-600">{vehicle.brand}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">
              {vehicle.price.toLocaleString('fr-FR')}€
            </div>
            <div className="text-sm text-gray-500">
              {vehicle.type === 'rental' ? '/jour' : ''}
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Fuel className="h-4 w-4" />
            <span>{vehicle.fuel}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Settings className="h-4 w-4" />
            <span>{vehicle.transmission}</span>
          </div>
        </div>
        
        <button
          onClick={() => onViewDetails(vehicle)}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
        >
          {vehicle.type === 'sale' ? 'Demander un devis' : 'Réserver maintenant'}
        </button>
      </div>
    </div>
  );
};

export default VehicleCard;