import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import VehicleCard from './VehicleCard';
import VehicleDetail from './VehicleDetail';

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

interface VehicleCatalogProps {
  type: 'sale' | 'rental';
}

const VehicleCatalog: React.FC<VehicleCatalogProps> = ({ type }) => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [yearRange, setYearRange] = useState([2015, 2024]);
  const [showFilters, setShowFilters] = useState(false);

  const vehicles: Vehicle[] = [
    {
      id: 1,
      name: 'BMW Série 3',
      brand: 'BMW',
      price: type === 'sale' ? 35000 : 150,
      year: 2022,
      fuel: 'Essence',
      transmission: 'Automatique',
      image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.8,
      type
    },
    {
      id: 2,
      name: 'Audi A4',
      brand: 'Audi',
      price: type === 'sale' ? 42000 : 180,
      year: 2023,
      fuel: 'Diesel',
      transmission: 'Automatique',
      image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.7,
      type
    },
    {
      id: 3,
      name: 'Mercedes Classe C',
      brand: 'Mercedes',
      price: type === 'sale' ? 38000 : 160,
      year: 2022,
      fuel: 'Hybride',
      transmission: 'Automatique',
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.9,
      type
    },
    {
      id: 4,
      name: 'Volkswagen Golf',
      brand: 'Volkswagen',
      price: type === 'sale' ? 25000 : 90,
      year: 2021,
      fuel: 'Essence',
      transmission: 'Manuelle',
      image: 'https://images.pexels.com/photos/18471354/pexels-photo-18471354.jpeg',
      rating: 4.5,
      type
    },
    {
      id: 5,
      name: 'Tesla Model 3',
      brand: 'Tesla',
      price: type === 'sale' ? 45000 : 200,
      year: 2023,
      fuel: 'Électrique',
      transmission: 'Automatique',
      image: 'https://thumbs.dreamstime.com/b/tesla-model-s-white-car-front-view-rome-italy-66680893.jpg',
      rating: 4.8,
      type
    },
    {
      id: 6,
      name: 'Peugeot 3008',
      brand: 'Peugeot',
      price: type === 'sale' ? 32000 : 120,
      year: 2022,
      fuel: 'Diesel',
      transmission: 'Automatique',
      image: 'https://images.pexels.com/photos/892522/pexels-photo-892522.jpeg',
      rating: 4.6,
      type
    }
  ];

  const brands = Array.from(new Set(vehicles.map(v => v.brand)));
  const fuels = Array.from(new Set(vehicles.map(v => v.fuel)));

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = !selectedBrand || vehicle.brand === selectedBrand;
      const matchesFuel = !selectedFuel || vehicle.fuel === selectedFuel;
      const matchesPrice = vehicle.price >= priceRange[0] && vehicle.price <= priceRange[1];
      const matchesYear = vehicle.year >= yearRange[0] && vehicle.year <= yearRange[1];

      return matchesSearch && matchesBrand && matchesFuel && matchesPrice && matchesYear;
    });
  }, [vehicles, searchTerm, selectedBrand, selectedFuel, priceRange, yearRange]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {type === 'sale' ? 'Véhicules à Vendre' : 'Véhicules en Location'}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {type === 'sale' 
              ? 'Découvrez notre sélection de véhicules de qualité à des prix compétitifs'
              : 'Louez le véhicule parfait pour vos besoins, à la journée ou plus longtemps'
            }
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Rechercher par marque ou modèle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span>Filtres</span>
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Marque</label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Toutes les marques</option>
                    {brands.map(brand => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Carburant</label>
                  <select
                    value={selectedFuel}
                    onChange={(e) => setSelectedFuel(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Tous types</option>
                    {fuels.map(fuel => (
                      <option key={fuel} value={fuel}>{fuel}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix max ({type === 'sale' ? '€' : '€/jour'})
                  </label>
                  <input
                    type="range"
                    min={type === 'sale' ? 20000 : 50}
                    max={type === 'sale' ? 80000 : 300}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600 mt-1">
                    {priceRange[1].toLocaleString('fr-FR')}€{type === 'rental' ? '/jour' : ''}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Année min</label>
                  <input
                    type="range"
                    min={2015}
                    max={2024}
                    value={yearRange[0]}
                    onChange={(e) => setYearRange([parseInt(e.target.value), yearRange[1]])}
                    className="w-full"
                  />
                  <div className="text-sm text-gray-600 mt-1">{yearRange[0]}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            {filteredVehicles.length} véhicule{filteredVehicles.length > 1 ? 's' : ''} trouvé{filteredVehicles.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Vehicles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map(vehicle => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewDetails={setSelectedVehicle}
            />
          ))}
        </div>

        {filteredVehicles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun véhicule trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche</p>
          </div>
        )}

        {/* Vehicle Detail Modal */}
        {selectedVehicle && (
          <VehicleDetail
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
          />
        )}
      </div>
    </div>
  );
};

export default VehicleCatalog;