// Portfolio data - placeholder content matching Antux template

export interface Project {
  id: number;
  title: string;
  categories: string[];
  image: string;
  tall?: boolean;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  reviews: number;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  features: string[];
  highlighted: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface Education {
  year: string;
  degree: string;
  institution: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Document manager application',
    categories: ['UI/UX Design', 'Web Design'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    tall: false,
  },
  {
    id: 2,
    title: 'Dynamic mobile app development',
    categories: ['App Development', 'UI/UX Design'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=550&fit=crop',
    tall: true,
  },
  {
    id: 3,
    title: 'Printable professional brochure templates',
    categories: ['Digital Marketing', 'Web Design'],
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
    tall: false,
  },
  {
    id: 4,
    title: 'Create stunning product flexible mockups',
    categories: ['UI/UX Design', 'Web Design'],
    image: 'https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=600&h=550&fit=crop',
    tall: true,
  },
  {
    id: 5,
    title: 'Decor design vectors illustrations',
    categories: ['Digital Marketing', 'Web Design'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop',
    tall: false,
  },
  {
    id: 6,
    title: 'Making smart software smartphones',
    categories: ['App Development', 'UI/UX Design'],
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
    tall: false,
  },
];

export const services: Service[] = [
  {
    id: 1,
    icon: 'digital-marketing',
    title: 'HR Generalist',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  {
    id: 2,
    icon: 'web-design',
    title: 'Web Development',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  {
    id: 3,
    icon: 'ui-ux-design',
    title: 'Graphic Design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  },
  // {
  //   id: 4,
  //   icon: 'web-design',
  //   title: 'Web Development',
  //   description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  // },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Brooklyn Simmons',
    role: 'CEO, Digital Agency',
    quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
    rating: 4.9,
    reviews: 60,
  },
  {
    id: 2,
    name: 'Robert Johnson',
    role: 'Product Manager',
    quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    rating: 4.9,
    reviews: 60,
  },
  {
    id: 3,
    name: 'Sarah Williams',
    role: 'Creative Director',
    quote: 'Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.',
    rating: 4.9,
    reviews: 60,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: 'Basic',
    price: 29,
    period: 'month',
    features: [
      '5 Projects',
      '2GB Storage',
      'Basic Support',
      'Email Integration',
      'API Access',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Standard',
    price: 79,
    period: 'month',
    features: [
      '15 Projects',
      '10GB Storage',
      'Priority Support',
      'Email Integration',
      'API Access',
      'Analytics',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Premium',
    price: 149,
    period: 'month',
    features: [
      'Unlimited Projects',
      '50GB Storage',
      '24/7 Support',
      'Email Integration',
      'API Access',
      'Analytics',
      'Custom Domain',
    ],
    highlighted: false,
  },
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'May i see your work samples?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  {
    id: 2,
    question: 'What are your rates?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  {
    id: 3,
    question: 'How do you prefer to communicate?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
];

export const skills: Skill[] = [
  { name: 'Photoshop', percentage: 92 },
  { name: 'Illustrator', percentage: 85 },
  { name: 'Web Design', percentage: 78 },
  { name: 'App Design', percentage: 90 },
];

export const education: Education[] = [
  {
    year: '2015 - 2018',
    degree: 'Bachelor of Fine Arts',
    institution: 'New York University',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    year: '2018 - 2020',
    degree: 'Master of Design',
    institution: 'California Institute',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    year: '2020 - Present',
    degree: 'Senior UI/UX Designer',
    institution: 'Digital Agency',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
];

export const partners = [
  'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta', 'Netflix', 'Spotify', 'Airbnb',
];
