// Optional per project: video: { src: '/videos/stairs.mp4', caption: 'My depth policy on real stairs' }
// (put the file in public/videos/).
export const featuredProjects = [
  {
    slug: 'perceptive-locomotion',
    title: 'Perceptive locomotion from onboard depth on a full-size humanoid',
    period: 'Sep – Dec 2026',
    summary:
      'A three-stage teacher–student pipeline that lets a full-size humanoid traverse challenging terrain using only its torso depth camera. Hardware results will be shared after public release.',
    role: 'I designed and trained the policies, built the evaluation tools and ran the hardware tests. The robot, its controller and some training components came from teammates.',
    figure: {
      steps: [
        {
          label: 'Teacher',
          detail: 'Privileged height scan, motion-prior style reward'
        },
        { label: 'Student', detail: 'Distilled from the teacher' },
        { label: 'Depth student', detail: 'Learned height-map reconstructor' },
        { label: 'Robot', detail: 'Onboard depth, C++ controller' }
      ],
      caption: 'Three-stage training, deployed as a single exported network.'
    },
    sections: [
      {
        heading: 'Problem',
        items: [
          'Traverse challenging terrain using only onboard depth and proprioception. Terrain edges matter most, and that is where real depth is worst: holes, blur and a fixed per-camera distortion.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'The pipeline above, following the SOLO recipe, trained with PPO and an adversarial motion prior in mjlab.',
          'A mirror-equivariant student: reflection symmetry built into every layer, so it cannot learn a one-sided lean.',
          'A parallel-linkage ankle model, complex terrain environments with obstacles, and tools that compare gait across training, sim-to-sim and the real controller.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'Hardware results on our full-size humanoid will be added once the capability is publicly released.',
          "Our team's MiniMotion stair climbing (video linked below) uses a training architecture closely related to this pipeline."
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Judge policies in sim-to-sim and on video, not from training curves. Matching a depth-noise model alone does not close the perception gap.'
        ]
      }
    ],
    references: [
      {
        label: 'SOLO (arXiv 2608.26583)',
        href: 'https://arxiv.org/abs/2608.26583'
      },
      {
        label: 'Adversarial Motion Priors (arXiv 2104.02180)',
        href: 'https://arxiv.org/abs/2104.02180'
      },
      { label: 'mjlab', href: 'https://github.com/mujocolab/mjlab' },
      {
        label: 'Team video: MiniMotion climbing stairs (not my policy)',
        href: 'https://www.facebook.com/share/v/1JsBzt6x7V/'
      }
    ]
  },
  {
    slug: 'sim-to-real',
    title: 'Putting the real robot into the training loop',
    period: '2026',
    summary:
      "Measuring a humanoid's estimator, actuators and depth camera, modeling them in simulation, and finding the cause of training collapses.",
    role: 'I built the estimator port, noise models, blow-up recorder and debugging tools. The camera comparison was a team report I contributed to.',
    figure: {
      steps: [
        { label: 'Robot logs', detail: 'Estimator, motors, depth camera' },
        {
          label: 'Measured effects',
          detail: 'Lag and bias, command delay, fixed depth error'
        },
        {
          label: 'Training simulator',
          detail: 'Effects modeled and randomized'
        },
        { label: 'Verification', detail: 'Sim-to-sim, then hardware' }
      ],
      caption:
        'Measure on the robot, model in simulation, verify before trusting.'
    },
    sections: [
      {
        heading: 'Problem',
        items: [
          'Policies that work in simulation fail on hardware for hard-to-see reasons: an orientation estimator that lags and drifts with speed, late motor commands, depth error that is fixed per camera. Generic noise large enough to cover the estimator made the policy stop alternating its legs.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          "A batched port of the robot's real orientation estimator into training, so the policy learns against its real lag and bias.",
          'Depth noise models fitted to real camera logs, with matching preprocessing in the C++ controller.',
          'A physics blow-up recorder with exact replay. It traced training collapses to stiff ankle-linkage randomization and to reward terms that were never reset; both are fixed.',
          'Reproduce-in-simulation debugging: a hop seen on the robot appeared only with extra motor delay, which then went into training.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'Training against the real estimator removed falls in sim-to-sim, but introduced a lateral drift that is still unexplained.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Several apparent RL instabilities were simulator bookkeeping. Model the specific sensor, estimator and actuator; generic randomization cannot replace them.'
        ]
      }
    ]
  },
  {
    slug: 'amp-parkour',
    title: 'Depth-based AMP parkour for humanoids, from Isaac Lab to mjlab',
    period: 'Jan – Aug 2026',
    summary:
      'Adversarial-motion-prior parkour policies for a small humanoid and a full-size humanoid, and the training lessons that made them deployable.',
    role: 'I built and trained the pipelines for both robots and ported them to mjlab.',
    figure: {
      steps: [
        {
          label: 'Motion capture',
          detail: 'Human clips, retargeted to the robot'
        },
        {
          label: 'Scratch training',
          detail: 'Easy terrain, motion-prior reward'
        },
        {
          label: 'Fine-tuning',
          detail: 'Deployment terrain, stronger randomization'
        },
        { label: 'Sim-to-sim', detail: 'Real C++ controller, rendered depth' }
      ],
      caption:
        'Two-stage training: the fine-tune removed a drift that no training metric showed.'
    },
    sections: [
      {
        heading: 'Problem',
        items: [
          'Train depth-based policies for stairs, gaps and boxes that keep a natural, alternating gait taken from human motion capture.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'Training pipelines in Isaac Lab (InstinctLab) with an adversarial motion prior, depth with frame dropout and delay, and foot-placement costs.',
          'A port to mjlab, so training physics matches the deployment-side MuJoCo simulator, with every setting audited against the original run.',
          'Sim-to-sim through the real C++ controller with rendered noisy depth.'
        ]
      },
      {
        heading: 'What I learned',
        items: [
          'Two-stage training is necessary: from-scratch policies were stable but jerky and drifted sideways until fine-tuned across a terrain shift.',
          'Clip gradient spikes instead of skipping updates; skipping froze the value function.',
          'A same-foot-first stair gait locks in early and worsens with more training; the fix is better data or a restart.'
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
      'Diagnosing why a learned velocity-to-skill encoder failed to steer a forward–backward whole-body model, and fixing the deployment pipeline for walking in sim-to-sim.',
    role: 'I did the diagnosis, evaluation tools and deployment fixes. The command encoder, recovery training and data mixing were built by my team on top of the open-source UFO framework.',
    figure: {
      steps: [
        { label: 'Velocity command', detail: 'Forward, sideways, turning' },
        { label: 'Command encoder', detail: 'Learned mapping' },
        { label: 'Skill code', detail: 'Latent z' },
        { label: 'Whole-body policy', detail: 'Behavior foundation model' }
      ],
      caption:
        'Goal: replace a fixed table of skill codes with a learned encoder.'
    },
    sections: [
      {
        heading: 'Problem',
        items: [
          'A behavior foundation model in the FB-CPR / BFM-Zero line is steered by a latent skill code. Deployment used a fixed table of codes, one per velocity bin; the goal was continuous velocity control.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'Tools that drive the policy with a held code and measure the velocity it reaches, plus a control experiment using codes taken straight from real motion clips.',
          'Several encoder training designs, and fixes for two deployment bugs: a wrong observation-history layout and double normalization in the exported model.'
        ]
      },
      {
        heading: 'Key finding',
        items: [
          'Single-frame codes never drive the policy, even from real clips; only codes averaged over many frames do. The encoder was trained toward the wrong target.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'With table codes, the model stands, walks and turns in C++ sim-to-sim. Continuous velocity control is still open.'
        ]
      }
    ],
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
      'Extending a whole-body behavior foundation model to stairs with perception, using gait metrics that exposed hopping hidden by step-count metrics.',
    role: 'I built the data pipeline, training changes and evaluation tools, and ran the experiments.',
    figure: {
      steps: [
        { label: 'LaFAN1', detail: 'Human motion capture' },
        { label: 'Robot clips', detail: 'Retargeted and floor-aligned' },
        { label: 'BFM training', detail: 'Imitation and terrain curriculum' },
        { label: 'Evaluation', detail: 'Tracking and gait statistics' }
      ],
      caption:
        'Gait statistics, not step counts, decided which runs were working.'
    },
    sections: [
      {
        heading: 'Problem',
        items: [
          'Extend a behavior foundation model to stairs with perception, following P-BFM and a TD-JEPA-style objective, on a full-size humanoid. Imitation, task drive and terrain compete, and runs take hundreds of millions of steps.'
        ]
      },
      {
        heading: 'What I built',
        items: [
          'A LaFAN1 retargeting pipeline, the training changes from the public P-BFM code, and stair and recovery evaluations.',
          'A gait-statistics tool (flight phase, cadence, stride) and an audit of our pipeline against the official code, with experiments on an H100 cluster.'
        ]
      },
      {
        heading: 'Key findings',
        items: [
          'Stronger task rewards made the robot climb more steps, but by hopping. The audit showed the imitation core had never converged and found a warm-up that silently switched off.'
        ]
      },
      {
        heading: 'Outcome',
        items: [
          'A long run on the plain public recipe gave the best gait so far, though still short of the motion-capture gait. It is paused while the GPUs serve other teams.'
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

export function findFeaturedProject(slug) {
  const project = featuredProjects.find(candidate => candidate.slug === slug)
  if (!project) throw new Error(`No featured project with slug "${slug}"`)
  return project
}
