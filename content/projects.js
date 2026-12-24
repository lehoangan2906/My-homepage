export const featuredProjects = [
  {
    slug: 'stair-locomotion',
    title: 'Stair climbing from onboard depth on a full-size humanoid',
    period: 'Sep – Dec 2026',
    summary:
      'A three-stage teacher–student pipeline that lets a 27-DoF humanoid climb pyramid stairs and real stairwells using only its torso depth camera.',
    tags: [
      'Reinforcement learning',
      'Depth perception',
      'Sim-to-real',
      'Hardware'
    ],
    sections: [
      {
        heading: 'Problem',
        items: [
          'Climb and descend real stairs (open pyramids, then stairwells with landings, railings, walls and people) from onboard depth and proprioception alone, with a natural gait.',
          'Stair edges matter most for foot placement, and that is exactly where real depth is worst: holes, mixed pixels, blur and a fixed per-camera distortion.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'A teacher–student pipeline following the SOLO recipe: a teacher with a privileged height scan and an AMP style reward, a distilled student, and a depth student with a learned height-map reconstructor, exported as one network for the onboard controller.',
          'A mirror-equivariant student: reflection symmetry built into every layer (linear, convolution, attention, LSTM), so the student cannot learn a one-sided lean. The exported network keeps the same interface, so deployment needed no changes.',
          'The parallel-linkage ankle model: linkage in MuJoCo, ankle inverse kinematics, retargeted motion clips and the matching ankle mode on the deployment side.',
          'Stairwell environments: railings, landings with walk-and-turn commands, and wall and pedestrian obstacles with a "stop calmly, never back away" behavior.',
          'Evaluation tools that measure the same gait metrics on the same stair in the training simulator, in Python sim-to-sim and in the C++ controller running in MuJoCo, plus replay tools for robot logs.'
        ]
      },
      {
        heading: 'Key decisions',
        items: [
          'Symmetry built into the architecture instead of symmetry losses: the teacher was symmetric, but the student learned a lean that changed from checkpoint to checkpoint.',
          'Checkpoints are judged in sim-to-sim and on video, never from training curves. A crossing on hardware counts only if it is clean.',
          'Heavy randomization only during fine-tuning; it hurt learning from scratch.'
        ]
      },
      {
        heading: 'Training and sim-to-real setup',
        items: [
          'GPU-parallel PPO with an adversarial motion prior in mjlab (MuJoCo Warp), on procedurally generated stairs, gaps and stairwells with a curriculum.',
          'Randomized mass, center of mass, friction, motor offsets, strength and delay, linkage stiffness, camera pose and intrinsics; depth holes, blur, distortion, dropped frames and latency.',
          'Validation chain: training simulator → MuJoCo sim-to-sim with the real C++ controller and rendered noisy depth → hardware.'
        ]
      },
      {
        heading: 'Outcome on the real robot',
        items: [
          'On pyramid stairs, a depth student walked long hardware sessions of repeated climbs and descents without falling.',
          'In a real stairwell, a later student climbed several flights in a row, landings included, without help. Descending stairwells is still open: it rushes and places its feet poorly.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Matching the noise model is not enough: a student trained on robot-like blurred depth edges did worse on hardware.',
          'Instrument before hypothesizing: log real observations and actions, compare them with training, and reproduce the effect in simulation before changing training.'
        ]
      }
    ],
    teamNote:
      'Built within a robotics team. The robot, its C++ controller and some training components (a height-map reconstructor variant, a randomization set, the stairwell terrain) came from teammates; I integrated and extended them.',
    references: [
      {
        label: 'SOLO (arXiv 2608.26583)',
        href: 'https://arxiv.org/abs/2608.26583'
      },
      {
        label: 'Adversarial Motion Priors (arXiv 2104.02180)',
        href: 'https://arxiv.org/abs/2104.02180'
      },
      { label: 'mjlab', href: 'https://github.com/mujocolab/mjlab' }
    ]
  },
  {
    slug: 'sim-to-real',
    title: 'Putting the real robot into the training loop',
    period: '2026',
    summary:
      "Measuring a humanoid's estimator, actuators and depth camera and modeling them in simulation, plus a recorder that found the cause of training collapses.",
    tags: ['Sim-to-real', 'State estimation', 'Simulation', 'Debugging'],
    sections: [
      {
        heading: 'Problem',
        items: [
          'Policies that look fine in simulation fail on hardware for reasons that are hard to see: an orientation estimator that lags and drifts with speed, motor commands that arrive late, depth error that is fixed per camera rather than random.',
          'Generic observation noise is the usual fix, but enough of it to cover the estimator made the policy stop alternating its legs on stairs.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          "A batched, stateful port of the robot's real onboard orientation estimator as a training observation, so the policy learns against the real lag and bias instead of generic noise.",
          'Depth noise models fitted to real camera logs (fixed distortion, hole statistics, edge dropout, mount-angle offset), and the matching hole-aware depth preprocessing in the C++ controller.',
          'A physics blow-up recorder with exact CPU replay. It traced training collapses to the stiff end of the ankle-linkage stiffness randomization and to reward terms whose state was never reset between episodes. Both are fixed.',
          'Reproduce-in-simulation debugging of hardware failures: a sideways hop seen on the robot appeared in simulation only with extra motor-command delay, which then went into training as delay randomization.',
          "Traced recurring depth-stream stalls on the robot to the camera computer's own capture pipeline, using timestamps from both ends of the link.",
          'Part of a camera comparison (stereo vs. active-infrared depth) for stair perception.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'Training against the real estimator removed falls in sim-to-sim tests that used the real estimator, but brought a new lateral drift I have not explained yet.',
          'The collapse fixes are part of the training code used for the stair policies.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Collapses that looked like RL instability came from the simulator setup: physics and reward bookkeeping.',
          'Model the specific sensor, estimator and actuator; generic randomization cannot stand in for them.'
        ]
      }
    ]
  },
  {
    slug: 'amp-parkour',
    title: 'Depth-based AMP parkour for humanoids, from Isaac Lab to mjlab',
    period: 'Jan – Aug 2026',
    summary:
      'Adversarial-motion-prior parkour policies for a 23-DoF small humanoid and two full-size robot revisions, and the training lessons that made them deployable.',
    tags: ['Reinforcement learning', 'Motion priors', 'Isaac Lab', 'mjlab'],
    sections: [
      {
        heading: 'Problem',
        items: [
          'Train depth-based policies for stairs, gaps and boxes that keep a natural, alternating gait taken from human motion capture.',
          'Gait quality does not show up in training metrics: two policies with the same reward curves can behave completely differently.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'Training pipelines in Isaac Lab (InstinctLab) for the small and full-size robots: motion data from retargeted human motion capture, a depth camera with frame dropout and delay, self-collision and foot-placement costs.',
          'A port of the pipeline to mjlab, auditing every reward, terrain and optimizer setting against the original from-scratch run.',
          'Sim-to-sim through the real C++ controller in MuJoCo with rendered noisy depth.',
          'Ports of both robots into a perceptive motion-tracking codebase (mjlab backend).'
        ]
      },
      {
        heading: 'Key decisions',
        items: [
          'Two-stage training is mandatory. From-scratch policies were stable but jerky, with a steady lateral drift; fine-tuning across a terrain shift (easy treads first, then the deployment treads) removed it.',
          'Clip the gradient norm instead of skipping updates on gradient spikes: skipping froze the value function for good.',
          'Move to mjlab so the training physics matches the deployment-side MuJoCo simulator and avoids the noise-for-estimator trade-off.',
          'When porting, copy the exact recipe of the from-scratch run, not the latest fine-tune settings.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Leading with the same foot on stairs locks in early in training and gets worse with more training. The fix is in the data or a restart, not more iterations.',
          'Reward shaping for softer footstrikes did nothing.',
          'Gait keeps improving long after the training curves flatten.'
        ]
      }
    ],
    references: [
      {
        label: 'InstinctLab',
        href: 'https://github.com/project-instinct/instinctlab'
      },
      { label: 'mjlab', href: 'https://github.com/mujocolab/mjlab' }
    ]
  },
  {
    slug: 'bfm-velocity-control',
    title: 'Driving a behavior foundation model with velocity commands',
    period: 'Aug – Sep 2026',
    summary:
      'Why a learned velocity-to-skill encoder could not steer a forward–backward whole-body model, and the deployment fixes that got it walking in sim-to-sim.',
    tags: ['Behavior foundation models', 'Unsupervised RL', 'Deployment'],
    sections: [
      {
        heading: 'Problem',
        items: [
          'A whole-body behavior foundation model in the FB-CPR / BFM-Zero line is steered by a latent skill code. Deployment used a fixed table of codes, one per velocity bin.',
          'The goal was continuous velocity control: map forward, sideways and turning speed to a code with a learned encoder and drop the table.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'Evaluation tools that drive the policy with a held code and measure the velocity it actually reaches, plus a control experiment that feeds codes taken straight from real motion clips.',
          'Several training designs for the command encoder (forced injection, frozen anchor, live re-embedded anchor).',
          'Found two deployment bugs behind a collapse in sim-to-sim: a wrong observation-history layout and observations normalized twice in the exported model.',
          'Controller features: selectable code source (encoder or table), direct entry into whole-body control, closed-loop speed trim.'
        ]
      },
      {
        heading: 'Key finding',
        items: [
          'Codes from a single frame never drive the policy, even when taken from real clips; only codes averaged over many frames produce sustained walking. The encoder was trained toward the wrong target, so no amount of tuning could have fixed it.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'With table codes, the model stands, walks forward and backward and turns correctly in C++ sim-to-sim. Continuous velocity control is still open.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Design a control experiment that separates a bad target from a bad optimizer before tuning either.'
        ]
      }
    ],
    teamNote:
      'The command-encoder mechanism, recovery training and data mixing were built by my team on top of the open-source UFO framework; my part is listed above.',
    references: [
      { label: 'BFM-Zero', href: 'https://github.com/LeCAR-Lab/BFM-Zero' },
      { label: 'UFO', href: 'https://github.com/Roboparty/UFO' },
      {
        label: 'Meta Motivo (FB-CPR)',
        href: 'https://github.com/facebookresearch/metamotivo'
      }
    ]
  },
  {
    slug: 'perceptive-bfm',
    title: 'A perceptive behavior foundation model for stairs',
    period: 'Oct – Nov 2026 · simulation',
    summary:
      'Extending a whole-body behavior foundation model to stairs with perception, and a gait tool that showed "climbing more steps" really meant hopping.',
    tags: ['Behavior foundation models', 'Perception', 'Large-scale training'],
    sections: [
      {
        heading: 'Problem',
        items: [
          'Extend a behavior foundation model to rough terrain and stairs with perception, following P-BFM and a TD-JEPA-style objective, on a full-size humanoid.',
          'Imitation of human motion, task drive and terrain all compete, and runs take hundreds of millions of steps on shared GPUs.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'A LaFAN1 retargeting and data pipeline for the robot (mirroring, floor alignment, stair clips used only by the discriminator).',
          'The training differences from the public P-BFM code, ported into our framework, plus a terrain curriculum and evaluations for stairs and fall recovery.',
          'A gait-statistics tool (flight phase, cadence, stride) computed from recorded rollouts.',
          'A read-only audit comparing our pipeline with the official P-BFM code; experiments on an H100 Slurm cluster.'
        ]
      },
      {
        heading: 'Key findings',
        items: [
          'Pushing harder on the task made the robot climb more steps, but the gait tool showed it was hopping, and the hopping spread to flat ground.',
          'The audit found the root cause: the imitation core had never converged. It also found a flat-terrain warm-up that silently switched off after any warm start.',
          'I switched to the plain public recipe with one long run and go/no-go checks on motion tracking and gait statistics.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'The long run passed its first tracking check and had the best gait of any run so far, though still short of the motion-capture gait. It is paused while the GPUs are used by other teams.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Add behavior metrics before tuning rewards.',
          'When results lag a public method, audit the differences against the reference code before inventing fixes.'
        ]
      }
    ],
    references: [
      {
        label: 'P-BFM (arXiv 2610.15833)',
        href: 'https://arxiv.org/abs/2610.15833'
      },
      {
        label: 'TD-JEPA (arXiv 2510.00739)',
        href: 'https://arxiv.org/abs/2510.00739'
      },
      {
        label: 'LaFAN1',
        href: 'https://github.com/ubisoft/ubisoft-laforge-animation-dataset'
      }
    ]
  }
]

export const otherWork = [
  {
    title: 'English translation of Robotics_Notebooks',
    text: 'Translated the 32 learning roadmaps of an open Chinese robotics-learning wiki into English, with a script that keeps cross-links valid across both languages.',
    href: 'https://github.com/ImChong/Robotics_Notebooks'
  }
]

export const earlierProjects = [
  {
    title: 'Robot navigation with deep reinforcement learning',
    text: 'Research on letting a robot navigate autonomously while avoiding static and moving obstacles, with deep RL and ROS (Viettel Aerospace Institute, 2024).'
  },
  {
    title: 'Super Mario Bros with reinforcement learning',
    image: '/images/earlier/mario.jpg',
    text: 'A PPO agent that learns to play Super Mario Bros (PyTorch, OpenAI Gym, gym-super-mario-bros).'
  },
  {
    title: 'Multi-objective RL for recommender systems',
    image: '/images/earlier/recommender.png',
    text: 'Literature study on finding multi-objective optimal recommendations with reinforcement learning.'
  },
  {
    title: 'Personal fitness assistant',
    image: '/images/earlier/fitness.png',
    text: 'Detects and corrects workout poses in real time with MediaPipe Pose and an LSTM.'
  },
  {
    title: 'Gemstone identification',
    image: '/images/earlier/gemstone.jpg',
    text: 'A lab project contracted by a company: real-time gemstone recognition in a mobile app. I led data collection (web crawlers, cleaning, labeling) and fine-tuned ResNet and EfficientNet models.'
  },
  {
    title: 'Text-to-image with Stable Diffusion',
    image: '/images/earlier/stable-diffusion.png',
    text: 'A desktop app that generates images from text with Stable Diffusion (PyTorch, Tkinter).',
    href: 'https://bit.ly/Text-to-images-using-Stable-Diffusion'
  },
  {
    title: 'Stock price trend prediction',
    image: '/images/earlier/stock.png',
    text: 'Combining machine learning with technical-analysis indicators to predict near-term market trends (Finpros).'
  },
  {
    title: 'Image to hand drawing',
    image: '/images/earlier/hand-drawing.png',
    text: 'Turns photos into pencil-style drawings by detecting edges and shading with OpenCV.'
  },
  {
    title: 'GUI calculator',
    image: '/images/earlier/calculator.png',
    text: 'A calculator with a graphical interface in Python.',
    href: 'https://github.com/lehoangan2906/Playground/tree/main/calculator'
  }
]

export function findFeaturedProject(slug) {
  const project = featuredProjects.find(candidate => candidate.slug === slug)
  if (!project) throw new Error(`No featured project with slug "${slug}"`)
  return project
}
