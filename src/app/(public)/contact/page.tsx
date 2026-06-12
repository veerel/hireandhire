import type { Metadata } from 'next';
import { innerPageMetadata } from '@/lib/seo';
import ContactForm from './ContactForm';

export const metadata: Metadata = innerPageMetadata['contact'];

export default function ContactPage() {
  return <ContactForm />;
}
