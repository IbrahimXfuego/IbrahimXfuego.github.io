// Edit this file, then run npm run build. Empty links are automatically hidden.
export default {
  theme: 'cyan',
  profile: {
    name: 'Ibrahim Mallick',
    resumeName: 'Mohammed Ibrahim',
    semesterMean: '9.43/10',
    degree: 'B.E. Electronics & Computer Science',
    university: 'Mumbai University',
    institution: 'Rizvi College of Engineering',
    educationPeriod: '2023–2027',
    honours: 'Honours in Robotics',
    graduation: 'May 2027',
    email: 'iammallickibrahim@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mohammed-ibrahim-2315b534b',
    instagram: 'https://www.instagram.com/ibrahim_fuego/',
    github: 'https://github.com/IbrahimXfuego',
    resume: 'assets/mohammed-ibrahim-resume.pdf',
    photo: '', // Example: assets/portrait.webp
    avatar: 'assets/ibrahim-profile.webp',
    avatarAlt: 'Portrait of Ibrahim Mallick',
    personalPhoto: 'assets/ibrahim-outdoors.webp',
    personalPhotoAlt: 'Ibrahim outdoors, sitting beside a gorilla sculpture under the trees',
    siteUrl: 'https://ibrahimxfuego.github.io'
  },
  about: [
    'I’m a final-year Electronics and Computer Science engineering student with honours in Robotics. I’m drawn to the space where electronics, code, and mechanics become a working system.',
    'I like getting close to the hardware: running experiments, debugging unexpected behaviour, and understanding why a system does what it does. Embedded systems are my tool for exploring robotics and mechatronics.'
  ],
  projects: [
    {
      id: 'prosthetic', published: true, featured: true, number: '01', group: 'building',
      highlight: ['100%', '40/40 correct final commands', 'Rest, Open, Close and Point after confirmation in the recent replay. Across both sessions, 77/80 (96.25%). The five-gesture result across sessions was 86/100.'],
      title: 'EMG-Controlled Prosthetic Hand', status: 'In progress',
      category: 'EMBEDDED ROBOTICS',
      description: 'I replayed recorded muscle signals through a physical ESP32-S3 to control a simulated hand. The InMoov hand is printed. Motor integration comes next.',
      timeline: [
        ['done','Single-channel EMG','Compared classifiers for five gestures using recordings from my forearm.'],
        ['done','On-device inference','Deployed my frozen ensemble on the ESP32-S3 and published the model and preprint.'],
        ['done','3D printing','Printed the hand using the InMoov design by Gaël Langevin.'],
        ['current','Hardware-in-the-loop tested','The ESP32 matched the Python reference on 10,748 replay updates. The PyBullet hand reached the correct pose in 82 of 100 trials.'],
        ['next','Physical integration','Assemble tendons, connect the servo driver and calibrate finger travel.'],
        ['next','Physical grasp tests','Measure grip, release and motion timing on the assembled hand.']
      ],
      bullets: [],
      tags: ['ESP32-S3', 'sEMG', 'PyBullet', 'TinyML'],
      resumeBullets: [
        'Drove a 15-joint PyBullet hand using ESP32-S3 inference. All 10,748 replay decisions matched Python (9.68 ms median compute time).',
        'Achieved 100% confirmed command accuracy on the recent four-gesture replay subset (40/40), 77/80 across sessions and 86/100 for all five gestures. Printed the InMoov hand.'
      ],
      image: 'assets/hand.svg', alt: 'Illustration of the signal path to the prosthetic hand',
      caption: 'Design illustration · physical integration pending',
      repoUrl: 'https://github.com/IbrahimXfuego/emg-controlled-robotic-hand', demoUrl: 'assets/grasp-demo.mp4',
      paper: 'https://doi.org/10.5281/zenodo.25649539',
      model: 'https://github.com/IbrahimXfuego/single-channel-emg-esp32'
    },
    {
      id: 'stabilization', published: true, featured: true, number: '02', group: 'building',
      title: 'Single-IMU Two-Axis Stabilization', status: 'In progress', category: 'INERTIAL CONTROL',
      description: 'I’m building a pan and tilt mechanism to hold its orientation as the base moves. A single IMU on the tilt horn measures the motion that remains.',
      bullets: [
        'Calibrated the MPU-6500 and checked STM32 timer output using hardware loopback.',
        'Measured loaded tilt response and ran a first powered comparison between fixed PWM and feedback with pan held stationary.',
        'Next I’ll repeat the tilt comparison, test both axes and evaluate whether a servo model can improve disturbance estimation and delay compensation.'
      ],
      tags: ['STM32F103', 'MPU-6500', 'Feedback control', 'System identification'],
      resumeBullets: ['Calibrated one MPU-6500, verified STM32 PWM by timer loopback and measured loaded tilt response. Compared fixed PWM with feedback in an initial single-axis bench test.'],
      image: 'assets/stabilization.svg', alt: 'Single IMU mounted on the tilt horn above the pan servo and moving base',
      caption: 'Two-axis concept · single-axis feedback tested', repoUrl: '', demoUrl: ''
    },
    {
      id: 'ros-nav', published: true, featured: false, number: '03', group: 'completed',
      title: 'Multi-Robot Exploration with ROS 2', status: 'Completed simulation',
      category: 'AUTONOMOUS NAVIGATION',
      description: 'Two simulated TurtleBot3 Burgers autonomously explore an indoor office, build a shared map, and coordinate which areas to explore next.',
      bullets: [
        'Ran independent SLAM Toolbox and Nav2 stacks for each robot in Gazebo.',
        'Aligned and fused occupancy maps, then ranked exploration frontiers by A* travel cost.',
        'Assigned separate goals to both robots and benchmarked coordinated exploration against independent exploration.'
      ],
      tags: ['ROS 2', 'Gazebo', 'Nav2', 'SLAM Toolbox', 'A*'],
      resumeBullets: ['Coordinated two TurtleBot3 robots in Gazebo using Nav2, SLAM Toolbox and A* frontier costs. Benchmarked shared-map exploration against independent navigation.'],
      image: 'assets/ros-nav.webp', alt: 'Gazebo view of the simulated indoor office used for multi-robot exploration',
      caption: 'Gazebo simulation · indoor office',
      repoUrl: 'https://github.com/IbrahimXfuego/ros-nav', demoUrl: ''
    },
    {
      id: 'tracking', published: true, featured: false, number: '04', group: 'completed',
      title: 'Vision-Based Pan–Tilt Tracking', status: 'Completed prototype',
      category: 'VISION + MOTION',
      description: 'A camera-based face tracker that connects computer vision to a two-axis servo mechanism.',
      bullets: [
        'Used Python and OpenCV to detect a face and estimate its position in the camera frame.',
        'Sent tracking commands over serial to an Arduino Uno.',
        'Controlled pan and tilt with two MG996R servos.',
        'Added smoothing, dead-zone handling, and calibration to improve tracking stability.'
      ],
      tags: ['Python', 'OpenCV', 'Arduino Uno', 'Servo control'],
      resumeBullets: [
        'Used Python/OpenCV for face detection and position estimation; sent serial commands to an Arduino Uno controlling two MG996R pan and tilt servos.',
        'Added smoothing, dead-zone handling, and calibration to improve tracking stability.'
      ],
      image: 'assets/tracker.svg', alt: 'Conceptual pan–tilt camera mechanism with a tracking target',
      caption: 'Concept illustration · not a project photograph',
      repoUrl: 'https://github.com/IbrahimXfuego/pan-tilt-face-tracking', demoUrl: ''
    },
    {
      id: 'surveillance', published: true, featured: false, group: 'completed', number: '05',
      title: 'Smart Surveillance & Access Control', status: 'Completed hackathon prototype', category: 'IOT + ACCESS CONTROL',
      description: 'An ESP32-CAM and ESP8266 security prototype connecting camera streaming, remote authorization, and access-event monitoring.',
      bullets: [
        'Used ESP32-CAM for camera streaming in a multi-node security system.',
        'Connected an ESP8266 access-control module to Telegram for remote authorization and LCD status feedback.',
        'Built a custom IoT dashboard with timestamped audit logs and threshold alerts.',
        'Included remote device-control capabilities in the dashboard workflow.'
      ],
      tags: ['ESP32-CAM', 'ESP8266', 'Telegram', 'IoT dashboard'],
      resumeBullets: [
        'Built an ESP32-CAM security prototype and an ESP8266 access-control module with Telegram authorization and LCD feedback.',
        'Created an IoT dashboard with timestamped audit logs, threshold alerts, and remote device controls.'
      ],
      image: 'assets/security.svg', alt: 'Concept illustration of a camera node, remote approval, and access module',
      caption: 'Concept illustration · not a project photograph', repoUrl: 'https://github.com/IbrahimXfuego/secureit-surveillance-access', demoUrl: ''
    },
    {
      id: 'rover', published: true, featured: false, group: 'completed', number: '06',
      title: 'LoRa Rover Telemetry & Image Transfer', status: 'Completed prototype', category: 'WIRELESS + TELEMETRY',
      description: 'A LoRa communication prototype for rover telemetry and packet-based image transmission using ESP32 and ESP32-CAM.',
      bullets: [
        'Connected telemetry nodes using ESP32 hardware and LoRa communication.',
        'Transmitted sensor data across the wireless telemetry link.',
        'Fragmented ESP32-CAM image payloads into packets for reconstruction over a low-bandwidth channel.',
        'Used CRC validation and automated retry requests in the packet handler.'
      ],
      tags: ['ESP32', 'ESP32-CAM', 'LoRa', 'CRC / packet handling'],
      resumeBullets: [
        'Built an ESP32/LoRa telemetry platform for sensor-data transfer and ESP32-CAM image transmission.',
        'Fragmented image payloads for reconstruction; used CRC validation and automated retry requests in the packet handler.'
      ],
      image: 'assets/lora.svg', alt: 'Concept illustration of a rover-to-base wireless telemetry link with image packets',
      caption: 'Concept illustration · not a project photograph', repoUrl: 'https://github.com/IbrahimXfuego/lora-telemetry-image-link', demoUrl: ''
    },
    {
      id: 'human-following', published: true, featured: false, group: 'completed', number: '07',
      title: 'Human-Following Robot', status: 'Completed prototype', category: 'MOBILE ROBOTICS + SENSING',
      description: 'A wheeled human-following robot combining a chassis, IR sensors, and ultrasonic sensing.',
      bullets: [
        'Built the robot around a wheeled chassis.',
        'Integrated IR sensors as part of the following system.',
        'Used ultrasonic distance sensing to support following behaviour.'
      ],
      tags: ['Mobile robotics', 'IR sensors', 'Ultrasonic sensing'],
      resumeBullets: ['Built a human-following robot on a wheeled chassis, integrating IR sensors and ultrasonic distance sensing.'],
      image: 'assets/following.svg', alt: 'Concept illustration of a wheeled robot using sensors to follow a person',
      caption: 'Concept illustration · not a project photograph', repoUrl: 'https://github.com/IbrahimXfuego/arduino-human-following-robot', demoUrl: ''
    },

  ],
  skills: [
    { number: '01', name: 'Embedded & electronics', note: 'Hands-on tools & interfaces', items: ['Embedded C/C++', 'Arduino · ESP8266 · ESP32-CAM', 'STM32F103 / Blue Pill', 'GPIO · ADC · timers · PWM', 'Interrupts · UART', 'Sensor & actuator interfacing', 'PlatformIO · ST-LINK · oscilloscope'] },
    { number: '02', name: 'Robotics & controls', note: 'Hands-on communication; control concepts & exposure', items: ['EtherCAT · SOEM', 'Multiple actuators · SDO / PDO', 'SYNC0 synchronization', 'Jetson-to-actuator communication', 'CAN bus · RS-422', 'ROS 2 · Nav2 · Gazebo', 'PID · CSP / CSV motion modes', 'Ruckig · Isaac Sim · FOC concepts'] },
    { number: '03', name: 'Sensing & intelligence', note: 'Building on project experience', items: ['Python · OpenCV', 'Camera-based tracking', 'Jetson development exposure', 'Learning: estimation & IMU fusion', 'EMG classification & TinyML'] }
  ],
  experience: {
    role: 'Electronics & Control Systems Intern', company: 'Defence startup', period: 'Current',
    description: 'Gaining practical experience at the intersection of electronics, control systems, and robotics.',
    areas: ['EtherCAT / SOEM', 'Multiple actuators · SDO / PDO · SYNC0', 'Jetson-to-actuator communication', 'CAN bus · RS-422', 'Motor-control concepts & ESCs', 'Motion modes & trajectory generation', 'Isaac Sim', 'Computer vision & Jetson hardware', 'Electronics testing & system integration'],
    handsOn: 'Worked with EtherCAT and SOEM to connect Jetson hardware and multiple actuators, including SDO/PDO communication and SYNC0 synchronization.'
  },
  resume: {
    summary: 'Robotics honours student working on embedded inference, multi-robot navigation and actuator communication.',
    skills: [
      ['Embedded', 'Embedded C/C++, Arduino, ESP8266, ESP32-CAM, STM32F103; GPIO, ADC, timers, PWM, interrupts, UART'],
      ['Communication', 'EtherCAT, SOEM, SDO/PDO, SYNC0, Jetson-to-actuator integration; CAN bus and RS-422'],
      ['Vision and controls', 'Python, OpenCV, servo tracking; familiarity with PID, CSP/CSV, Ruckig, Isaac Sim, motor-control and FOC concepts'],
      ['Robotics and tools', 'ROS 2, Gazebo, Nav2, PyBullet, PlatformIO, oscilloscope, ST-LINK']
    ]
  },
  interests: [
    { icon: '↥', title: 'Strength training', text: 'Science-based lifting, tracking progress, and getting a little stronger.' },
    { icon: '△', title: 'Out on a trail', text: 'Hiking, fresh air, and a change of perspective.' },
    { icon: '◉', title: 'Nutrition & health', text: 'Learning about food, recovery, and the habits that add up.' },
    { icon: '▷', title: 'Off-duty interests', text: 'Following football and making time for a good anime.' }
  ]
};
