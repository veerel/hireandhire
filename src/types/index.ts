// NextAuth type extensions
import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    role?: string;
  }
  interface Session {
    user: {
      id?: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      role?: string;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: string;
    id?: string;
  }
}

// Database row types
export interface DbUser {
  id: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface DbBlog {
  id: string;
  title: string;
  slug: string;
  cover_image_url: string | null;
  author_name: string;
  category: string | null;
  body_html: string | null;
  seo_title: string | null;
  seo_description: string | null;
  focus_keyword: string | null;
  og_image_url: string | null;
  status: 'draft' | 'published' | 'archived';
  published_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface DbTestimonial {
  id: string;
  author_name: string;
  author_role: string | null;
  author_company: string | null;
  quote: string;
  rating: number;
  avatar_initials: string | null;
  is_visible: boolean;
  display_order: number;
  created_at: Date;
}

export interface DbPackage {
  id: string;
  name: string;
  type: 'blog' | 'caas';
  price_display: string;
  price_period: string;
  is_featured: boolean;
  is_visible: boolean;
  badge_text: string | null;
  cta_text: string;
  display_order: number;
  features?: string[];
  created_at: Date;
  updated_at: Date;
}

export interface DbPackageFeature {
  id: string;
  package_id: string;
  feature: string;
  sort_order: number;
}

export interface DbEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  message: string | null;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: Date;
}
