// Each section groups [quantity, component, purpose] by build stage.
export default {
  prosthetic: [
    ['HIL replay · tested', [
      ['1','ESP32-S3 N16R8','Frozen gesture classifier'],
      ['1','USB-C data cable','Board power and serial replay'],
      ['1','Laptop','CSV replay, dashboard and PyBullet simulation']
    ]],
    ['Single-channel recording · earlier study', [
      ['1','Muscle Sensor V3','Analog EMG envelope'],
      ['1','Three-lead electrode cable','Sensor input'],
      ['3','Electrode pads','Per recording setup'],
      ['2','9 V batteries','Split supply for the V3'],
      ['1','27 kΩ resistor','Upper divider leg'],
      ['1','10 kΩ resistor','Lower divider leg'],
      ['1','100 nF ceramic capacitor','ADC input filter'],
      ['1 set','Breadboard and jumpers','Prototype connections']
    ]],
    ['Physical hand · printed and on hand', [
      ['1 set','3D-printed InMoov hand parts','Printed, assembly pending'],
      ['1','PCA9685 PWM board','Available, integration pending'],
      ['2','Servos','Available for initial bench tests']
    ]],
    ['Physical integration · planned', [
      ['TBD','Additional servos','Final count and torque depend on the mechanism'],
      ['1 set','Tendon line and joint hardware','Finger transmission and pivots'],
      ['1','External servo supply','Rating pending motor selection']
    ]]
  ],
  stabilization: [
    ['Control and sensing', [
      ['1','STM32F103C6T6A Blue Pill','Controller and hardware PWM'],
      ['1','MPU-6500 six-axis IMU','Mounted on the final tilt horn']
    ]],
    ['Direct horn assembly', [
      ['2','JX PDI-6225MG-300 servos','One pan axis and one tilt axis'],
      ['2','Servo horns','Pan horn carries tilt servo, tilt horn carries IMU'],
      ['1 set','Moving base plate and mounting hardware','Mechanical support'],
      ['1','External servo supply','Capacity under simultaneous load pending verification']
    ]],
    ['Bench tools', [
      ['1','ST-Link V2','STM32 programming and debugging'],
      ['1','CP2102 USB-to-serial adapter','Bench logging'],
      ['1','ESP8266 NodeMCU','Earlier IMU calibration only']
    ]]
  ],
  'ros-nav': [
    ['Gazebo simulation · no physical robots required', [
      ['2','TurtleBot3 Burger models','Autonomous exploration'],
      ['1','10 × 10 m virtual office','Test environment'],
      ['2','Nav2 and SLAM Toolbox stacks','One navigation and mapping stack per robot'],
      ['1','ROS 2 coordinator','Map fusion and frontier assignment']
    ]]
  ],
  tracking: [
    ['Pan and tilt prototype', [
      ['1','Laptop with webcam','OpenCV face detection'],
      ['1','Arduino Uno','Serial command receiver'],
      ['2','MG996R positional servos','Pan and tilt'],
      ['1','Pan–tilt bracket','Camera support'],
      ['1','Regulated 5 V supply','External servo power'],
      ['1 set','USB cable and wiring','Serial and servo connections']
    ]]
  ],
  surveillance: [
    ['Camera and access nodes', [
      ['1','AI-Thinker ESP32-CAM','Video and photos'],
      ['1','ESP8266 NodeMCU','Access controller'],
      ['1','PIR sensor','Motion alerts'],
      ['1','DHT11','Temperature and humidity'],
      ['1','16 × 2 I²C LCD','Access challenge and status'],
      ['1','MG996R servo','Lock mechanism'],
      ['1','Relay module','Lighting control'],
      ['1 set','Push button and pull-up resistor','Request input'],
      ['2','AC/DC converters','Electronics power'],
      ['1','Separate motor supply','Servo power']
    ]]
  ],
  rover: [
    ['Remote and ground radio link', [
      ['1','AI-Thinker ESP32-CAM','Remote image capture'],
      ['1','DHT11','Environmental telemetry'],
      ['2','Ra-02 LoRa modules','One per endpoint'],
      ['2','Matching radio antennas','One per radio'],
      ['1','ESP8266 NodeMCU','Ground receiver'],
      ['1','External regulated supply','Camera node power'],
      ['1 set','Laptop and USB cable','Ground dashboard and serial link']
    ]]
  ],
  'human-following': [
    ['Mobile platform', [
      ['1','Arduino Uno','Following logic'],
      ['1','L293D motor shield','Wheel motor control'],
      ['4','Geared DC motors with wheels','Drive and steering'],
      ['1','HC-SR04-compatible module','Ultrasonic distance sensing'],
      ['2','Reflective IR modules','Left and right detection'],
      ['1','SG90 servo','Sensor sweep'],
      ['1 set','Chassis and sensor bracket','Mechanical frame'],
      ['1','Switched four-AA battery holder','Motor power'],
      ['1 set','Logic power and jumper wires','Controller and sensors']
    ]]
  ]
};
