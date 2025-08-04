import React from 'react';
import { Shield, Clock, Users, Award, Wrench, CreditCard, Phone, MapPin } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Shield,
      title: 'Garantie Totale',
      description: 'Tous nos véhicules sont garantis avec une couverture complète',
      features: ['Garantie mécanique 2 ans', 'Assistance 24h/24', 'Véhicule de remplacement']
    },
    {
      icon: Wrench,
      title: 'Maintenance Incluse',
      description: 'Service de maintenance complet pour nos véhicules de location',
      features: ['Révisions périodiques', 'Réparations d\'urgence', 'Entretien complet']
    },
    {
      icon: CreditCard,
      title: 'Financement Flexible',
      description: 'Solutions de financement adaptées à votre budget',
      features: ['Crédit auto', 'Leasing', 'Location longue durée']
    },
    {
      icon: Clock,
      title: 'Service Rapide',
      description: 'Processus simplifié pour une expérience client optimale',
      features: ['Réservation en ligne', 'Livraison à domicile', 'Récupération 24h/24']
    }
  ];

  const stats = [
    { number: '1000+', label: 'Clients Satisfaits' },
    { number: '500+', label: 'Véhicules Disponibles' },
    { number: '15+', label: 'Années d\'Expérience' },
    { number: '99%', label: 'Taux de Satisfaction' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nos Services</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Découvrez l'ensemble de nos services pensés pour vous offrir la meilleure expérience
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-xl">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 mb-16 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Pourquoi nous faire confiance ?</h2>
            <p className="text-blue-100 text-lg">Des chiffres qui parlent de notre expertise</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
            <p className="text-gray-600 text-lg">Un processus simple en 4 étapes</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Choisissez',
                description: 'Sélectionnez le véhicule qui vous correspond'
              },
              {
                step: '2',
                title: 'Contactez',
                description: 'Prenez contact avec nos conseillers experts'
              },
              {
                step: '3',
                title: 'Finalisez',
                description: 'Signez les documents et finalisez votre dossier'
              },
              {
                step: '4',
                title: 'Profitez',
                description: 'Récupérez votre véhicule et profitez-en !'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Une question ? Besoin d'aide ?</h2>
          <p className="text-gray-600 mb-6">Notre équipe est à votre disposition pour vous accompagner</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center space-x-2 text-gray-700">
              <Phone className="h-5 w-5 text-blue-600" />
              <span>775494746</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>123 Avenue Cheikh Anta Diop</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;