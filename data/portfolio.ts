import { Division, PortfolioItem } from '../types';

export const projectsData: Record<Division, PortfolioItem[]> = {
  [Division.SOFTWARE]: [
    {
      id: 1,
      title: "Nova FinTech Platform",
      category: "Enterprise Finance",
      image: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=2070&auto=format&fit=crop",
      client: "Nova Financial",
      year: "2024",
      description: "A high-performance trading dashboard engineered for real-time data visualization. We utilized WebSockets for sub-millisecond updates and a microservices architecture to ensure 99.99% uptime during market peaks.",
      tags: ["React", "Node.js", "WebSockets", "AWS"],
      stats: [
        { label: "Transactions", value: "1M+/day" },
        { label: "Latency", value: "<50ms" },
        { label: "Uptime", value: "99.99%" }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1611974765270-ca12586343bb?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/nova"
    },
    {
      id: 2,
      title: "MediCare Connect",
      category: "HealthTech Mobile App",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
      client: "MediCare Health",
      year: "2023",
      description: "A secure, HIPAA-compliant mobile application allowing patients to schedule appointments, view records, and consult doctors via video. Built with React Native for seamless cross-platform performance.",
      tags: ["React Native", "TypeScript", "WebRTC", "HIPAA"],
      stats: [
        { label: "Users", value: "50k+" },
        { label: "App Store", value: "4.8 ★" },
        { label: "Video Calls", value: "10k/mo" }
      ],
      gallery: [
        "https://images.unsplash.com/photo-1584982751601-97dcc096657c?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/medicare"
    },
    {
      id: 3,
      title: "Global Logistics API",
      category: "Backend Infrastructure",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
      client: "FastTrack Logistics",
      year: "2024",
      description: "We re-engineered the legacy backend of a major logistics provider. The new RESTful API handles complex routing algorithms and integrates with IoT sensors on shipping containers.",
      tags: ["Go", "PostgreSQL", "Docker", "Kubernetes"],
      stats: [
        { label: "Requests", value: "500/sec" },
        { label: "Cost Reduction", value: "40%" },
        { label: "Tracking", value: "Real-time" }
      ],
      gallery: [
         "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop",
         "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/logistics"
    },
    {
      id: 4,
      title: "LearnSphere LMS",
      category: "EdTech Platform",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2070&auto=format&fit=crop",
      client: "EduGlobal",
      year: "2023",
      description: "An interactive learning management system featuring AI-driven personalized learning paths and gamified progress tracking.",
      tags: ["Next.js", "GraphQL", "Python", "AI"],
      stats: [
        { label: "Students", value: "200k" },
        { label: "Courses", value: "1,500+" },
        { label: "Completion", value: "+35%" }
      ],
      gallery: [
         "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop",
         "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/learnsphere"
    }
  ],
  [Division.MARKETING]: [
    {
      id: 5,
      title: "Neon Energy Launch",
      category: "Brand Campaign",
      image: "https://images.unsplash.com/photo-1622543925251-d937025c6d3e?q=80&w=2070&auto=format&fit=crop",
      client: "Neon Drinks",
      year: "2024",
      description: "A high-voltage social media campaign for the launch of Neon's new flavor. We combined influencer partnerships with augmented reality filters to create a viral moment.",
      tags: ["Social Media", "AR Filters", "Influencer", "Video"],
      stats: [
        { label: "Reach", value: "15M" },
        { label: "Engagement", value: "8.5%" },
        { label: "Sales Lift", value: "200%" }
      ],
      gallery: [
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/neon"
    },
    {
      id: 6,
      title: "Urban Mode",
      category: "E-Commerce Strategy",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
      client: "Urban Mode",
      year: "2023",
      description: "We revamped the PPC and SEO strategy for this fashion retailer. By optimizing ad spend and improving site UX, we drastically lowered the cost per acquisition.",
      tags: ["PPC", "SEO", "CRO", "Google Ads"],
      stats: [
        { label: "ROAS", value: "6.5x" },
        { label: "Traffic", value: "+150%" },
        { label: "CPA", value: "-40%" }
      ],
      gallery: [
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/urbanmode"
    },
    {
      id: 7,
      title: "EcoLife Rebrand",
      category: "Brand Identity",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?q=80&w=2070&auto=format&fit=crop",
      client: "EcoLife Goods",
      year: "2023",
      description: "A complete visual identity overhaul for a sustainable goods brand. We developed a new logo, packaging design, and brand voice that resonates with eco-conscious consumers.",
      tags: ["Branding", "Packaging", "Copywriting", "Design"],
      stats: [
        { label: "Brand Recall", value: "+60%" },
        { label: "Market Share", value: "+15%" },
        { label: "Retail Partners", value: "50+" }
      ],
      gallery: [
          "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1606166187734-a433d1038244?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/ecolife"
    },
    {
      id: 8,
      title: "Future Tech Summit",
      category: "Event Marketing",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop",
      client: "Tech Global",
      year: "2024",
      description: "Comprehensive event marketing for a global tech conference. From email drip campaigns to live social coverage, we ensured a sold-out event.",
      tags: ["Email Marketing", "Live Social", "PR", "Web"],
      stats: [
        { label: "Attendees", value: "5,000" },
        { label: "Tickets Sold", value: "100%" },
        { label: "Online Viewers", value: "50k" }
      ],
      gallery: [
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1515168816999-d0c33282a8fe?q=80&w=2070&auto=format&fit=crop"
      ],
      liveUrl: "https://example.com/techsummit"
    }
  ]
};