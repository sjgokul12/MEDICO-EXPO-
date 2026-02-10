import { Quote } from 'lucide-react';
import type { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      quote: 'Fees comparison and loan guidance were explained very clearly.',
      author: 'Parent',
      location: 'Chennai',
    },
    {
      quote: 'Meeting country delegates gave me confidence about MBBS abroad.',
      author: 'NEET Aspirant',
      location: 'Coimbatore',
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            What Students & Parents Say
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 md:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Quote className="h-10 w-10 md:h-12 md:w-12 text-teal-600 mb-4 md:mb-6 opacity-50" />
              <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <span className="text-base md:text-lg font-bold text-teal-600">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm md:text-base font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-xs md:text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
