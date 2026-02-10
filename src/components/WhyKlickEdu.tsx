import { Award, Users, FileCheck, ThumbsUp } from 'lucide-react';

export default function WhyKlickEdu() {
  const reasons = [
    {
      icon: Award,
      title: 'Official University & College Partnerships',
      description: 'Direct tie-ups with recognized institutions',
    },
    {
      icon: Users,
      title: 'Personalized Student & Parent Counseling',
      description: 'Individual attention to your unique needs',
    },
    {
      icon: FileCheck,
      title: 'Admission, Visa & Financial Guidance',
      description: 'End-to-end support throughout the process',
    },
    {
      icon: ThumbsUp,
      title: 'Trusted by Students Across India',
      description: 'Proven track record of successful admissions',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-teal-600 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
            Why Klick Edu?
          </h2>
          <div className="w-20 md:w-24 h-1 bg-white mx-auto mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl opacity-95 max-w-3xl mx-auto">
            Your trusted partner in medical education journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4 md:space-x-5">
                  <div className="bg-white/20 p-3 md:p-4 rounded-lg flex-shrink-0">
                    <Icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{reason.title}</h3>
                    <p className="text-sm md:text-base opacity-90 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
