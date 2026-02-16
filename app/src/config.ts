// ============================================================================
// Site Configuration
// ============================================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "VirtualStudio",
  description: "Where Reality Becomes Design - Premium virtual production and digital avatar studio",
  language: "en",
};

// ============================================================================
// Navigation Configuration
// ============================================================================

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  items: NavItem[];
}

export const navigationConfig: NavigationConfig = {
  logo: "VIRTUALSTUDIO",
  items: [
    { label: "Works", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
};

// ============================================================================
// Hero Section Configuration
// ============================================================================

export interface HeroConfig {
  title: string;
  subtitle: string;
  backgroundImage: string;
  servicesLabel: string;
  copyright: string;
}

export const heroConfig: HeroConfig = {
  title: "VIRTUALSTUDIO",
  subtitle: "Where Reality Becomes Design",
  backgroundImage: "/hero-avatar.jpg",
  servicesLabel: "VIRTUAL PRODUCTION | DIGITAL AVATARS | REAL-TIME RENDERING",
  copyright: "© 2025 VirtualStudio",
};

// ============================================================================
// About Section Configuration
// ============================================================================

export interface AboutConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  authorImage: string;
  authorName: string;
  authorBio: string;
}

export const aboutConfig: AboutConfig = {
  titleLine1: "We craft digital realities",
  titleLine2: "that blur the line between imagination and existence.",
  description: "VirtualStudio is a next-generation creative laboratory where cutting-edge virtual production technology meets artistic vision. We specialize in creating hyper-realistic digital avatars, immersive environments, and real-time rendered experiences that redefine what's possible in digital storytelling.",
  image1: "/about-1.jpg",
  image1Alt: "Virtual production studio",
  image2: "/about-2.jpg",
  image2Alt: "Digital avatar creation process",
  authorImage: "/creator.jpg",
  authorName: "The Studio",
  authorBio: "Founded by industry veterans from film, gaming, and fashion, VirtualStudio brings together Unreal Engine expertise with high-end visual artistry.",
};

// ============================================================================
// Works Section Configuration
// ============================================================================

export interface WorkItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface WorksConfig {
  title: string;
  subtitle: string;
  projects: WorkItem[];
}

export const worksConfig: WorksConfig = {
  title: "Selected Works",
  subtitle: "A curated collection of our finest virtual productions.",
  projects: [
    { id: 1, title: "Neon Genesis", category: "Digital Avatar", image: "/work-1.jpg" },
    { id: 2, title: "Ethereal Spaces", category: "Virtual Environment", image: "/work-2.jpg" },
    { id: 3, title: "Synthetic Dreams", category: "Real-time Render", image: "/work-3.jpg" },
    { id: 4, title: "Digital Couture", category: "Fashion Editorial", image: "/work-4.jpg" },
  ],
};

// ============================================================================
// Services Section Configuration
// ============================================================================

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  title: "Our Craft",
  subtitle: "Every project is an opportunity to push the boundaries of digital reality.",
  services: [
    { id: "01", title: "Digital Avatars", description: "Hyper-realistic virtual humans with full facial animation and emotional expression", image: "/service-1.jpg" },
    { id: "02", title: "Virtual Production", description: "Real-time rendered environments using Unreal Engine and LED volume technology", image: "/service-2.jpg" },
    { id: "03", title: "Motion Capture", description: "Full-body performance capture with industry-leading precision and fidelity", image: "/service-3.jpg" },
    { id: "04", title: "Real-time Rendering", description: "Cinematic quality output rendered in real-time for live events and broadcast", image: "/service-4.jpg" },
  ],
};

// ============================================================================
// Testimonials Section Configuration
// ============================================================================

export interface TestimonialItem {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

export interface TestimonialsConfig {
  title: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  title: "Client Voices",
  testimonials: [
    { id: 1, name: "Marcus Chen", title: "Creative Director, Nexus Fashion", quote: "VirtualStudio transformed our vision into a digital reality that exceeded every expectation. Their attention to detail is unmatched.", image: "/testimonial-1.jpg" },
    { id: 2, name: "Sarah Williams", title: "VP Production, Stream Studios", quote: "The real-time rendering capabilities opened entirely new possibilities for our live broadcasts. Game-changing technology.", image: "/testimonial-2.jpg" },
    { id: 3, name: "David Park", title: "Founder, Metaverse Labs", quote: "Working with VirtualStudio felt like collaborating with artists from the future. They understand digital identity on a profound level.", image: "/testimonial-3.jpg" },
  ],
};

// ============================================================================
// Pricing Section Configuration
// ============================================================================

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  unit: string;
  featured: boolean;
  features: string[];
}

export interface PricingConfig {
  title: string;
  subtitle: string;
  ctaButtonText: string;
  plans: PricingPlan[];
}

export const pricingConfig: PricingConfig = {
  title: "Investment",
  subtitle: "Premium packages crafted for exceptional digital experiences.",
  ctaButtonText: "Choose Plan",
  plans: [
    { id: 1, name: "Essential", price: 15000, unit: "per project", featured: false, features: ["Single digital avatar", "Basic facial rigging", "3 outfit variations", "30 seconds animation", "2 revision rounds"] },
    { id: 2, name: "Professional", price: 45000, unit: "per project", featured: true, features: ["Premium digital avatar", "Advanced facial animation", "10 outfit variations", "2 minutes animation", "Unlimited revisions", "Real-time ready"] },
    { id: 3, name: "Enterprise", price: 120000, unit: "per project", featured: false, features: ["Multiple avatars", "Full performance capture", "Custom environment", "Unlimited animation", "Priority support", "On-set supervision"] },
  ],
};

// ============================================================================
// FAQ Section Configuration
// ============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQConfig {
  title: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  title: "FAQ",
  faqs: [
    { question: "What is virtual production?", answer: "Virtual production combines real-time game engine technology with traditional filmmaking techniques. It allows directors to see final-quality environments and characters on set, reducing post-production time and enabling more creative flexibility." },
    { question: "How long does avatar creation take?", answer: "A premium digital avatar typically takes 4-6 weeks from concept to final delivery. This includes modeling, texturing, rigging, and facial animation setup. Rush options are available for time-sensitive projects." },
    { question: "Can avatars be used for live events?", answer: "Yes, our real-time rendered avatars are optimized for live broadcast, virtual events, and interactive experiences. They can be driven by motion capture or AI in real-time." },
    { question: "What file formats do you deliver?", answer: "We deliver in all industry-standard formats including FBX, USD, and Unreal Engine project files. Our assets are compatible with major 3D software and game engines." },
    { question: "Do you offer on-set supervision?", answer: "Enterprise packages include on-set technical direction and real-time operations support. Our team ensures seamless integration with your production workflow." },
  ],
};

// ============================================================================
// Blog Section Configuration
// ============================================================================

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  image: string;
  category: string;
}

export interface BlogConfig {
  title: string;
  subtitle: string;
  allPostsLabel: string;
  readMoreLabel: string;
  readTimePrefix: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  title: "Studio Notes",
  subtitle: "Insights from our journey into digital reality.",
  allPostsLabel: "All Posts",
  readMoreLabel: "Read More",
  readTimePrefix: "Read ",
  posts: [
    { id: 1, title: "The Future of Digital Identity", excerpt: "Exploring how digital avatars are reshaping personal expression and brand storytelling in the metaverse era.", readTime: "6 min", date: "Jan 10, 2024", image: "/blog-1.jpg", category: "Insights" },
    { id: 2, title: "Unreal Engine 5: A New Standard", excerpt: "How Nanite and Lumen are revolutionizing real-time rendering for virtual production workflows.", readTime: "8 min", date: "Dec 22, 2023", image: "/blog-2.jpg", category: "Technology" },
  ],
};

// ============================================================================
// Contact Section Configuration
// ============================================================================

export interface ContactFormOption {
  value: string;
  label: string;
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  nameLabel: string;
  emailLabel: string;
  projectTypeLabel: string;
  projectTypePlaceholder: string;
  projectTypeOptions: ContactFormOption[];
  messageLabel: string;
  submitButtonText: string;
  image: string;
}

export const contactConfig: ContactConfig = {
  title: "Let's Create Together",
  subtitle: "Your vision deserves an extraordinary digital presentation.",
  nameLabel: "Name *",
  emailLabel: "Email *",
  projectTypeLabel: "Project Type",
  projectTypePlaceholder: "Select...",
  projectTypeOptions: [
    { value: "avatar", label: "Digital Avatar" },
    { value: "virtual-production", label: "Virtual Production" },
    { value: "motion-capture", label: "Motion Capture" },
    { value: "real-time", label: "Real-time Rendering" },
    { value: "other", label: "Other" },
  ],
  messageLabel: "Message",
  submitButtonText: "Send Message",
  image: "/contact.jpg",
};

// ============================================================================
// Footer Configuration
// ============================================================================

export interface FooterLink {
  label: string;
  href: string;
  icon?: string;
}

export interface FooterConfig {
  marqueeText: string;
  marqueeHighlightChars: string[];
  navLinks1: FooterLink[];
  navLinks2: FooterLink[];
  ctaText: string;
  ctaHref: string;
  copyright: string;
  tagline: string;
}

export const footerConfig: FooterConfig = {
  marqueeText: "Reality Becomes Design",
  marqueeHighlightChars: ["R", "D"],
  navLinks1: [
    { label: "Home", href: "#hero" },
    { label: "Works", href: "#works" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  navLinks2: [
    { label: "Instagram", href: "#", icon: "Instagram" },
    { label: "LinkedIn", href: "#", icon: "Linkedin" },
  ],
  ctaText: "Start Project",
  ctaHref: "#contact",
  copyright: "© 2025 VirtualStudio. All rights reserved.",
  tagline: "Crafted in the digital realm",
};
