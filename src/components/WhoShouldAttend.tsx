import { UserCheck, BookOpen, Heart, Users as UsersIcon, School, DollarSign } from 'lucide-react';

export default function WhoShouldAttend() {
  const attendees = [
    { icon: UserCheck, title: 'NEET Aspirants', color: 'teal' },
    { icon: BookOpen, title: 'Students Planning MBBS', color: 'blue' },
    { icon: Heart, title: 'Students Planning BSc Nursing', color: 'rose' },
    { icon: UsersIcon, title: 'Parents', color: 'amber' },
    { icon: School, title: 'Confused About Govt vs Private', color: 'emerald' },
    { icon: DollarSign, title: 'Looking for Education Loan Support', color: 'cyan' },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Who Should Attend?
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {attendees.map((attendee, index) => {
            const Icon = attendee.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`bg-${attendee.color}-100 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-4 md:mb-5 mx-auto`}>
                  <Icon className={`h-7 w-7 md:h-8 md:w-8 text-${attendee.color}-600`} />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-gray-900 text-center leading-snug">
                  {attendee.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
