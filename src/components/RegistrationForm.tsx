import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { RegistrationFormData } from '../types';

export default function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>({
    full_name: '',
    mobile_number: '',
    city: '',
    neet_status: '',
    college_preference: '',
    education_loan_required: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Partial<Record<keyof RegistrationFormData, string>> = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 2) {
      newErrors.full_name = 'Name must be at least 2 characters';
    }

    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile_number.trim()) {
      newErrors.mobile_number = 'Mobile number is required';
    } else if (!mobileRegex.test(formData.mobile_number.trim())) {
      newErrors.mobile_number = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.city) {
      newErrors.city = 'Please select a city';
    }

    if (!formData.neet_status) {
      newErrors.neet_status = 'Please select NEET status';
    }

    if (!formData.college_preference) {
      newErrors.college_preference = 'Please select college preference';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('registrations').insert([formData]);

      if (error) throw error;

      setIsSuccess(true);
      setFormData({
        full_name: '',
        mobile_number: '',
        city: '',
        neet_status: '',
        college_preference: '',
        education_loan_required: false,
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof RegistrationFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <section id="register" className="py-16 md:py-24 bg-gradient-to-br from-teal-50 via-blue-50 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <div className="bg-green-100 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 md:h-12 md:w-12 text-green-600" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Registration Successful!</h3>
            <p className="text-base md:text-lg text-gray-600 mb-8">
              Thank you for registering. Our team will contact you soon with event details and guidance.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Register Another Person
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-16 md:py-24 bg-gradient-to-br from-teal-50 via-blue-50 to-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Register for Medico Expo
          </h2>
          <div className="w-20 md:w-24 h-1 bg-teal-600 mx-auto mb-4 md:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600">
            Fill in your details and our team will contact you with event information
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div>
              <label htmlFor="full_name" className="block text-sm md:text-base font-semibold text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="full_name"
                value={formData.full_name}
                onChange={(e) => handleInputChange('full_name', e.target.value)}
                className={`w-full px-4 py-3 md:py-3.5 rounded-lg border ${
                  errors.full_name ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm md:text-base transition-colors`}
                placeholder="Enter your full name"
              />
              {errors.full_name && <p className="mt-1 text-sm text-red-500">{errors.full_name}</p>}
            </div>

            <div>
              <label htmlFor="mobile_number" className="block text-sm md:text-base font-semibold text-gray-700 mb-2">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="mobile_number"
                value={formData.mobile_number}
                onChange={(e) => handleInputChange('mobile_number', e.target.value)}
                className={`w-full px-4 py-3 md:py-3.5 rounded-lg border ${
                  errors.mobile_number ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm md:text-base transition-colors`}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
              />
              {errors.mobile_number && <p className="mt-1 text-sm text-red-500">{errors.mobile_number}</p>}
            </div>

            <div>
              <label htmlFor="city" className="block text-sm md:text-base font-semibold text-gray-700 mb-2">
                City <span className="text-red-500">*</span>
              </label>
              <select
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`w-full px-4 py-3 md:py-3.5 rounded-lg border ${
                  errors.city ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm md:text-base transition-colors`}
              >
                <option value="">Select your city</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Chennai">Chennai</option>
                <option value="Trichy">Trichy</option>
                <option value="Madurai">Madurai</option>
                <option value="Salem">Salem</option>
              </select>
              {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
            </div>

            <div>
              <label htmlFor="neet_status" className="block text-sm md:text-base font-semibold text-gray-700 mb-2">
                NEET Status <span className="text-red-500">*</span>
              </label>
              <select
                id="neet_status"
                value={formData.neet_status}
                onChange={(e) => handleInputChange('neet_status', e.target.value)}
                className={`w-full px-4 py-3 md:py-3.5 rounded-lg border ${
                  errors.neet_status ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm md:text-base transition-colors`}
              >
                <option value="">Select NEET status</option>
                <option value="Appearing">Appearing</option>
                <option value="Appeared">Appeared</option>
                <option value="Planning">Planning</option>
              </select>
              {errors.neet_status && <p className="mt-1 text-sm text-red-500">{errors.neet_status}</p>}
            </div>

            <div>
              <label htmlFor="college_preference" className="block text-sm md:text-base font-semibold text-gray-700 mb-2">
                College Preference <span className="text-red-500">*</span>
              </label>
              <select
                id="college_preference"
                value={formData.college_preference}
                onChange={(e) => handleInputChange('college_preference', e.target.value)}
                className={`w-full px-4 py-3 md:py-3.5 rounded-lg border ${
                  errors.college_preference ? 'border-red-500' : 'border-gray-300'
                } focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm md:text-base transition-colors`}
              >
                <option value="">Select college preference</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Abroad">Abroad</option>
                <option value="Not Sure">Not Sure</option>
              </select>
              {errors.college_preference && <p className="mt-1 text-sm text-red-500">{errors.college_preference}</p>}
            </div>

            <div>
              <label className="block text-sm md:text-base font-semibold text-gray-700 mb-3">
                Education Loan Requirement
              </label>
              <div className="flex items-center space-x-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="education_loan"
                    checked={formData.education_loan_required === true}
                    onChange={() => handleInputChange('education_loan_required', true)}
                    className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm md:text-base text-gray-700">Yes</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="education_loan"
                    checked={formData.education_loan_required === false}
                    onChange={() => handleInputChange('education_loan_required', false)}
                    className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                  />
                  <span className="ml-2 text-sm md:text-base text-gray-700">No</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-teal-600 text-white px-6 py-3.5 md:py-4 rounded-lg text-base md:text-lg font-bold hover:bg-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Registration'}
            </button>
          </form>

          <p className="mt-6 text-xs md:text-sm text-center text-gray-500">
            Our team will contact you with event details and guidance
          </p>
        </div>
      </div>
    </section>
  );
}
