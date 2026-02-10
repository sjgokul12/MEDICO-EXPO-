import { Globe2 } from 'lucide-react';

export default function Countries() {
  const countries = [
    'Georgia',
    'Tajikistan',
    'Uzbekistan',
    'Kazakhstan',
    'Bulgaria',
    'Nepal',
    'Armenia',
    'Kyrgyzstan',
    'Hungary',
    'Romania',
    'Egypt',
    'Poland',
    'Azerbaijan',
    '& more',
  ];

  return (
    <section id="countries" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="bg-teal-100 p-3 md:p-4 rounded-full">
              <Globe2 className="h-10 w-10 md:h-12 md:w-12 text-teal-600" />
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Countries You Can Explore
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto mb-4 md:mb-6"></div>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-teal-600">15+ Countries</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {countries.map((country, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-teal-50 to-blue-50 p-4 md:p-5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 text-center border border-teal-100 transform hover:-translate-y-1"
            >
              <p className="text-sm md:text-base font-semibold text-gray-800">{country}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 md:mt-14 text-center">
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-6 md:p-8 rounded-2xl shadow-xl max-w-3xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl font-semibold leading-relaxed">
              Meet official delegates from all participating countries and get firsthand information about universities, admission processes, and living conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
