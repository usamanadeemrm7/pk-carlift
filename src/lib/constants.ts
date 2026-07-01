export const SITE = {
  name: "PK Carlift",
  tagline: "Frontline Passengers",
  description:
    "Reliable daily car lift and corporate staff transportation across Dubai and Sharjah. Comfortable Toyota Coaster fleet, professional drivers, affordable monthly packages.",
  url: "https://pkcarlift.ae",
} as const;

export const CONTACT = {
  ahsan: { name: "Mr. Ahsan", phone: "+971 55 750 0540", wa: "971557500540" },
  badal: { name: "Mr. Badal", phone: "+971 55 595 9329", wa: "971555959329" },
  emails: ["ahsankhalid199494@gmail.com", "usama.rm7@gmail.com"],
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/routes", label: "Routes" },
  { href: "/fleet", label: "Fleet" },
  { href: "/contact", label: "Contact" },
] as const;

export const FEATURES = [
  { title: "Daily Pick & Drop", icon: "CalendarClock" },
  { title: "Affordable Monthly Packages", icon: "Wallet" },
  { title: "Professional Drivers", icon: "UserCheck" },
  { title: "Comfortable Air-Conditioned Vehicles", icon: "Snowflake" },
  { title: "Reliable Timings", icon: "Clock" },
  { title: "Door-to-Door Pickup", icon: "MapPin" },
  { title: "Corporate Staff Transport", icon: "Building2" },
  { title: "Safety First", icon: "ShieldCheck" },
  { title: "GPS Tracked Routes", icon: "Navigation" },
] as const;

export const SERVICES = [
  {
    title: "Daily Office Transportation",
    description:
      "Reliable daily commute for office staff with fixed schedules and comfortable seating.",
    icon: "Briefcase",
  },
  {
    title: "Corporate Staff Transportation",
    description:
      "Dedicated routes for companies with professional drivers and punctual service.",
    icon: "Building2",
  },
  {
    title: "Individual Monthly Car Lift",
    description:
      "Affordable monthly packages for individuals commuting daily across Dubai and Sharjah.",
    icon: "User",
  },
  {
    title: "Group Transportation",
    description:
      "Efficient group travel solutions for teams, events, and corporate groups.",
    icon: "Users",
  },
  {
    title: "Metro Station Drop-offs",
    description:
      "Convenient drop-offs at any metro station along Sheikh Zayed Road corridor.",
    icon: "TrainFront",
  },
  {
    title: "Residential Pick & Drop",
    description:
      "Door-to-door pickup from residential areas to your workplace and back.",
    icon: "Home",
  },
] as const;

export const ROUTES = [
  "Sharjah",
  "JLT",
  "Dubai Media City",
  "Dubai Internet City",
  "Business Bay",
  "Financial Centre",
  "Sheikh Zayed Road",
  "Barsha",
  "Barsha 1",
  "Barsha 2",
  "Barsha 3",
  "Al Barsha South",
  "Saudi German Hospital Barsha",
  "Emaar Business Park",
  "Tecom",
  "Al Quoz",
  "Any Metro Station on Sheikh Zayed Road",
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Happy Passengers" },
  { value: 10, suffix: "+", label: "Service Areas" },
  { value: 99, suffix: "%", label: "On-Time Pickup" },
  { value: 100, suffix: "%", label: "Customer Support" },
] as const;

export const STEPS = [
  { step: 1, title: "Choose Your Route", description: "Select your pickup and drop-off locations from our service areas." },
  { step: 2, title: "Contact Us", description: "Reach out via WhatsApp, phone, or our contact form." },
  { step: 3, title: "Confirm Availability", description: "We verify seat availability on your preferred route." },
  { step: 4, title: "Reserve Your Seat", description: "Secure your monthly package with flexible payment options." },
  { step: 5, title: "Daily Pickup", description: "Enjoy comfortable, punctual daily transportation." },
] as const;

export const TESTIMONIALS = [
  {
    name: "Ahmed R.",
    role: "Corporate Employee, Business Bay",
    rating: 5,
    text: "PK Carlift has been my daily commute for 8 months. Always on time, clean vehicles, and professional drivers. Highly recommended!",
    date: "2 weeks ago",
  },
  {
    name: "Sarah M.",
    role: "HR Manager, Media City",
    rating: 5,
    text: "We use PK Carlift for our staff transportation. Reliable service, affordable packages, and excellent customer support.",
    date: "1 month ago",
  },
  {
    name: "Khalid A.",
    role: "Daily Commuter, Sharjah to Dubai",
    rating: 5,
    text: "Best car lift service on the Sharjah-Dubai route. Comfortable AC buses and fixed monthly rates make budgeting easy.",
    date: "3 weeks ago",
  },
] as const;

export const FAQS = [
  {
    question: "How do monthly packages work?",
    answer:
      "Our monthly packages offer fixed rates for daily pick-up and drop-off on your chosen route. Packages are billed monthly and include all weekday commutes. Contact us for route-specific pricing.",
  },
  {
    question: "What are the payment methods?",
    answer:
      "We accept bank transfer, cash, and other convenient payment methods. Payment details are shared upon booking confirmation.",
  },
  {
    question: "Do you provide office transportation?",
    answer:
      "Yes, we specialize in corporate staff transportation with dedicated routes for companies across Dubai and Sharjah.",
  },
  {
    question: "Can I book for a group?",
    answer:
      "Absolutely. We offer group transportation for teams and corporate groups. Contact us with your group size and route requirements.",
  },
  {
    question: "Do you serve metro stations?",
    answer:
      "Yes, we provide drop-offs at any metro station along Sheikh Zayed Road, including Business Bay, Financial Centre, and more.",
  },
] as const;

export const HERO_SLIDES = [
  {
    title: "Morning Pickup",
    subtitle: "Start your day with comfort",
    location: "Sheikh Zayed Road, Dubai",
    gradient: "from-pk-green/90 via-pk-green/60 to-transparent",
  },
  {
    title: "Evening Drop-off",
    subtitle: "Safe journey home every day",
    location: "Business Bay, Dubai",
    gradient: "from-pk-green/85 via-pk-green/50 to-pk-green-light/30",
  },
  {
    title: "Corporate Commute",
    subtitle: "Professional staff transportation",
    location: "Dubai Media City",
    gradient: "from-charcoal/80 via-pk-green/60 to-transparent",
  },
  {
    title: "Sharjah to Dubai",
    subtitle: "Your daily corridor connection",
    location: "Sharjah – Dubai Route",
    gradient: "from-pk-green/90 via-pk-green/70 to-transparent",
  },
] as const;

export const FLEET_ITEMS = [
  { title: "Toyota Coaster", description: "Premium staff transport vehicle", tag: "Exterior" },
  { title: "Comfortable Seating", description: "Spacious, clean interior seating", tag: "Interior" },
  { title: "Full Air Conditioning", description: "Climate-controlled comfort", tag: "Comfort" },
  { title: "Professional Maintenance", description: "Regularly serviced fleet", tag: "Quality" },
] as const;
