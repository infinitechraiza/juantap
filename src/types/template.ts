export interface SocialLink {
  id: string;
  platform: string;
  username: string;
  url: string;
  isVisible?: boolean | number;
}


export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  is_admin: boolean;
  avatar_url: string;
  display_name?: string;

  // ✅ add these two optional fields
  profile_image?: string;
  profile_image_url?: string;

  profile: {
    bio: string;
    phone: string;
    avatar: string;
    website: string;
    location: string;
    socialLinks?: SocialLink[];
  };
}

export interface Template {
  id: string;
  slug: string;
  name: string;
  description: string;
  description_font?: string;
  description_font_size?: number;

  preview_url: string;
  thumbnail_url: string;
  is_premium: boolean;

  created_at?: string;
  updated_at?: string;

  category: string;


  price: number | null;
  original_price?: number | null;
  discount?: number | null;
  features?: any;
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
    coverBackground: string;
    icon: string;
    nameBackground: string;
    border: string;
    background: string;
    title: string;
    description: string;
  };
  fonts?: any;
  layout?: string;

  // Layout control
  hide_header?: boolean;
  hide_footer?: boolean;

  // Profile customization
  profile_border?: number;
  profile_shape?: "rounded" | "square" | "rectangle";
  profile_size?: number;
  profile_cover?: string;
  profile_style?: string;
  profile_image?: string;

  // Card dimensions
  card_height?: number;
  card_width?: number;
  card_background?: string;

  social_style?: string;
  connect_style?: string;

  tags?: any;
  is_popular: boolean;
  is_new: boolean;
  downloads?: number;
  status?: "saved" | "bought" | string;

  user?: User;

  unlocks?: number; // downloads
  saves?: number; // views

  isActive: boolean;
  isNew?: boolean;
  isPopular: boolean;
  createdAt?: string;


  fontSizes?: {
    title: number;
    description: number;
  };
  title_font?: string;
  font_size?: number;
  description_bg?: string;





}
