import { MessageCircle, TrendingUp, DollarSign, Users, Shield, CheckCircle } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: MessageCircle,
      title: 'One-on-one Counseling',
      description: 'Personalized guidance tailored to your needs',
    },
    {
      icon: TrendingUp,
      title: 'NEET Expectation Guidance',
      description: 'Realistic assessment of your admission prospects',
    },
    {
      icon: DollarSign,
      title: 'Fees Comparison',
      description: 'Clear comparison across Govt / Private / Abroad options',
    },
    {
      icon: CheckCircle,
      title: 'Education Loan Assistance',
      description: 'Complete support for financing your education',
    },
    {
      icon: Users,
      title: 'Direct Interaction with Delegates',
      description: 'Meet official representatives from 15+ countries',
    },
    {
      icon: Shield,
      title: 'Transparent, Pressure-Free Guidance',
      description: 'Honest advice with no hidden agendas',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            What You'll Get
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to make an informed decision about your medical education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-teal-50 p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-teal-100 transform hover:-translate-y-1"
              >
                <div className="bg-teal-600 w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center mb-4 md:mb-5">
                  <Icon className="h-6 w-6 md:h-7 md:w-7 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
