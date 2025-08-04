import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-8 px-4 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & description */}
        <div>
          <h2 className="text-xl font-bold mb-2">AutoLocation+</h2>
          <p className="text-sm text-gray-300">
            Vente et location de voitures. Trouvez la voiture parfaite pour chaque besoin.
          </p>
        </div>

        {/* Liens */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Navigation</h3>
          <ul className="space-y-1 text-gray-300 text-sm">
            <li><button onClick={() => window.scrollTo(0, 0)}>Accueil</button></li>
            <li><button onClick={() => alert("Ajoutez une navigation")}>Nos voitures</button></li>
            <li><button onClick={() => alert("Ajoutez une navigation")}>Services</button></li>
            <li><button onClick={() => alert("Ajoutez une navigation")}>Contact</button></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Contact</h3>
          <p className="text-sm text-gray-300">Dakar, Sénégal</p>
          <p className="text-sm text-gray-300">contact@autolocation.sn</p>
          <p className="text-sm text-gray-300">775494746</p>
        </div>
      </div>

      <div className="text-center text-gray-400 text-sm mt-6">
        © {new Date().getFullYear()} AutoElite. Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
