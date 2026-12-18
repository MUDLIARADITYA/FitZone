// Temporary sample data for Phase 2 UI development.
// Will be replaced by live MongoDB/Express API calls in Phases 3–7.

export const SAMPLE_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    homeTitle: 'Monthly Membership',
    durationLabel: 'Duration: 1 Month',
    periodSuffix: '/ 1 month',
    priceFormatted: '₹999',
    price: 999,
    isPopular: false,
    isActive: true,
    ctaLabel: 'Choose Monthly Plan',
    homeFeatures: [
      'Full gym floor access',
      'Basic workout facilities',
      'Locker & shower access',
    ],
    features: [
      'Gym access',
      'Basic workout facilities',
      'Locker & shower access',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly',
    homeTitle: 'Half-Yearly Membership',
    durationLabel: 'Duration: 6 Months',
    periodSuffix: '/ 6 months',
    priceFormatted: '₹4,999',
    price: 4999,
    isPopular: true,
    isActive: true,
    ctaLabel: 'Choose Half-Yearly Plan',
    homeFeatures: [
      'Full gym floor access',
      'Initial fitness assessment',
      'Monthly progress tracking',
    ],
    features: [
      'Gym access',
      'Fitness assessment',
      'Progress tracking',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    homeTitle: 'Annual Membership',
    durationLabel: 'Duration: 12 Months',
    periodSuffix: '/ 12 months',
    priceFormatted: '₹8,999',
    price: 8999,
    isPopular: false,
    isActive: true,
    ctaLabel: 'Choose Annual Plan',
    homeFeatures: [
      'Full gym floor access',
      'Fitness assessment & progress tracking',
      'Priority trainer & booking support',
    ],
    features: [
      'Gym access',
      'Fitness assessment',
      'Progress tracking',
      'Priority support',
    ],
  },
];

export const FACILITIES = [
  {
    title: 'Strength Training',
    description:
      'Calibrated Olympic barbells, squat cages, and shock-absorbing lifting platforms for safe compound lifts.',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    alt: 'Strength Training zone with Olympic power racks',
  },
  {
    title: 'Cardio Training',
    description:
      'Curved non-motorized treadmills, concept rowers, and studio spin bikes overlooking sunlit windows.',
    image:
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=80',
    alt: 'Cardio Training studio with treadmills and rowers',
  },
  {
    title: 'Weight Training',
    description:
      'Complete urethane dumbbell runs from 2 kg to 50 kg, adjustable benches, and EZ-curl stations.',
    image:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80',
    alt: 'Weight Training area with full dumbbell racks',
  },
  {
    title: 'Functional Training',
    description:
      '25-meter indoor turf lane with push sleds, kettlebells, battle ropes, and plyometric boxes.',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
    alt: 'Functional Training turf track with sleds and plyo boxes',
  },
  {
    title: 'Personal Training',
    description:
      'Dedicated coaching bays for one-on-one form checks, mobility work, and tailored programming.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    alt: 'Personal Training one-on-one coaching session',
  },
  {
    title: 'Modern Equipment',
    description:
      'Biomechanically tuned selectorized machines, dual-pulley cable towers, and digital rep tracking.',
    image:
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern biomechanically tuned cable and plate-loaded machines',
  },
];

export const TRAINERS = [
  {
    name: 'Arjun Nair',
    experience: '8 Yrs Exp',
    specialty: 'Strength & Powerlifting Coach',
    bio: 'Specializes in barbell mechanics, progressive overload programming, and injury-resilient strength building.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of Coach Arjun Nair, Strength and Conditioning Specialist',
  },
  {
    name: 'Meera Kulkarni',
    experience: '6 Yrs Exp',
    specialty: 'Functional Training & Mobility',
    bio: 'Focuses on athletic conditioning, kettlebell flow, core stability, and sustainable fat-loss coaching.',
    image:
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of Coach Meera Kulkarni, Functional Training and Mobility Coach',
  },
  {
    name: 'Rohan Deshmukh',
    experience: '9 Yrs Exp',
    specialty: 'Hypertrophy & Nutrition',
    bio: 'Guides members through body recomposition, practical Indian meal planning, and long-term habit coaching.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of Coach Rohan Deshmukh, Hypertrophy and Nutrition Coach',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'The sunlit floor and calm layout make 6 AM workouts something I genuinely look forward to. Coach Meera helped me fix my squat form in two weeks.',
    name: 'Ananya Verma',
    plan: 'Half-Yearly Member',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'Zero pushy sales pitches—just clean equipment, great trainers, and a dashboard where I can check my renewal date and invoices in seconds.',
    name: 'Vikram Iyer',
    plan: 'Annual Member',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'I started on the monthly plan as a complete beginner. The supportive atmosphere and quarterly assessments kept me consistent all year.',
    name: 'Priya Menon',
    plan: 'Annual Member',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
];

export const SAMPLE_USER = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@example.com',
  phone: '+91 98765 43210',
  role: 'USER',
  status: 'ACTIVE',
};

export const SAMPLE_ACTIVE_SUBSCRIPTION = {
  planName: 'Half-Yearly Membership',
  duration: '6 Months',
  price: '₹4,999',
  status: 'ACTIVE',
  startDate: '01 Oct 2026',
  expiryDate: '01 Apr 2027',
  remainingDays: 111,
};

export const SAMPLE_USER_PAYMENTS = [
  {
    id: 'pay_sample_101',
    orderId: 'order_PZ849201A',
    paymentId: 'pay_PZ849299X',
    plan: 'Half-Yearly Membership',
    amount: '₹4,999',
    date: '01 Oct 2026',
    status: 'VERIFIED',
  },
  {
    id: 'pay_sample_100',
    orderId: 'order_PZ710334B',
    paymentId: 'pay_PZ710412M',
    plan: 'Monthly Membership',
    amount: '₹999',
    date: '01 Sep 2026',
    status: 'VERIFIED',
  },
];

export const SAMPLE_ADMIN_STATS = [
  { label: 'Total Users', value: '148', icon: 'group' },
  { label: 'Active Memberships', value: '96', icon: 'verified_user' },
  { label: 'Expired Memberships', value: '34', icon: 'event_busy' },
  { label: 'Total Verified Revenue', value: '₹4,82,900', icon: 'payments' },
];

export const SAMPLE_ADMIN_USERS = [
  { id: 'u1', name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '+91 98765 43210', role: 'USER', status: 'ACTIVE' },
  { id: 'u2', name: 'Ananya Verma', email: 'ananya.verma@example.com', phone: '+91 98112 22334', role: 'USER', status: 'ACTIVE' },
  { id: 'u3', name: 'Vikram Iyer', email: 'vikram.iyer@example.com', phone: '+91 98450 11223', role: 'USER', status: 'ACTIVE' },
  { id: 'u4', name: 'Kabir Mehta', email: 'kabir.mehta@example.com', phone: '+91 99001 44556', role: 'USER', status: 'INACTIVE' },
];

export const SAMPLE_ADMIN_SUBSCRIPTIONS = [
  { id: 's1', member: 'Aarav Sharma', plan: 'Half-Yearly', startDate: '01 Oct 2026', endDate: '01 Apr 2027', status: 'ACTIVE' },
  { id: 's2', member: 'Ananya Verma', plan: 'Half-Yearly', startDate: '15 Nov 2026', endDate: '15 May 2027', status: 'ACTIVE' },
  { id: 's3', member: 'Vikram Iyer', plan: 'Annual', startDate: '01 Jan 2027', endDate: '01 Jan 2028', status: 'SCHEDULED' },
  { id: 's4', member: 'Kabir Mehta', plan: 'Monthly', startDate: '01 Aug 2026', endDate: '01 Sep 2026', status: 'EXPIRED' },
];

export const SAMPLE_ADMIN_PAYMENTS = [
  { id: 'p1', member: 'Aarav Sharma', orderId: 'order_PZ849201A', paymentId: 'pay_PZ849299X', amount: '₹4,999', date: '01 Oct 2026', status: 'VERIFIED' },
  { id: 'p2', member: 'Ananya Verma', orderId: 'order_PZ851109C', paymentId: 'pay_PZ851188K', amount: '₹4,999', date: '15 Nov 2026', status: 'VERIFIED' },
  { id: 'p3', member: 'Vikram Iyer', orderId: 'order_PZ901220D', paymentId: 'pay_PZ901291L', amount: '₹8,999', date: '10 Dec 2026', status: 'VERIFIED' },
  { id: 'p4', member: 'Kabir Mehta', orderId: 'order_PZ602111E', paymentId: '—', amount: '₹999', date: '02 Sep 2026', status: 'FAILED' },
];
