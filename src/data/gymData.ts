import { GymClass, FaqItem, RuleItem, ScheduleSlot } from '../types';

export const WHATSAPP_LINK = `https://wa.me/923225133336?text=${encodeURIComponent('Hi Brave Gym, I want to book my free trial class.')}`;
export const INSTAGRAM_LINK = 'https://www.instagram.com/bravegym_/';
export const FACEBOOK_LINK = 'https://www.facebook.com/bravegym.pk/';
export const HERO_VIDEO_URL = 'https://assets.mixkit.co/videos/preview/mixkit-boxer-training-with-a-punching-bag-40294-large.mp4';

export const GYM_INFO = {
  name: 'Brave Gym',
  subtitle: 'Home of Champions',
  fullName: 'Brave Gym (Home of Champions)',
  tagline: 'High-performance fitness and combat training facility',
  location: 'Packages Mall, Walton Road, Gulshan Colony, Lahore, Punjab',
  fullAddress: 'Packages Mall, Walton Road, Gulshan Colony, Lahore, Punjab, Pakistan',
  city: 'Lahore, Punjab, Pakistan',
  phone: '+92 322 5133336',
  rawPhone: '923225133336',
  email: 'bravegym.management@gmail.com',
  timings: {
    weekdays: '06:00 AM - 11:00 PM',
    sunday: '10:00 AM - 06:00 PM',
  },
  heroHeadline: 'TRAIN LIKE AN ATHLETE AT THE HOME OF CHAMPIONS',
  heroSubtitle: "Brave is more than a gym. It's an elite performance hub designed for those who refuse to settle for average.",
  aboutTitle: 'ABOUT BRAVE GYM',
  aboutSubtitle: 'A Purpose Built Training Space for Real Fitness',
  coreDescription: "Brave Gym was created to move beyond the traditional bodybuilding-only gym model. Our focus is functional training, performance, discipline, and community. We bring together people from different fitness backgrounds, from complete beginners to competitive athletes, inside a space designed for movement, strength, combat, and progress.",
  summaryBio: "Brave Gym is a high-performance fitness and combat training facility built for people who want more than ordinary gym workouts.",
  ptBannerTitle: 'BUILT AROUND YOUR GOAL. COACHED LIKE AN ATHLETE.',
  ptDescription: "Personal training at Brave Gym gives you focused coaching, proper technique, accountability and a clear plan. Whether you want to lose fat, build strength, learn boxing, improve conditioning or train like a fighter, our coaches guide you step by step.",
};

export const FEATURE_PILLARS = [
  {
    title: 'Experienced Coaches',
    description: 'Pro-level martial artists & certified strength coaches guiding every movement.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Purpose-Built Facility',
    description: 'Custom octagon mat space, heavy bag rigs, & dedicated functional turf floor.',
    icon: 'Building2'
  },
  {
    title: 'Hybrid Training Equipment',
    description: 'Calibrated plates, assault bikes, kettlebells & athletic conditioning gear.',
    icon: 'Dumbbell'
  },
  {
    title: 'Combat Classes',
    description: 'Authentic Muay Thai, Boxing, and MMA for beginners to active competitors.',
    icon: 'Swords'
  }
];

export const KEY_STATS = [
  { value: '300+', label: 'Active Members', suffix: '+' },
  { value: '10+', label: 'Certified Coaches', suffix: '+' },
  { value: '600+', label: 'Transformation Days', suffix: '+' }
];

export const BENTO_CLASSES: GymClass[] = [
  {
    id: 'muay-thai',
    name: 'Muay Thai',
    category: 'Combat',
    description: 'Build power, stamina and technique through kicks, knees, elbows, clinch work and pad rounds.',
    intensity: 'High',
    iconName: 'Flame',
    features: ['8-limb striking mechanics', 'High-volume pad work', 'Clinch control & sweeps', 'Conditioning circuits'],
    scheduleHighlights: 'Mon / Wed / Fri • Evening Sessions',
    targetGoals: ['Striking Power', 'Cardio Stamina', 'Self Defense']
  },
  {
    id: 'mma',
    name: 'MMA',
    category: 'Combat',
    description: 'Train striking, wrestling basics, control, movement and fight-style conditioning in a structured environment.',
    intensity: 'Extreme',
    iconName: 'Swords',
    features: ['Takedown defense & cage control', 'Ground & pound fundamentals', 'Submission wrestling', 'Fight-readiness cardio'],
    scheduleHighlights: 'Tue / Thu / Sat • Evening Sessions',
    targetGoals: ['All-Round Fight Fitness', 'Wrestling', 'Cage Control']
  },
  {
    id: 'boxing',
    name: 'Boxing',
    category: 'Combat',
    description: 'Learn footwork, punches, defense, pad work, bag work and boxing conditioning with professional coaching.',
    intensity: 'High',
    iconName: 'Zap',
    features: ['Heavy bag & speed bag drills', 'Defensive head movement', 'Focus mitt combinations', 'Anaerobic footwork agility'],
    scheduleHighlights: 'Daily Slots Available',
    targetGoals: ['Punching Precision', 'Calorie Burn', 'Rhythm & Speed']
  },
  {
    id: 'strength',
    name: 'Strength',
    category: 'Strength',
    description: 'Improve strength, power, endurance and athletic performance with structured training sessions.',
    intensity: 'High',
    iconName: 'Dumbbell',
    features: ['Barbell compound movements', 'Hypertrophy & powerlifting fundamentals', 'Progressive overload tracking', 'Core stability training'],
    scheduleHighlights: 'Morning & Evening Sessions',
    targetGoals: ['Muscle Hypertrophy', 'Raw Power', 'Bone Density']
  },
  {
    id: 'functional-training',
    name: 'Functional Training',
    category: 'Conditioning',
    description: 'Full-body workouts designed to improve stamina, mobility, strength and real-world fitness.',
    intensity: 'All Levels',
    iconName: 'Activity',
    features: ['Kettlebell & sled pushes', 'Plyometrics & core stability', 'High-intensity interval training (HIIT)', 'Joint mobility enhancement'],
    scheduleHighlights: 'Daily Express Classes',
    targetGoals: ['Endurance', 'Fat Loss', 'Functional Agility']
  },
  {
    id: 'open-gym',
    name: 'Open Gym Facility',
    category: 'Specialized',
    description: 'Train independently with access to Brave Gym\'s equipment, space and performance-focused environment.',
    intensity: 'All Levels',
    iconName: 'Unlock',
    features: ['Full access to heavy bags & turf', 'Rig & rack access', 'Conditioning machine zone', 'Flexible training hours'],
    scheduleHighlights: 'Open 6 Days A Week',
    targetGoals: ['Independent Workouts', 'Custom Routines', 'Open Sparring']
  },
  {
    id: 'hybrid-athlete',
    name: 'Hybrid Athlete Training',
    category: 'Conditioning',
    description: 'Merge high-threshold resistance work with metabolic conditioning for peak multi-sport athletic capability.',
    intensity: 'Extreme',
    iconName: 'Trophy',
    features: ['Combining lift & sprint protocols', 'Engine building on rowers & ski-ergs', 'Lactate threshold threshold work'],
    scheduleHighlights: 'Mon / Wed / Sat',
    targetGoals: ['Peak Athleticism', 'Work Capacity', 'Hybrid Fitness']
  },
  {
    id: 'kids-performance',
    name: 'Kids Performance Training',
    category: 'Specialized',
    description: 'Youth athletic development building agility, coordination, martial arts discipline, and self-confidence.',
    intensity: 'All Levels',
    iconName: 'Users',
    features: ['Safe youth conditioning', 'Fundamental movement skills', 'Basic martial arts discipline', 'Anti-bullying confidence'],
    scheduleHighlights: 'Tue / Thu / Sat Afternoons',
    targetGoals: ['Youth Agility', 'Discipline', 'Coordination']
  },
  {
    id: 'sport-specific',
    name: 'Sport-Specific Performance',
    category: 'Specialized',
    description: 'Tailored speed, agility, rotational power and resilience protocols for competitive athletes across sports.',
    intensity: 'Very High',
    iconName: 'Target',
    features: ['Biomechanical movement analysis', 'Explosive jump & sprint mechanics', 'Injury prevention protocols'],
    scheduleHighlights: 'By Appointment / Team Slots',
    targetGoals: ['Peak Game Speed', 'Rotational Power', 'Durability']
  },
  {
    id: 'fat-loss',
    name: 'Fat Loss',
    category: 'Conditioning',
    description: 'High-yield metabolic burn sessions combining functional intervals, bodyweight, and high-intensity resistance.',
    intensity: 'High',
    iconName: 'Flame',
    features: ['Targeted body recomposition', 'Metabolic afterburn (EPOC)', 'Bodyfat tracking & nutrition guidance'],
    scheduleHighlights: 'Morning & Late Evening Classes',
    targetGoals: ['Targeted Fat Burn', 'Lean Tone', 'Stamina']
  }
];

export const WHY_BRAVE_POINTS = [
  'Purpose-built facility for functional and performance training',
  'Welcoming space for beginners and experienced athletes',
  'Combat sports-inspired training culture',
  'Flexible membership options for different fitness levels',
  'Conveniently located at Packages Mall, Lahore',
  'A strong fitness community built on discipline and consistency'
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What classes does Brave Gym offer?',
    answer: 'Brave offers boxing, MMA, Muay Thai, strength and conditioning, functional training, personal training and open gym access.',
    category: 'Programs'
  },
  {
    id: 'faq-2',
    question: 'What type of gym is Brave Gym?',
    answer: 'A performance and combat-focused facility catering to athletic conditioning, martial arts, and functional strength.',
    category: 'Facility'
  },
  {
    id: 'faq-3',
    question: 'Is Brave Gym suitable for beginners?',
    answer: 'Yes, all combat and strength modules feature scaled tracks for first-time practitioners.',
    category: 'Membership'
  },
  {
    id: 'faq-4',
    question: 'Where is Brave Gym located?',
    answer: 'Packages Mall, Walton Road, Lahore.',
    category: 'Location'
  },
  {
    id: 'faq-5',
    question: 'How can I check membership plans?',
    answer: 'Reach out directly via our WhatsApp desk or front reception for current seasonal pricing.',
    category: 'Membership'
  },
  {
    id: 'faq-6',
    question: 'How can I check class timings?',
    answer: 'Contact management or view the updated weekly training board.',
    category: 'Schedule'
  }
];

export const CLUB_RULES: RuleItem[] = [
  {
    id: 'rule-1',
    title: 'Ego Left At The Door',
    description: 'Brave is a sanctuary of progress. Control your force in sparring and respect every partner, regardless of belt or experience rank.',
    category: 'Etiquette'
  },
  {
    id: 'rule-2',
    title: 'Proper Combat Gear Required',
    description: 'Hand wraps, mouthguards, and clean shin guards are required for all Muay Thai, Boxing, and MMA sparring sessions.',
    category: 'Gear'
  },
  {
    id: 'rule-3',
    title: 'Sanitisation & Re-racking',
    description: 'Wipe down equipment and heavy bags after use. Re-rack all plates, dumbbells, and kettlebells in their designated holders.',
    category: 'Safety'
  },
  {
    id: 'rule-4',
    title: 'Mat Hygiene & Footwear',
    description: 'Zero street shoes on the mat area or inside the cage. Barefoot or approved wrestling/boxing boots only on combat mats.',
    category: 'Safety'
  },
  {
    id: 'rule-5',
    title: 'Punctuality for Class Rounds',
    description: 'Arrive 10 minutes prior to class start. Warmups are vital for joint prep and injury prevention before high-intensity drills.',
    category: 'Etiquette'
  },
  {
    id: 'rule-6',
    title: 'Support & Championship Mindset',
    description: 'Encourage fellow athletes during grueling conditioning sets. We build champions through mutual discipline and shared drive.',
    category: 'Community'
  }
];

export const WEEKLY_SCHEDULE: ScheduleSlot[] = [
  { day: 'Monday', time: '07:00 AM - 08:30 AM', className: 'Functional Fat Loss', coach: 'Coach Hassan', category: 'Conditioning' },
  { day: 'Monday', time: '05:00 PM - 06:30 PM', className: 'Boxing Conditioning', coach: 'Coach Tariq', category: 'Combat' },
  { day: 'Monday', time: '07:00 PM - 08:30 PM', className: 'Muay Thai Striking', coach: 'Coach Bilal', category: 'Combat' },

  { day: 'Tuesday', time: '07:00 AM - 08:30 AM', className: 'Barbell Strength & Power', coach: 'Coach Usman', category: 'Strength' },
  { day: 'Tuesday', time: '05:00 PM - 06:30 PM', className: 'MMA Wrestling & Cage Work', coach: 'Coach Zaid', category: 'Combat' },
  { day: 'Tuesday', time: '07:00 PM - 08:30 PM', className: 'Hybrid Athlete Engine', coach: 'Coach Hassan', category: 'Conditioning' },

  { day: 'Wednesday', time: '07:00 AM - 08:30 AM', className: 'Functional Training', coach: 'Coach Tariq', category: 'Conditioning' },
  { day: 'Wednesday', time: '05:00 PM - 06:30 PM', className: 'Muay Thai Pad Rounds', coach: 'Coach Bilal', category: 'Combat' },
  { day: 'Wednesday', time: '07:00 PM - 08:30 PM', className: 'Boxing Footwork & Defense', coach: 'Coach Tariq', category: 'Combat' },

  { day: 'Thursday', time: '07:00 AM - 08:30 AM', className: 'Strength & Hypertrophy', coach: 'Coach Usman', category: 'Strength' },
  { day: 'Thursday', time: '05:00 PM - 06:30 PM', className: 'MMA Striking & Grappling', coach: 'Coach Zaid', category: 'Combat' },
  { day: 'Thursday', time: '07:00 PM - 08:30 PM', className: 'Kids Athletic Performance', coach: 'Coach Bilal', category: 'Specialized' },

  { day: 'Friday', time: '07:00 AM - 08:30 AM', className: 'Metabolic Fat Loss HIIT', coach: 'Coach Hassan', category: 'Conditioning' },
  { day: 'Friday', time: '05:00 PM - 06:30 PM', className: 'Muay Thai Clinch & Elbows', coach: 'Coach Bilal', category: 'Combat' },
  { day: 'Friday', time: '07:00 PM - 08:30 PM', className: 'Boxing Sparring & Heavy Bag', coach: 'Coach Tariq', category: 'Combat' },

  { day: 'Saturday', time: '10:00 AM - 12:00 PM', className: 'Hybrid Athlete Challenge', coach: 'Head Coaches', category: 'Conditioning' },
  { day: 'Saturday', time: '04:00 PM - 06:00 PM', className: 'Open Combat Sparring', coach: 'Pro Staff', category: 'Combat' },
  { day: 'Saturday', time: '06:00 PM - 09:00 PM', className: 'Open Gym Access', coach: 'Staff Duty', category: 'Specialized' }
];

export const GYM_CLASSES = BENTO_CLASSES.map(cls => ({
  ...cls,
  title: cls.name,
  schedule: cls.scheduleHighlights,
  tagline: cls.category,
  image: cls.id === 'muay-thai' 
    ? 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'mma'
    ? 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'boxing'
    ? 'https://images.unsplash.com/photo-1509718443690-d8e2fb3474b7?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'strength'
    ? 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'hybrid-athlete'
    ? 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'kids-performance'
    ? 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'sport-specific'
    ? 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200&auto=format&fit=crop'
    : cls.id === 'fat-loss'
    ? 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop'
    : 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop'
}));

export const FAQS = FAQ_ITEMS;

