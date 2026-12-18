// Edit this file, then run npm run build. Empty links are automatically hidden.
export default {
  theme: 'cyan',
  profile: {
    name: 'Ibrahim Mallick',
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
    resume: 'assets/ibrahim-mallick-resume.pdf',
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
      title: 'TinyML Adaptive Prosthetic Hand', status: 'In progress',
      category: 'EMBEDDED INTELLIGENCE',
      description: 'From muscle signals to meaningful motion. Exploring an EMG-controlled hand with machine learning at the edge.',
      bullets: [
        'Developing a pipeline for EMG acquisition, signal processing, gesture classification, and hand actuation.',
        'Targeting open, close, point, and pinch gestures, with a fifth gesture to be finalized.',
        'Exploring compact models for on-device inference.',
        'Working toward repeatable evaluation of recognition, response time, and practical usability. Adaptive behaviour remains a development objective.'
      ],
      tags: ['EMG', 'TinyML', 'Signal processing', 'Embedded systems'],
      resumeBullets: [
        'Developing an EMG acquisition, signal-processing, gesture-classification, and actuation pipeline for a prosthetic hand.',
        'Exploring compact on-device models and five target gestures. Adaptive behaviour and performance evaluation remain development objectives.'
      ],
      image: 'assets/hand.svg', alt: 'Conceptual line illustration of an articulated hand and signal pathway',
      caption: 'Concept illustration · not a completed build',
      repoUrl: '', demoUrl: ''
    },
    {
      id: 'ros-nav', published: true, featured: false, number: '02', group: 'completed',
      title: 'Multi-Robot Exploration with ROS 2', status: 'Completed simulation',
      category: 'AUTONOMOUS NAVIGATION',
      description: 'Two simulated TurtleBot3 Burgers autonomously explore an indoor office, build a shared map, and coordinate which areas to explore next.',
      bullets: [
        'Ran independent SLAM Toolbox and Nav2 stacks for each robot in Gazebo.',
        'Aligned and fused occupancy maps, then ranked exploration frontiers by A* travel cost.',
        'Assigned separate goals to both robots and benchmarked coordinated exploration against independent exploration.'
      ],
      tags: ['ROS 2', 'Gazebo', 'Nav2', 'SLAM Toolbox', 'A*'],
      resumeBullets: ['Built and benchmarked a ROS 2 simulation in which two TurtleBot3 robots fuse occupancy maps and coordinate frontier exploration.'],
      image: 'assets/ros-nav.webp', alt: 'Gazebo view of the simulated indoor office used for multi-robot exploration',
      caption: 'Gazebo simulation · indoor office',
      repoUrl: 'https://github.com/IbrahimXfuego/ros-nav', demoUrl: ''
    },
    {
      id: 'tracking', published: true, featured: false, number: '03', group: 'completed',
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
      id: 'surveillance', published: true, featured: false, group: 'completed', number: '04',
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
      id: 'rover', published: true, featured: false, group: 'completed', number: '05',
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
      id: 'human-following', published: true, featured: false, group: 'completed', number: '06',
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
    { number: '02', name: 'Robotics & controls', note: 'Hands-on communication; control concepts & exposure', items: ['EtherCAT · SOEM', 'Multiple actuators · SDO / PDO', 'SYNC0 synchronization', 'Jetson-to-actuator communication', 'CAN bus · RS-422', 'PID · CSP / CSV motion modes', 'Ruckig · Isaac Sim · FOC concepts'] },
    { number: '03', name: 'Sensing & intelligence', note: 'Building on project experience', items: ['Python · OpenCV', 'Camera-based tracking', 'Jetson development exposure', 'Learning: estimation & IMU fusion', 'Developing: EMG processing & TinyML'] }
  ],
  experience: {
    role: 'Electronics & Control Systems Intern', company: 'Defence startup', period: 'Current',
    description: 'Gaining practical experience at the intersection of electronics, control systems, and robotics.',
    areas: ['EtherCAT / SOEM', 'Multiple actuators · SDO / PDO · SYNC0', 'Jetson-to-actuator communication', 'CAN bus · RS-422', 'Motor-control concepts & ESCs', 'Motion modes & trajectory generation', 'Isaac Sim', 'Computer vision & Jetson hardware', 'Electronics testing & system integration'],
    handsOn: 'Worked with EtherCAT and SOEM to connect Jetson hardware and multiple actuators, including SDO/PDO communication and SYNC0 synchronization.'
  },
  resume: {
    summary: 'Electronics and Computer Science engineering student with honours in Robotics, graduating in May 2027. Hands-on work with embedded systems, computer vision, EtherCAT/SOEM, and actuator communication; interested in robotics, controls, and intelligent physical systems.',
    skills: [
      ['Embedded', 'Embedded C/C++, Arduino, ESP8266, ESP32-CAM, STM32F103; GPIO, ADC, timers, PWM, interrupts, UART'],
      ['Communication', 'EtherCAT, SOEM, SDO/PDO, SYNC0, Jetson-to-actuator integration; CAN bus and RS-422'],
      ['Vision and controls', 'Python, OpenCV, servo tracking; familiarity with PID, CSP/CSV, Ruckig, Isaac Sim, motor-control and FOC concepts'],
      ['Tools and learning', 'PlatformIO, oscilloscope, ST-LINK; developing EMG/TinyML skills and exploring estimation']
    ]
  },
  interests: [
    { icon: '↥', title: 'Strength training', text: 'Science-based lifting, tracking progress, and getting a little stronger.' },
    { icon: '△', title: 'Out on a trail', text: 'Hiking, fresh air, and a change of perspective.' },
    { icon: '◉', title: 'Nutrition & health', text: 'Learning about food, recovery, and the habits that add up.' },
    { icon: '▷', title: 'Off-duty interests', text: 'Following football and making time for a good anime.' }
  ]
};
