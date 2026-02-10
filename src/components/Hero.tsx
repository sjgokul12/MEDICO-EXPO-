import { MapPin, Users, Award } from 'lucide-react';
import Marquee from 'react-fast-marquee';

export default function Hero() {
  const scrollToRegister = () => {
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-br from-teal-50 via-blue-50 to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-4 md:mb-6">
          MEDICO EXPO <span className="text-teal-600">2026</span>
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-6 font-medium">
          Your Trusted Guide to Medical Admissions
        </p>

        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-12 max-w-4xl mx-auto">
          Meet <span className="font-bold text-teal-600">15+ country delegates</span>, Indian
          government & private medical education experts all under one roof.
        </p>
      </div>

      {/* ✅ FULL WIDTH MARQUEE */}
      <div className="w-full mb-14">
        <Marquee speed={45} pauseOnHover gradient={false}>
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl mx-8 min-w-[320px] md:min-w-[380px] text-center">
            <Users className="h-14 w-14 text-teal-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-gray-900 mb-2">15+</h3>
            <p className="text-lg text-gray-600">Countries Participating</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl mx-8 min-w-[320px] md:min-w-[380px] text-center">
            <Award className="h-14 w-14 text-teal-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Govt & Private
            </h3>
            <p className="text-lg text-gray-600">
              Medical College Representatives
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-xl mx-8 min-w-[320px] md:min-w-[380px] text-center">
            <MapPin className="h-14 w-14 text-teal-600 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-gray-900 mb-2">5 Cities</h3>
            <p className="text-lg text-gray-600">Across Tamil Nadu</p>
          </div>
        </Marquee>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={scrollToRegister}
          className="bg-teal-600 text-white px-10 md:px-14 py-4 rounded-lg text-lg font-bold hover:bg-teal-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
        >
          Register Now
        </button>
      </div>
    </section>
  );
}
