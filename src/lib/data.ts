import type { ReactNode } from 'react';
import {
  HeartPulse,
  Bone,
  Brain,
  Stethoscope,
  Baby,
  PersonStanding,
  Siren,
  Smile,
  Scan,
  ShieldCheck,
  Award,
  Users,
  Phone,
} from 'lucide-react';
import { placeholderImages } from './placeholder-images';

export interface Specialty {
  name: string;
  description: string;
  icon: ReactNode;
}

export const specialties: Specialty[] = [
  {
    name: 'Cardiology',
    description: 'Expert care for heart and vascular conditions, from prevention to complex surgery.',
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Orthopedics',
    description: 'Comprehensive treatment for bones, joints, ligaments, and muscles.',
    icon: <Bone className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Neurology',
    description: 'Advanced diagnosis and treatment for brain, spine, and nervous system disorders.',
    icon: <Brain className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Oncology',
    description: 'Compassionate, cutting-edge cancer care and research.',
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Pediatrics',
    description: 'Dedicated healthcare for infants, children, and adolescents.',
    icon: <Baby className="h-8 w-8 text-primary" />,
  },
  {
    name: "Women's Health",
    description: 'Specialized care for women through all stages of life.',
    icon: <PersonStanding className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Emergency Care',
    description: '24/7 immediate medical attention for urgent and critical conditions.',
    icon: <Siren className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Mental Health',
    description: 'Supportive and confidential psychiatric and counseling services.',
    icon: <Smile className="h-8 w-8 text-primary" />,
  },
  {
    name: 'Diagnostic Imaging',
    description: 'State-of-the-art imaging services including MRI, CT, and X-ray.',
    icon: <Scan className="h-8 w-8 text-primary" />,
  },
];

export interface TrustSignal {
  icon: ReactNode;
  text: string;
  value: string;
}

export const trustSignals: TrustSignal[] = [
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    value: '25+',
    text: 'Medical Specialties',
  },
  {
    icon: <Stethoscope className="h-8 w-8 text-primary" />,
    value: '150+',
    text: 'Board-Certified Physicians',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    value: '50,000+',
    text: 'Patients Served Annually',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    value: 'HIPAA',
    text: 'Compliant & Secure',
  },
  {
    icon: <Phone className="h-8 w-8 text-primary" />,
    value: '24/7 Helpline',
    text: '1-800-MEDCARE',
  },
];

export interface DoctorProfile {
  name: string;
  title: string;
  specialty: string;
  experience: number;
  education: string;
  certifications: string[];
  rating: number;
  image: string;
  imageHint: string;
  bio: string;
}

export const doctors: DoctorProfile[] = [
  {
    name: 'Dr. Emily Carter',
    title: 'MD, FACC',
    specialty: 'Cardiology',
    experience: 15,
    education: 'Harvard Medical School',
    certifications: ['Board Certified in Cardiology', 'Interventional Cardiology'],
    rating: 4.9,
    image: placeholderImages.doctor1.imageUrl,
    imageHint: placeholderImages.doctor1.imageHint,
    bio: 'Dr. Carter is a leading expert in interventional cardiology, with a focus on minimally invasive heart procedures.',
  },
  {
    name: 'Dr. Ben Hanson',
    title: 'DO',
    specialty: 'Orthopedics',
    experience: 12,
    education: 'Johns Hopkins University',
    certifications: ['Board Certified in Orthopedic Surgery', 'Sports Medicine'],
    rating: 4.8,
    image: placeholderImages.doctor2.imageUrl,
    imageHint: placeholderImages.doctor2.imageHint,
    bio: 'Specializing in sports medicine, Dr. Hanson helps athletes of all levels return to peak performance.',
  },
  {
    name: 'Dr. Olivia Chen',
    title: 'MD, PhD',
    specialty: 'Neurology',
    experience: 18,
    education: 'Stanford University School of Medicine',
    certifications: ['Board Certified in Neurology', 'Clinical Neurophysiology'],
    rating: 4.9,
    image: placeholderImages.doctor3.imageUrl,
    imageHint: placeholderImages.doctor3.imageHint,
    bio: 'Dr. Chen combines clinical practice with research to bring the latest neurological treatments to her patients.',
  },
  {
    name: 'Dr. Marcus Reid',
    title: 'MD',
    specialty: 'Pediatrics',
    experience: 20,
    education: 'University of Pennsylvania',
    certifications: ['Board Certified in Pediatrics'],
    rating: 5.0,
    image: placeholderImages.doctor4.imageUrl,
    imageHint: placeholderImages.doctor4.imageHint,
    bio: 'With a warm and friendly approach, Dr. Reid has been a trusted pediatrician for over two decades.',
  },
  {
    name: 'Dr. Sofia Garcia',
    title: 'MD',
    specialty: "Women's Health",
    experience: 14,
    education: 'Columbia University',
    certifications: ['Board Certified in Obstetrics & Gynecology'],
    rating: 4.8,
    image: placeholderImages.doctor5.imageUrl,
    imageHint: placeholderImages.doctor5.imageHint,
    bio: 'Dr. Garcia provides comprehensive and compassionate care for women at every stage of their lives.',
  },
  {
    name: 'Dr. James Wilson',
    title: 'MD',
    specialty: 'Oncology',
    experience: 22,
    education: 'Yale School of Medicine',
    certifications: ['Board Certified in Medical Oncology'],
    rating: 4.9,
    image: placeholderImages.doctor6.imageUrl,
    imageHint: placeholderImages.doctor6.imageHint,
    bio: 'Dr. Wilson is a renowned oncologist dedicated to providing personalized cancer treatment plans.',
  },
];

export interface InsurancePartner {
  name: string;
  logoUrl: string;
  imageHint: string;
}

export const insurancePartners: InsurancePartner[] = [
  {
    name: 'Aetna',
    logoUrl: placeholderImages.insuranceAetna.imageUrl,
    imageHint: placeholderImages.insuranceAetna.imageHint,
  },
  {
    name: 'Cigna',
    logoUrl: placeholderImages.insuranceCigna.imageUrl,
    imageHint: placeholderImages.insuranceCigna.imageHint,
  },
  {
    name: 'United Healthcare',
    logoUrl: placeholderImages.insuranceUhc.imageUrl,
    imageHint: placeholderImages.insuranceUhc.imageHint,
  },
  {
    name: 'Blue Cross Blue Shield',
    logoUrl: placeholderImages.insuranceBcbs.imageUrl,
    imageHint: placeholderImages.insuranceBcbs.imageHint,
  },
];
