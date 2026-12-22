// All page content. Edit this file to update the site.
const PROFILE = {
  email: 'tuan.nguyenvan131102@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=kERDBJgAAAAJ',
  linkedin: 'https://www.linkedin.com/in/tuan-nguyen-023902292/',
  lab: 'https://sites.google.com/view/pom-labs-snut/home',
};

// Research themes. Each has one 3D scene (images/<id>.webp) and three simulated panels.
const THEMES = [
  { id: 'lsp', title: 'Laser-sustained plasma: a light source held by a laser',
    where: 'POM Lab, SeoulTech, 2026',
    text: ['In a laser-sustained plasma (LSP), a focused laser keeps a small xenon plasma burning inside a glass bulb. The result is a very bright, broadband source for inspection and spectroscopy.',
      'Our CLEO Pacific Rim 2026 paper studies how noise passes through this system by using its transfer function.'],
    alt: 'A red laser beam focused by a lens into a xenon bulb with a glowing plasma in front of a gold reflector',
    link: ['10.1109/cleo-pr70283.2026.11765849', 'Read the paper'],
    panels: [['Intensity of a focused laser beam near its waist, on a log scale.'], ['Transfer function of a simple low-pass model with a cut-off at 400 Hz.'], ['The same model in time: fast laser noise is smoothed in the emitted light.']] },
  { id: 'spec', title: 'Measuring the temperature inside a plasma scrubber',
    where: 'POM Lab, SeoulTech, 2025 to present',
    text: ['Plasma scrubbers clean the exhaust gas of semiconductor processes, and their efficiency depends on the plasma. The goal of this project is to measure the temperature in the plasma chamber from the light it emits, without touching the plasma.',
      'I develop a spatial heterodyne spectrometer, an interferometer with no moving parts that records a whole spectrum in one image. I also train machine learning models on simulated spectra, so that the temperature can be predicted without a slow fit for every measurement.'],
    alt: 'Spectrometer on an optical table: a violet plasma, a beam splitter, two gratings and a detector showing interference fringes',
    panels: [['Interference fringes of five argon lines on the detector.'], ['The spectrum recovered from b by Fourier transform. Labels are in nanometres.'], ['Rotational band of N₂⁺ at 391 nm. The tail grows as the gas gets hotter.']] },
  { id: 'slm', title: 'Square laser patterns that reveal surface cracks',
    where: 'POM Lab, SeoulTech, 2026',
    text: ['A spatial light modulator (SLM) turns one laser beam into a square pattern of equal spots. The pattern heats the edges of a chip package in one step, which suits inspection on a production line.',
      'The target is cracks on the surface of the epoxy moulding compound (EMC) that protects the chip. A crack changes how the heated surface behaves, and speckle interferometry can show this change as phase.'],
    alt: 'A spatial light modulator sends a square array of laser spots onto the edges of a chip package',
    panels: [['Computed hologram phase for the modulator.'], ['The square spot pattern this hologram makes at the focus.'], ['Simulated speckle phase map. The fringes break at a crack.']] },
  { id: 'car', title: 'Sensor fusion for vehicle classification',
    where: 'Hanoi University of Science and Technology, 2024 to 2026',
    text: ['Sensor fusion combines several small, low-cost sensors to classify the vehicles in traffic. A laser rangefinder gives the shape and an infrared sensor gives the heat pattern, and together they reached 94% average accuracy. In a related study, one magnetic sensor under the lane marking separated legal driving from lane crossing with 89.75% accuracy.',
      'The neural networks are light enough for embedded boards. This work led to my engineering thesis and three journal papers.'],
    alt: 'A car on a wet road, scanned by a green laser fan, with blue magnetic field lines and a sensor in the lane marking',
    link: ['10.58845/jstt.utt.2026.en.6.5.364-377', 'Read the latest paper'],
    panels: [['Magnetic field around a vehicle, modelled as two dipoles.'], ['Vertical field at the sensor for a car in its lane and a car crossing the line.'], ['Height profile and infrared signal of a passing car.']] },
];

const PUBS = [
  { year: 2026, title: 'Enhancing multi-sensor classification robustness under noise via adaptive attention fusion', authors: ['Nguyen Van Tuan','Chu Tien Dat','Vu Van Quang','Bui Hai Dang','Nguyen Minh Tri','Nguyen Duc Son','Vu Toan Thang'], venue: 'Journal of Science and Transport Technology 6(5), 364–377', doi: '10.58845/jstt.utt.2026.en.6.5.364-377' },
  { year: 2026, title: 'Transfer-Function-Based Noise Analysis in a Laser-Sustained Xenon Plasma System', authors: ['Hieu Tran','Tuan Nguyen','Joohyung Lee'], venue: 'CLEO Pacific Rim 2026, Beijing', doi: '10.1109/cleo-pr70283.2026.11765849' },
  { year: 2026, title: 'Vehicle Classification Using Combined Laser Rangefinder and Pyroelectric Infrared Sensors in a Real Dynamic Environment', authors: ['Vu Van Quang','Nguyen Van Tuan','Nguyen Nam Anh','Nguyen Tien Dung','Vu Toan Thang','Bui Hai Dang'], venue: 'Journal of Science and Transport Technology 6(1)', doi: '10.58845/jstt.utt.2026.en.6.1.112-123' },
  { year: 2025, title: 'Real-time Vehicle Behavior Classification using Single 3-Axis Magnetic Field Sensor and Neural Network', authors: ['Vu Van Quang','Nguyen Van Tuan','Bui Hai Dang','Vu Toan Thang'], venue: 'Journal of Science and Transport Technology 5(3), 98–111', doi: '10.58845/jstt.utt.2025.en.5.3.98-111' },
  { year: 2025, title: 'Diversity Tools of Self-feeding Robot Arm', authors: ['Ta Thi Thuy Huong','Nguyen Van Tuan','Le Minh Duc','Nguyen Anh Tu','Vu Toan Thang'], venue: 'MMMS 2024, Lecture Notes in Mechanical Engineering, 339–345', doi: '10.1007/978-3-031-96126-7_42' },
  { year: 2025, title: 'A Real-Time Monitoring System Cooperated with Digital Twin for Robotic Arm', authors: ['Truong Minh Duc','Nguyen Van Tuan','Chu Tien Dat','Le Minh Duc','Vu Toan Thang'], venue: 'MMMS 2024, Lecture Notes in Mechanical Engineering, 329–337', doi: '10.1007/978-3-031-96126-7_41' },
];

// Live lookup: a paper is accepted only with my exact name AND one of these co-authors.
const COAUTHORS = ['Vu Toan Thang', 'Vu Van Quang', 'Bui Hai Dang', 'Chu Tien Dat', 'Joohyung Lee'];
const QUERIES = ['query.author=Nguyen+Van+Tuan+Vu+Toan+Thang&filter=from-pub-date:2024-01', 'query.author=Tuan+Nguyen+Joohyung+Lee&filter=from-pub-date:2025-09'];

const TIMELINE = [
  ['Sep 2025 to present', 'Master’s student in Optics', 'Precision Optics Metrology Lab, Department of Mechanical System Design Engineering, SeoulTech. Advisor: Prof. Joohyung Lee'],
  ['Feb to Apr 2025', 'Automation intern', 'Samsung Electronics Vietnam Thai Nguyen'],
  ['Sep 2023 to Aug 2024', 'Embedded intern', 'FPT Software'],
  ['Jan 2023 to Aug 2025', 'Head of Fablab-418M', 'Hanoi University of Science and Technology. Training and internal programming textbooks'],
  ['Sep 2020 to Aug 2025', 'Engineer in Mechatronics', 'School of Mechanical Engineering, Hanoi University of Science and Technology'],
];
const SKILLS = [
  ['Optical and mechanical design', 'Zemax ray tracing, CATIA, SolidWorks, AutoCAD'],
  ['Programming', 'C, C++, Python, MATLAB, Qt Creator, embedded systems'],
  ['Data', 'Spectral analysis, image processing, machine learning, deep learning'],
  ['Languages', 'Vietnamese, English, Japanese'],
];
