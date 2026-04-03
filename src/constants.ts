export const COMPANY_INFO = {
  name: "Alnelly Construction Company Nig Ltd",
  address: "Office 206, Greenforest Shopping Plaza, Ijemo Agbadu Road, off Lotus Bank, Agbadu, Abeokuta 121001, Ogun State, Nigeria",
  phone: "0805 940 0678",
  phoneRaw: "+2348059400678",
  whatsapp: "2348059400678",
  email: "info@alnellyconstruction.com",
  website: "alnellyconstruction.com",
  hours: "Mon - Sat: 8:00 AM - 6:00 PM",
  rating: 5.0,
  reviewsCount: 9,
  attributes: ["Women-Owned Business", "Professional Team", "Quality Finishing"],
};

export const SERVICES = [
  {
    id: "residential",
    title: "Residential Construction",
    description: "Building dream homes with precision and care. From bungalows to luxury villas.",
    benefits: ["Custom Designs", "Quality Materials", "Energy Efficient"],
    icon: "Home",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description: "Modern office spaces, shopping plazas, and industrial buildings tailored for business success.",
    benefits: ["Scalable Solutions", "Modern Architecture", "Fast Turnaround"],
    icon: "Building2",
  },
  {
    id: "renovation",
    title: "Renovations & Remodeling",
    description: "Giving old structures a new life with modern finishes and structural upgrades.",
    benefits: ["Value Addition", "Modern Upgrades", "Cost Effective"],
    icon: "Hammer",
  },
  {
    id: "supervision",
    title: "Project Supervision",
    description: "Expert oversight to ensure your project meets all quality, safety, and budget requirements.",
    benefits: ["Quality Control", "Budget Management", "Safety First"],
    icon: "HardHat",
  },
  {
    id: "civil",
    title: "Civil Engineering Works",
    description: "Road construction, drainage systems, and structural engineering for public and private sectors.",
    benefits: ["Durable Infrastructure", "Expert Engineering", "Regulatory Compliance"],
    icon: "Truck",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Luxury Residential Villa",
    type: "Residential",
    category: "Completed",
    location: "Abeokuta, Ogun State",
    description: "A high-end 5-bedroom duplex with modern finishing and landscaping. This project involved complete architectural design, structural engineering, and interior finishing.",
    fullDescription: "The Luxury Residential Villa project was a landmark development for Alnelly Construction. Spanning over 600 square meters, the villa features state-of-the-art home automation, a private swimming pool, and sustainable energy solutions including solar power integration. Our team managed the project from the initial site clearing to the final interior decor, ensuring every detail met the client's high standards for luxury and comfort.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    beforeImage: "https://images.unsplash.com/photo-1503387762-592dee58292b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    ],
    metrics: {
      startDate: "Jan 2023",
      completionDate: "Dec 2023",
      value: "₦85,000,000",
      area: "650 sqm"
    },
    testimonial: {
      name: "Dr. Olumide",
      content: "Alnelly Construction turned my dream into a reality. The finishing is world-class."
    }
  },
  {
    id: 2,
    title: "Commercial Shopping Plaza",
    type: "Commercial",
    category: "Completed",
    location: "Ikeja, Lagos",
    description: "Multi-story commercial complex featuring retail spaces and offices. Designed for high foot traffic and modern business needs.",
    fullDescription: "This commercial plaza in the heart of Ikeja was designed to maximize retail space while providing a modern, professional environment for office tenants. The project included advanced fire safety systems, centralized air conditioning, and a robust backup power infrastructure. Alnelly Construction successfully navigated the complexities of urban construction in Lagos, delivering the project on schedule.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&q=80&w=800"
    ],
    metrics: {
      startDate: "Mar 2022",
      completionDate: "Oct 2023",
      value: "₦250,000,000",
      area: "2,500 sqm"
    },
    testimonial: {
      name: "Chief Adeyemi",
      content: "A professional team that understands commercial requirements perfectly."
    }
  },
  {
    id: 3,
    title: "Modern Office Block",
    type: "Commercial",
    category: "Ongoing",
    location: "Abeokuta, Ogun State",
    description: "Ongoing construction of a 3-story corporate headquarters with glass facade and open-plan offices.",
    fullDescription: "Currently under construction, this office block is set to become a landmark in Abeokuta's business district. The design emphasizes natural light and collaborative spaces. Our engineering team is utilizing advanced structural steel techniques to achieve the building's striking cantilevered sections. We are on track for a Q4 2024 completion.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800"
    ],
    metrics: {
      startDate: "Nov 2023",
      completionDate: "Ongoing",
      value: "₦120,000,000",
      area: "1,200 sqm"
    }
  },
  {
    id: 4,
    title: "Road Infrastructure Project",
    type: "Civil Engineering",
    category: "Completed",
    location: "Ogun State",
    description: "Drainage and road paving for a private estate, ensuring durable access and effective water management.",
    fullDescription: "This civil engineering project involved the construction of 2 kilometers of internal estate roads, complete with reinforced concrete drainage systems and solar-powered street lighting. Alnelly Construction focused on soil stabilization and high-quality asphalt laying to ensure the infrastructure withstands heavy seasonal rains and provides long-term value to the estate residents.",
    image: "https://images.unsplash.com/photo-1590486803833-ffc6f78d2675?auto=format&fit=crop&q=80&w=800",
    beforeImage: "https://images.unsplash.com/photo-1503387762-592dee58292b?auto=format&fit=crop&q=80&w=800",
    gallery: [
      "https://images.unsplash.com/photo-1590486803833-ffc6f78d2675?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800"
    ],
    metrics: {
      startDate: "May 2023",
      completionDate: "Sep 2023",
      value: "₦45,000,000",
      area: "2.0 km"
    },
    testimonial: {
      name: "Estate Chairman",
      content: "The quality of the drainage work has completely solved our flooding issues."
    }
  },
];

export const BLOG_CATEGORIES = ["Construction Tips", "Company News", "Industry Trends", "Project Spotlights"];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Olawale Johnson",
    role: "Property Developer",
    content: "Alnelly Construction delivered excellent finishing and quality work on our last project. Their attention to detail is unmatched.",
    rating: 5,
  },
  {
    id: 2,
    name: "Mrs. Adebayo",
    role: "Home Owner",
    content: "Professional and reliable team. They completed my renovation ahead of schedule and within budget. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Engr. Tunde",
    role: "Project Manager",
    content: "Working with them was a breeze. They understand the technicalities of civil engineering and deliver top-notch results.",
    rating: 5,
  },
];

export const FAQS = [
  {
    question: "How long does a typical building project take?",
    answer: "The duration depends on the project scope. A standard residential duplex typically takes 6-12 months from foundation to finishing.",
  },
  {
    question: "Do you provide material procurement services?",
    answer: "Yes, we handle the procurement of high-quality materials to ensure the longevity and safety of your structure.",
  },
  {
    question: "Is Alnelly Construction registered and insured?",
    answer: "Absolutely. We are a fully registered company (Nig Ltd) and we adhere to all local building regulations and safety standards.",
  },
  {
    question: "Can I get a quote for my project?",
    answer: "Yes! You can request a quote via our website, call us, or visit our office in Abeokuta for a detailed consultation.",
  },
];
