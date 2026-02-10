import { ExternalLink } from 'lucide-react';

export default function Reference() {
  return (
    <section className="py-12 md:py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <span>Reference</span>
          </h3>

          <a
            href="https://indiamedexpo.com/ime/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 text-teal-600 hover:text-teal-700 transition-colors group"
          >
            <span className="text-lg md:text-xl font-semibold group-hover:underline">
              https://indiamedexpo.com/ime/
            </span>
            <ExternalLink className="h-5 w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform" />
          </a>

          <p className="mt-4 text-gray-600 text-sm md:text-base">
            Learn more about medical education exhibitions and opportunities at the official India Medical Expo website.
          </p>
        </div>
      </div>
    </section>
  );
}
