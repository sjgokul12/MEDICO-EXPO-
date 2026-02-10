import { Stethoscope, Heart, Globe, Building2, DollarSign } from 'lucide-react';

export default function ProgramOptions() {
  return (
    <section id="programs" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Program Options Available
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 hover:shadow-2xl transition-shadow">
            <div className="flex items-center space-x-3 md:space-x-4 mb-6 md:mb-8">
              <div className="bg-teal-100 p-3 md:p-4 rounded-full">
                <Stethoscope className="h-7 w-7 md:h-8 md:w-8 text-teal-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">MBBS Options</h3>
            </div>

            <div className="space-y-4 md:space-y-5">
              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors">
                <Building2 className="h-5 w-5 md:h-6 md:w-6 text-teal-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">Indian Medical Colleges</h4>
                  <p className="text-sm md:text-base text-gray-600">Government and private institutions across India</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors">
                <Globe className="h-5 w-5 md:h-6 md:w-6 text-teal-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">MBBS Abroad</h4>
                  <p className="text-sm md:text-base text-gray-600">NMC-approved universities in 15+ countries</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-teal-50 transition-colors">
                <DollarSign className="h-5 w-5 md:h-6 md:w-6 text-teal-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">Education Loan Support</h4>
                  <p className="text-sm md:text-base text-gray-600">Financial assistance for India & abroad studies</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 hover:shadow-2xl transition-shadow">
            <div className="flex items-center space-x-3 md:space-x-4 mb-6 md:mb-8">
              <div className="bg-rose-100 p-3 md:p-4 rounded-full">
                <Heart className="h-7 w-7 md:h-8 md:w-8 text-rose-600" />
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">BSc Nursing</h3>
            </div>

            <div className="space-y-4 md:space-y-5">
              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-rose-50 transition-colors">
                <Building2 className="h-5 w-5 md:h-6 md:w-6 text-rose-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">Indian Nursing Colleges</h4>
                  <p className="text-sm md:text-base text-gray-600">Government and private nursing institutions</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-rose-50 transition-colors">
                <Globe className="h-5 w-5 md:h-6 md:w-6 text-rose-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">BSc Nursing Abroad</h4>
                  <p className="text-sm md:text-base text-gray-600">Recognized universities worldwide</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-rose-50 transition-colors">
                <DollarSign className="h-5 w-5 md:h-6 md:w-6 text-rose-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-base md:text-lg text-gray-900 mb-1">Education Loan Assistance</h4>
                  <p className="text-sm md:text-base text-gray-600">Support for India & overseas programs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12 bg-teal-600 text-white p-4 md:p-6 rounded-xl text-center shadow-lg">
          <p className="text-base sm:text-lg md:text-xl font-semibold">
            Compare fees, eligibility, duration, and costs clearly in one place
          </p>
        </div>
      </div>
    </section>
  );
}
