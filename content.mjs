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
      title: 'EMG-Controlled Prosthetic Hand', status: 'In progress',
      category: 'EMBEDDED ROBOTICS',
      description: 'I replayed recorded muscle signals through a physical ESP32-S3 to control a simulated hand. The InMoov hand is printed. Motor integration comes next.',
      bullets: [],
      tags: ['ESP32-S3', 'sEMG', 'PyBullet', 'TinyML'],
      resumeBullets: [
        'Combined Extra Trees, spectral LDA and logistic regression to classify five hand gestures from single-channel EMG. Classified 86 of 100 trials correctly across two sessions.',
        'Deployed the ensemble on an ESP32-S3 to drive a 15-joint simulated hand. All 10,748 replay decisions matched Python, with a median compute time of 9.68 ms.'
      ],
      image: 'assets/hand.svg', alt: 'Illustration of the signal path to the prosthetic hand',
      caption: 'Design illustration · physical integration pending',
      repoUrl: 'https://github.com/IbrahimXfuego/emg-controlled-robotic-hand', demoUrl: '',
      paper: 'https://doi.org/10.5281/zenodo.25649539',
      model: 'https://github.com/IbrahimXfuego/single-channel-emg-esp32'
    },
    {
      id: 'stabilization', published: true, featured: false, number: '02', group: 'completed',
      title: 'Single-IMU Two-Axis Stabilization', status: 'Completed prototype', category: 'INERTIAL CONTROL',
      description: 'I built a two-axis gimbal that uses one IMU to keep a pointer aimed in its starting direction as the base moves.',
      bullets: [
        'Ran a quaternion-based error-state Kalman filter on the STM32 to estimate orientation and gyro bias.',
        'Measured servo response under load and used a delay model to anticipate motion on both axes.',
        'Recorded 2.69° pan and 2.10° tilt RMS pointing error over one 62.56-second hand-driven trial, estimated by the onboard IMU.'
      ],
      tags: ['STM32F103', 'MPU-6500', 'Embedded C', 'QB-ESKF'],
      resumeBullets: ['Implemented a quaternion error-state Kalman filter (QB-ESKF) in C to estimate attitude and gyro bias from one IMU. Modeled servo response to compensate for delay in the two-axis PI controller.',
        'Recorded RMS pointing errors of 2.69° in pan and 2.10° in tilt during a 62.6-second powered trial, using the onboard attitude estimate.'],
      image: 'assets/stabilization.jpg', alt: 'Move the base and watch the wooden pointer as the servos compensate.',
      caption: 'Move the base and watch the wooden pointer as the servos compensate.', repoUrl: 'https://github.com/IbrahimXfuego/Single-IMU-Two-Axis-Stabilization', demoUrl: 'assets/stabilization.mp4'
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
        'Detected faces in OpenCV and sent pan and tilt commands over serial to an Arduino Uno driving two MG996R servos.',
        'Added smoothing, dead-zone handling, and calibration to improve tracking stability.'
      ],
      image: 'assets/tracking.jpg', alt: 'Watch the servo arm follow the face outlined on the laptop screen.',
      caption: 'Watch the servo arm follow the face outlined on the laptop screen.', repoUrl: 'https://github.com/IbrahimXfuego/pan-tilt-face-tracking', demoUrl: 'assets/tracking.mp4'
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
        'Paired ESP32-CAM video with an ESP8266 access controller for Telegram authorization and LCD feedback.',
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
        'Split images into packets and implemented CRC checks and automatic retries for reconstruction over LoRa.'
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
    { number: '01', name: 'Embedded & electronics', note: 'Hands-on tools & interfaces', items: ['Embedded C/C++', 'Arduino · ESP8266 · ESP32-CAM', 'STM32F103 / Blue Pill', 'GPIO · ADC · timers · PWM', 'Interrupts · UART · I2C · SPI', 'Hardware PWM · timer loopback', 'Sensor & actuator interfacing', 'PlatformIO · ST-LINK · oscilloscope'] },
    { number: '02', name: 'Robotics & controls', note: 'Hands-on communication; control concepts & exposure', items: ['EtherCAT · SOEM', 'eRob actuator integration', 'SDO / PDO · SYNC0 synchronization', 'Jetson-to-actuator communication', 'System identification · servo modeling', 'PI control · delay compensation', 'CAN bus · RS-422', 'ROS 2 · Nav2 · Gazebo', 'PID · CSP / CSV motion modes', 'Ruckig · Isaac Sim · FOC concepts'] },
    { number: '03', name: 'Estimation & machine learning', note: 'Embedded perception and inference', items: ['Python · OpenCV', 'Camera-based tracking', 'Extra Trees · LDA · logistic regression', 'MPU-6500 calibration · sensor fusion', 'Quaternion error-state Kalman filter (QB-ESKF)', 'State estimation · attitude and gyro bias', 'Machine learning · EMG classification', 'TinyML · on-device inference'] }
  ],
  experience: {
    role: 'Electronics & Control Systems Intern', company: 'Defence startup', period: 'Current',
    description: 'My internship focuses on actuator communication, electronics testing and system integration.',
    areas: ['EtherCAT / SOEM', 'eRob actuators · SDO / PDO · SYNC0', 'Jetson-to-actuator communication', 'CAN bus · RS-422', 'Motor-control concepts & ESCs', 'Motion modes & trajectory generation', 'Isaac Sim', 'Computer vision & Jetson hardware', 'Electronics testing & system integration'],
    handsOn: 'Integrated multiple eRob actuators with a Jetson using SOEM over EtherCAT. Worked with SDOs for device configuration, PDOs for cyclic data exchange and SYNC0 for synchronization.'
  },
  resume: {
    summary: 'Electronics and Computer Science undergraduate pursuing honours in Robotics. Research interests include state estimation, sensor fusion and machine learning on microcontrollers for robotic control.',
    skills: [
      ['Estimation and control', 'IMU sensor fusion, quaternion ESKF, gyro bias estimation, system identification, PI control'],
      ['Machine learning', 'TinyML, EMG signal processing, Extra Trees, spectral LDA, logistic regression, on-device inference'],
      ['Embedded systems', 'C, C++, Python, STM32, ESP32-S3, FreeRTOS, I2C, SPI, UART, PWM, PlatformIO, Git'],
      ['Robotics and vision', 'eRob actuators, NVIDIA Jetson, ROS 2, Nav2, Gazebo, PyBullet, OpenCV'],
      ['Communication', 'EtherCAT, SOEM, SDO/PDO, SYNC0, CAN bus, RS-422, LoRa, MQTT']
    ]
  },
  interests: [
    { icon: '↥', title: 'Strength training', text: 'Science-based lifting, tracking progress, and getting a little stronger.' },
    { icon: '△', title: 'Out on a trail', text: 'Hiking, fresh air, and a change of perspective.' },
    { icon: '◉', title: 'Nutrition & health', text: 'Learning about food, recovery, and the habits that add up.' },
    { icon: '▷', title: 'Off-duty interests', text: 'Following football and making time for a good anime.' }
  ]
};
