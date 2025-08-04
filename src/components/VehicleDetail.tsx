import React from 'react';
import { X, Calendar, Fuel, Settings, Star, Phone, Mail, MapPin, Check } from 'lucide-react';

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

interface VehicleDetailProps {
  vehicle: Vehicle;
  onClose: () => void;
}

const VehicleDetail: React.FC<VehicleDetailProps> = ({ vehicle, onClose }) => {
  const features = [
    'Climatisation automatique',
    'GPS intégré',
    'Sièges en cuir',
    'Système audio premium',
    'Caméra de recul',
    'Régulateur de vitesse',
    'Phares LED',
    'Jantes alliage 18"'
  ];

  const images = [
    vehicle.image,
    'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl max-h-[90vh] overflow-y-auto w-full">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">{vehicle.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={images[0]}
                  alt={vehicle.name}
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    vehicle.type === 'sale' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {vehicle.type === 'sale' ? 'À Vendre' : 'Location'}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {images.slice(1).map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`${vehicle.name} ${index + 2}`}
                    className="w-full h-24 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                  />
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{vehicle.name}</h1>
                    <p className="text-gray-600 text-lg">{vehicle.brand}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                      {vehicle.price.toLocaleString('fr-FR')}€
                    </div>
                    <div className="text-gray-500">
                      {vehicle.type === 'rental' ? 'par jour' : 'prix ferme'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(vehicle.rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">({vehicle.rating}/5)</span>
                </div>
              </div>

              {/* Specifications */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Caractéristiques</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-500">Année</div>
                      <div className="font-semibold">{vehicle.year}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Fuel className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-500">Carburant</div>
                      <div className="font-semibold">{vehicle.fuel}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Settings className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-500">Transmission</div>
                      <div className="font-semibold">{vehicle.transmission}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-500">Disponibilité</div>
                      <div className="font-semibold">Immédiate</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Équipements inclus</h3>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-4">Contactez-nous</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5" />
                    <span>01 23 45 67 89</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5" />
                    <span>contact@autoelite.fr</span>
                  </div>
                </div>
                <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold mt-4 hover:bg-gray-100 transition-colors">
                  {vehicle.type === 'sale' ? 'Demander un devis' : 'Réserver maintenant'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;