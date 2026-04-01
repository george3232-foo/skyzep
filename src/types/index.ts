export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export interface Destination {
  name: string;
  image: string;
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}
