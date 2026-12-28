export const profile = {
  name: 'An (Edward) Le Hoang',
  title: 'AI Engineer, VinMotion',
  location: 'Hanoi, Vietnam',
  photo: '/images/profile.png',
  siteUrl: 'https://lehoangan.vercel.app',
  previewImage: '/preview.png',
  description:
    'AI engineer at VinMotion working on reinforcement learning for humanoid robots.',
  summary: [
    'I am an AI engineer at VinMotion, where I work on reinforcement learning for humanoid robots. My recent work covers perceptive locomotion (training full-size and small humanoids to climb stairs from onboard depth), its transfer from simulation to hardware, and behavior foundation models for whole-body control.',
    'I am looking for graduate research positions (MS or PhD) in robot learning, starting Fall 2027.'
  ],
  interests: [
    'Sim-to-real reinforcement learning for humanoid and legged robots',
    'Perception for locomotion: depth, height-map reconstruction, terrain-aware control',
    'Motion priors and behavior foundation models for whole-body control',
    'Modeling robot sensors, estimators and actuators inside training'
  ],
  openQuestions: [
    'How can robots learn natural, versatile whole-body skills when demonstration data is limited or missing?',
    'How can policies act reliably on imperfect real-world perception, where the gap to simulation is largest?',
    'How can reusable skill models be steered by tasks, commands and perception, instead of hand-picked codes?',
    "When should we model the real robot's sensors, estimators and actuators instead of randomizing blindly?"
  ],
  publications: [
    {
      title:
        'X-BFM: A Behavioral Foundation Model for Extreme Humanoid Control via World-Model Conditioning and Decoupled Recovery Priors',
      authors: [
        { name: 'Dai Nhan Duong', equal: true },
        { name: 'Quang Huy Dao', equal: true },
        { name: 'Dang Khoa Vu' },
        { name: 'Dinh Thuong Tran' },
        { name: 'Minh Hieu Luong' },
        { name: 'An Le Hoang', me: true },
        { name: 'Hoang Vu Dao' },
        { name: 'Pham Tuyen Le' },
        { name: 'Van Truong Nguyen' },
        { name: 'Trung Quan Nguyen' }
      ],
      venue: 'Under review at IEEE ICRA',
      note: '*equal contribution',
      links: [
        {
          label: 'Project page',
          href: 'https://humanoid-research.github.io/x-bfm/'
        }
      ]
    }
  ],
  experience: [
    {
      period: 'Apr 2026 – present',
      role: 'AI Engineer',
      organization: 'VinMotion',
      detail: 'Perceptive humanoid locomotion and behavior foundation models.'
    },
    {
      period: 'Nov 2025 – Apr 2026',
      role: 'Reinforcement Learning Engineer Intern',
      organization: 'VinMotion'
    },
    {
      period: 'Feb 2024 – Oct 2024',
      role: 'AI Engineer Intern',
      organization: 'Viettel Aerospace Institute',
      detail:
        'Deep reinforcement learning for robot navigation among static and moving obstacles, with ROS.'
    },
    {
      period: 'Jan 2023 – Jul 2023',
      role: 'Machine Learning Engineer',
      organization: 'Finpros',
      detail:
        'Machine learning with technical-analysis indicators for short-term market trend prediction.'
    },
    {
      period: 'May 2022 – Jan 2023',
      role: 'Research Assistant',
      organization: 'FPT SAP Laboratory',
      detail:
        'Led data collection and fine-tuned CNN models for a gemstone identification project.'
    }
  ],
  education: [
    {
      period: '2020 – 2024',
      role: 'B.Sc. in Artificial Intelligence',
      organization: 'FPT University'
    },
    {
      period: '2023',
      role: 'MicroMasters in Statistics and Data Science',
      organization: 'MIT',
      href: 'https://micromasters.mit.edu/ds/'
    }
  ],
  links: [
    {
      label: 'Email',
      href: 'mailto:anlehoang2906@gmail.com',
      icon: 'email'
    },
    {
      label: 'GitHub',
      href: 'https://github.com/lehoangan2906',
      icon: 'github'
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/an-le-hoang/',
      icon: 'linkedin'
    }
    // To show a CV link, put cv.pdf in public/ and uncomment:
    // ,{ label: 'CV', href: '/cv.pdf', icon: 'cv' }
  ]
}
