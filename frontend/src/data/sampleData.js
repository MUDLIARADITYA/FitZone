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
      'https://lh3.googleusercontent.com/aida/ALJJyrDb-9guva3eno1Ug4dDQbhfPGxRwUW5PRqprySP6tz-7Pb6cBCaMPX3Xv6e912ttKksL1CdtOwYArhdEmydfbW1QbFagN1Q6pUJzMzxLuowTHF4xzRv_glvRoj_ixcBYNgGE79xN63JUJqqnSoIWKwAHQ5M4eL1coVnAYL0t7QKrbDr3gb_fOvrNbnE1uWH0MZcjE8i-WRE_prXPtGbkRvtMhBXN7kIR2JyPbAl813V8B5B5uujh6mz5ueV',
    alt: 'Strength Training zone with Olympic power racks',
  },
  {
    title: 'Cardio Training',
    description:
      'Curved non-motorized treadmills, concept rowers, and studio spin bikes overlooking sunlit windows.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi-nKvdPThlWzOFF_jODM8xipynL67VnIyY5bw9PXfgIPToMB9S-d4SsJK9xp2sVFN0KfkLVz3pTjDNTJsZY7JhUEc8IV3jx_sbfVzkNtJg7n4UTUL0vfk0KzATbsLvxRbCtv6SHXF1rIqAexC4sUAh0-wZI4mCpChNrw3OH3mMcIH-n2O0nqw1PYasF5KUw2FoVlrLz14D9zXBsS9YV2atfLpN4bCWXl4myQLFifqSAfo39acsbTPbA',
    alt: 'Cardio Training studio with treadmills and rowers',
  },
  {
    title: 'Weight Training',
    description:
      'Complete urethane dumbbell runs from 2 kg to 50 kg, adjustable benches, and EZ-curl stations.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-Oe3BkNQr1gjMjJRTi9PHv9vVrvwIT8jb4mJ36bHDwpgMFFXDqwRTVOkdE9pC0b4igi0mkFnhyMs4baIciIrJ_JTMSex6oqv7cZ3PxPWeCT3cas2iBAcfpUfmMO_PG7b7uCYZ6JVnwXn0h99fCja5wGWblbwGTQ1q8XWuEwOV_abq54vV2TPq3Kj_p-9yzLb8h7x1FEoUb_FfgD6MwOq1BO1lSJ6HROcdIwJ5f0jqrfdgkmp7bK40SA',
    alt: 'Weight Training area with full dumbbell racks',
  },
  {
    title: 'Functional Training',
    description:
      '25-meter indoor turf lane with push sleds, kettlebells, battle ropes, and plyometric boxes.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCXylrQHgqOInXO_Yw0Eu8WZFM2FmWGkL4A5vVzB0FZVJN5q2RjI491o6GfqjMFvgB4-yOMSnea4bm3ltzQQp2euLFG2noX8UmKM-zY35OfqJOiDBbFhYGc_dhlTs0iUdjds9RgDm4g60KRKE7oH0joHFrUEkIo3o3GLLezKj27nH3SETcCUTtBOaecPh6-qYSI-SyzULh72hjHwB4-bLpN8wRqX_KFcfA0wLGqi9dbS-8lspCpnQTVRMo9Gg',
    alt: 'Functional Training turf track with sleds and plyo boxes',
  },
  {
    title: 'Personal Training',
    description:
      'Dedicated coaching bays for one-on-one form checks, mobility work, and tailored programming.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC3tIs1Ah-P5Jb6xqcLNUVp3bXvskA4HIGQaNiU5kwAEFhRXYL6RDmYugsLkO-A5rvLpgan3WPMR4BYJW9W2kBfoFjCa3W85luQ2uP8gss9C76_GBK5ftU7mBtFXfnvFbYDPV1jt_LqH-WqMm5miX9DSmszzlATqauhEExsUGGraIBg-zoy9m_Vo37oj-yU79yzB9JLXPmOwoToobphxTtRaeTgcGrhcd8dRgPb2yHgHBO90PC201UO-SOi',
    alt: 'Personal Training one-on-one coaching session',
  },
  {
    title: 'Modern Equipment',
    description:
      'Biomechanically tuned selectorized machines, dual-pulley cable towers, and digital rep tracking.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrASqh5DzxL6cxBq-PC7XXIZgpCxnPiouwWu_TZtHbuJTzoQe6Bl2kRrzpBglvKWGB2A7kyTdkreAd2XO04eP7LMeOxaRKKsB1XOYYgdP9XXjuaN5f_d13qRr6ubF_YWIaLskXrUwjKrvMd1W5No-GQukEOyAo97LfHm0pU-YpcuCGVflCXkUbADWgz_RHX09QEEk7qlXBseFW80q5OU-lfQjuUJDid55Ee8thz7-tq4kpDJ2ZVb5HYJQKc6',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAzsQELWbpyP2_pnbq66yusQItqZ5EcWGyJI_6x4QWrhxXvPeKIHbOmSzRZDH2gFzyPjt7rsuuYW8eNjv6x_3pztcV1xeQsplo9DbwGRVqTI6lwGehx1D9MopogIbjb6dJ_Yd_jXVmSOsQLJ3r7_Staj-QYpReJwSN4HHUCyt05lkB99WIMiMJyg554ZU7M0RFNpx5El2f5sj-cJDEixm9dN8so2q8moTYFxT3bNgjAfBxDNK3zkA',
    alt: 'Portrait of Coach Arjun Nair, Strength and Conditioning Specialist',
  },
  {
    name: 'Meera Kulkarni',
    experience: '6 Yrs Exp',
    specialty: 'Functional Training & Mobility',
    bio: 'Focuses on athletic conditioning, kettlebell flow, core stability, and sustainable fat-loss coaching.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBX5h9StTGGi9mQaMubUTj9gc37-Ci0m48B8jFSmMcbcuMcxDxdeLaUtDNAx8mW5R-llBm9CVzWDvhKQoW1sPHEw3orc0GIPGa40a1PhK04VjwfodyVrrkOyl7Hi7pL7VPnMMH9RN8OhqY2JluTJWay0gJuz5guUacrV5yPlDGg_u8iZARE_cUzoTFXuL9zh_2u9WzRUqeP72H6wVXomYdySbICYghzx_nZNfTbDhLiNjMS_aWnjw',
    alt: 'Portrait of Coach Meera Kulkarni, Functional Training and Mobility Coach',
  },
  {
    name: 'Rohan Deshmukh',
    experience: '9 Yrs Exp',
    specialty: 'Hypertrophy & Nutrition',
    bio: 'Guides members through body recomposition, practical Indian meal planning, and long-term habit coaching.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5AMAlaf9DmVrwN9QxSrmcGJl05n6ASx9laMrFncq3r4YtJfdVolRU_qrLl7wceONeW62FNAYenVwH2i4idYyZge5UNSH3I-HfH5p_93Ja4l9OpuYoPBa06orPSi1b-2u4dB_DQK1oYjq6ZQ2f4AS5xxtSjDFr1VWmGLQ2x4L0FTkEvyhAEJalmYmh8yW8upYnNxP1k5ZMkX-Iz1ETbkWyWqoUV9BlZM8EJpHO8aYPyQTzpnfmkQ',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrAyV1-4HNyDhjz-NIMXI81FACqRwlDWDt7h03hXzjSjc2PbxMYel9u2YBUWzONG4YznrxYdmpkyc-ySu22ixfelJ71U2Mggx7nsidfcHz7fZjA1txVdU1gGKczfeUWkpGNaDUfQj9_dA1ibYZ6OmE2hVuvC0JDgbkaLFNSsmAK0_kjRbQlaehnfOKhfqpbsgymYF41H0osGLT2QwjzDSiDcSg7NyBb9h66iBIPfv85Zgdexewb-',
  },
  {
    quote:
      'Zero pushy sales pitches—just clean equipment, great trainers, and a dashboard where I can check my renewal date and invoices in seconds.',
    name: 'Vikram Iyer',
    plan: 'Annual Member',
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrDZp4Ykjd8eVSRvvDEehtvHmCx5i217n7vqUoy9m9blZgCT88qHaMTz11UUZEOtIWtBMrWhEMQEN8WAl4D41Vz_sOxDbzyaJHm91UQhKPUDS0cbgkUZc9sK_7_dOr9_Ik8nOLrYV5Lgqs69CvQ1rAZwWyY6fGIR0dnsMyClgyhHOv4IhLZFK1ZwcFf4-uk9XFtI0-44ahsq__2qZ5jHPvCg5GbvG6e22yAtqHKeELHtArqM8uLPSw',
  },
  {
    quote:
      'I started on the monthly plan as a complete beginner. The supportive atmosphere and quarterly assessments kept me consistent all year.',
    name: 'Priya Menon',
    plan: 'Annual Member',
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrCYg1gQ_EtDK5mitxT7DFzDcPGhjyALCPhZ3tnKEvmv_phcpYzLHNEMYHpkzsF4pWGpOZX768CgzTFcmALfCcN2QIPJ1x63_HrXH4wgkrr9msRQJQXxVzZOHTxKlxLrUdsAAheZ4j3T6KCVMOafMM37eqTfotF2vjEBxhAOYRYF5jWP1tvW1xhEY44cxm5Fzt5v38lelHYbp-8unH42MrCfzz8Zxps1W4qLSwApGFwbP_jdSG5C',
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
