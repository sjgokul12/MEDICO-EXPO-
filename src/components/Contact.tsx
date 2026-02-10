import { Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6 md:mb-8">
            Get in Touch
          </h3>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 md:gap-12">
            <a
              href="tel:+919876543210"
              className="flex items-center space-x-3 text-gray-700 hover:text-teal-600 transition-colors group"
            >
              <div className="bg-teal-100 p-3 rounded-full group-hover:bg-teal-600 transition-colors">
                <Phone className="h-5 w-5 md:h-6 md:w-6 text-teal-600 group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500 font-medium">Call Us</p>
                <p className="text-base md:text-lg font-semibold">+91 98765 43210</p>
              </div>
            </a>

            <a
              href="mailto:info@medicoexpo2026.com"
              className="flex items-center space-x-3 text-gray-700 hover:text-teal-600 transition-colors group"
            >
              <div className="bg-teal-100 p-3 rounded-full group-hover:bg-teal-600 transition-colors">
                <Mail className="h-5 w-5 md:h-6 md:w-6 text-teal-600 group-hover:text-white" />
              </div>
              <div>
                <p className="text-xs md:text-sm text-gray-500 font-medium">Email Us</p>
                <p className="text-base md:text-lg font-semibold">info@medicoexpo2026.com</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
