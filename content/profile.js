export const profile = {
  name: 'Lê Hoàng An',
  nickname: 'Edward',
  photo: '/images/profile.jpeg',
  greeting: "Hi, I'm An (Edward). I teach humanoid robots to walk.",
  headline: 'AI engineer at VinMotion · humanoid locomotion · sim-to-real',
  about: [
    'I am an AI engineer at VinMotion in Hanoi, where I work on reinforcement learning for humanoid robots. Over the past year I trained controllers that let a full-size and a small humanoid climb stairs using only their onboard depth camera, and took them from simulation onto real hardware.',
    'Most of my time goes into the gap between simulation and the real robot: depth images with holes and blur, a state estimator that lags, motors that respond later than the model says. I measure these effects on the robot and put them back into training. I have also worked on behavior foundation models, single policies that can perform many whole-body skills, and on how to steer them with simple commands.',
    'Before robots walked, I worked on robot navigation with deep reinforcement learning, machine learning for financial markets, and computer vision. I am now looking for a PhD position in robot learning.'
  ],
  interests: [
    'Sim-to-real reinforcement learning for humanoid and legged robots',
    'Perception for locomotion: depth, height-map reconstruction, terrain-aware control',
    'Motion priors and behavior foundation models for whole-body control',
    'Modeling the real robot (estimators, actuators, sensors) inside training'
  ],
  timeline: [
    { year: '2002', text: 'Born in Thanh Hoa, Vietnam.' },
    {
      year: '2017 – 2020',
      text: 'Le Loi High School, specialized class in Information Technology.'
    },
    {
      year: '2020 – 2024',
      text: "Bachelor's degree in Artificial Intelligence, FPT University."
    },
    { year: '2022', text: 'Contestant, ICPC Vietnam National 2021.' },
    {
      year: '2022 – 2023',
      text: 'Research assistant, FPT SAP Laboratory: led data mining for a gemstone identification project.'
    },
    {
      year: '2022 – 2023',
      text: 'Moderator, Vietnam Olympiad in Informatics community (VNOI).',
      href: 'https://vnoi.info/'
    },
    {
      year: '2023',
      text: 'Machine learning engineer and quantitative research intern, Finpros.'
    },
    {
      year: '2023',
      text: 'MicroMasters in Statistics and Data Science, MIT.',
      href: 'https://micromasters.mit.edu/ds/'
    },
    {
      year: '2024',
      text: 'AI engineer intern, Viettel Aerospace Institute, and Viettel Digital Talent: robot navigation among moving obstacles with deep RL and ROS.'
    },
    {
      year: '2025 – 2026',
      text: 'Reinforcement learning engineer intern, VinMotion.'
    },
    {
      year: '2026 – now',
      text: 'AI engineer, VinMotion: perceptive humanoid locomotion and behavior foundation models.'
    }
  ],
  hobbies: 'Photography, cooking, crafting, reading, cycling, and cats.',
  links: [
    {
      label: 'GitHub',
      handle: '@lehoangan2906',
      href: 'https://github.com/lehoangan2906',
      icon: 'github'
    },
    {
      label: 'LinkedIn',
      handle: 'an-le-hoang',
      href: 'https://www.linkedin.com/in/an-le-hoang/',
      icon: 'linkedin'
    }
  ]
}
