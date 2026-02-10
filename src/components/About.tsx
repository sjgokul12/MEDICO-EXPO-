import { GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            What is the Medico Expo?
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto mb-6 md:mb-8"></div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-6 md:p-12 shadow-xl">
          <div className="flex justify-center mb-6 md:mb-8">
            <div className="bg-white p-4 md:p-5 rounded-full shadow-lg">
              <GraduationCap className="h-12 w-12 md:h-16 md:w-16 text-teal-600" />
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 md:mb-6 leading-relaxed">
              <span className="font-bold text-gray-900">Medico Expo</span> is a medical education exhibition for{' '}
              <span className="font-semibold text-teal-700">NEET aspirants and parents</span>, designed to provide{' '}
              <span className="font-semibold text-teal-700">clear, honest, and complete guidance</span> for MBBS & BSc Nursing admissions in India and abroad.
            </p>

            <div className="bg-white rounded-xl p-4 md:p-6 shadow-md">
              <p className="text-sm sm:text-base md:text-lg text-gray-600">
                Organized in association with <span className="font-bold text-teal-600">Klick Edu</span>, a trusted education guidance platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
