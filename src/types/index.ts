export interface RegistrationFormData {
  full_name: string;
  mobile_number: string;
  city: string;
  neet_status: string;
  college_preference: string;
  education_loan_required: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export interface Country {
  name: string;
}
