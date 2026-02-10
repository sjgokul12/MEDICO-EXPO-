export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">MEDICO EXPO 2026</h3>
          <p className="text-sm md:text-base text-gray-400 mb-6 md:mb-8">
            Your Trusted Guide to Medical Admissions
          </p>

          <div className="border-t border-gray-700 pt-6 md:pt-8">
            <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3">
              Organized in association with <span className="font-semibold text-teal-400">Klick Edu</span>
            </p>
            <p className="text-xs md:text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Medico Expo. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
