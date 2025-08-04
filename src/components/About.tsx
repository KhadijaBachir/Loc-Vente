import React from 'react';
import { Award, Users, Target, Heart, Calendar, Star } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous engageons à fournir des véhicules de la plus haute qualité'
    },
    {
      icon: Users,
      title: 'Service Client',
      description: 'Une équipe dédiée pour vous accompagner à chaque étape'
    },
    {
      icon: Target,
      title: 'Transparence',
      description: 'Des prix clairs et des conditions transparentes'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'La passion automobile au cœur de notre métier'
    }
  ];

  const team = [
    {
      name: 'Marie Dubois',
      role: 'Directrice Générale',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: '15 ans d\'expérience dans l\'automobile'
    },
    {
      name: 'Samba Ndiaye',
      role: 'Responsable Ventes',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Expert en conseil véhicules premium'
    },
    {
      name: 'Sophie Laurent',
      role: 'Responsable Locations',
      image: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Spécialiste location courte et longue durée'
    }
  ];

  const milestones = [
    { year: '2008', event: 'Création d\'AutoElite' },
    { year: '2012', event: 'Ouverture du 2ème showroom' },
    { year: '2018', event: 'Lancement du service location' },
    { year: '2023', event: 'Plus de 1000 clients satisfaits' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">À Propos d'AutoElite</h1>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Depuis 2008, AutoElite est votre partenaire de confiance dans l'univers automobile. 
            Nous combinons expertise, passion et service client exceptionnel pour vous offrir 
            la meilleure expérience d'achat et de location de véhicules.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative mb-16">
          <img
            src="https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Showroom AutoElite"
            className="w-full h-96 object-cover rounded-2xl shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent rounded-2xl flex items-center">
            <div className="max-w-lg mx-8 text-white">
              <h2 className="text-3xl font-bold mb-4">Notre Vision</h2>
              <p className="text-lg text-blue-100">
                Démocratiser l'accès aux véhicules de qualité grâce à des solutions 
                flexibles et un service personnalisé.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-gray-600 text-lg">Les principes qui guident notre action au quotidien</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Histoire</h2>
            <p className="text-gray-600 text-lg">Les moments clés de notre développement</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-orange-500"></div>
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}>
                      <div className={`bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white ${
                        index % 2 === 0 ? 'ml-auto' : 'mr-auto'
                      } max-w-md`}>
                        <div className="text-2xl font-bold text-orange-400 mb-2">{milestone.year}</div>
                        <p className="text-blue-100">{milestone.event}</p>
                      </div>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white"></div>
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre Équipe</h2>
            <p className="text-gray-600 text-lg">Des professionnels passionnés à votre service</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ce que disent nos clients</h2>
            <p className="text-blue-100 text-lg">Témoignages authentiques de notre communauté</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'Paul Mendy',
                text: 'Service exceptionnel ! J\'ai trouvé la voiture de mes rêves grâce à l\'équipe AutoElite.',
                rating: 5
              },
              {
                name: 'Dieynaba Sagna',
                text: 'Location facile et rapide. Personnel très professionnel et véhicules impeccables.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-blue-100 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;