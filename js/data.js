// All page content. Edit this file to update the site.
const PROFILE = {
  email: 'tuan.nguyenvan131102@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=kERDBJgAAAAJ',
  linkedin: 'https://www.linkedin.com/in/tuan-nguyen-023902292/',
  lab: 'https://sites.google.com/view/pom-labs-snut/home',
  hust: 'https://research.hust.edu.vn/tuan.nguyenvan?ws=sme',
};

// Projects. A project has one or more parts. Each part has a scene (images/<id>.webp) and panels b, c, d (images/panels/<id>-b.webp ...).
// "labels" are [text, x %, y %] on the scene.
const PROJECTS = [
  { id: 'scrubber', color: '#ff86b4', name: 'Plasma scrubber', title: 'Measuring the temperature inside a plasma scrubber', thumb: 'shs',
    text: 'A plasma scrubber breaks down toxic exhaust gas from semiconductor processes. How well it works depends on the plasma temperature. I measure this temperature from the light of the plasma, through a window of the chamber, with optical emission spectroscopy (OES).',
    facts: [['Goal', 'Gas temperature of the plasma, without touching it'], ['Principle', 'The rotational lines of nitrogen molecules change shape with temperature'], ['Where', 'POM Lab, SeoulTech, 2025 to present']],
    parts: [
      { id: 'uv', label: 'Ultraviolet', title: 'A machine learning model for mixed gases',
        text: ['Between 335 and 395 nm, the bands of several species overlap, such as N₂, N₂⁺ and CN. Fitting such a mixed spectrum step by step takes minutes.', 'I simulate many mixed spectra with known temperatures and added noise, and train a model on them. The model then reads the temperature of a new spectrum in milliseconds.'],
        alt: 'Luminous ridges: simulated ultraviolet spectra of the gas mixture, from cold in blue to hot in yellow', cap: 'Simulated spectra of a gas mixture. Each line is one temperature, from 1000 K (blue) to 8000 K (yellow).',
        panels: ['A mixed spectrum and the three species inside it.', 'The N₂⁺ band spreads to shorter wavelengths as the gas gets hotter.', 'A linear model trained on 20,000 simulated mixtures, tested on new ones with 2.5% noise.'] },
      { id: 'shs', label: 'Visible to near infrared', title: 'A spatial heterodyne spectrometer with about 80 pm resolution',
        text: ['Light from the chamber goes through a fibre into an interferometer whose two mirrors are replaced by gratings. Each wavelength makes its own fringe pattern, so one image holds the whole spectrum and nothing has to move.', 'The temperature comes from the nitrogen bands, N₂ (B–A), between about 740 and 760 nm. Neon and argon lamps are used only for calibration: neon sets the wavelength scale and argon checks it.'],
        alt: 'Plasma chamber with a window, a lens and a fibre that lead light to a spectrometer with a beam splitter, two gratings and a camera', cap: 'From the plasma chamber to the interferogram. Component sizes are not to scale.', labels: [['Plasma chamber', 19.8, 3.8], ['Lens', 35.6, 26], ['Fibre', 35.1, 68.8], ['Parabolic mirror', 66.9, 79.7], ['Band-pass filter', 70, 63.5], ['Beam splitter', 56.5, 43.5], ['Grating 1', 52.0, 34.3], ['Grating 2', 66.9, 31.6], ['Camera', 94.1, 57.0], ['Interferogram', 90.2, 27.6]],
        panels: ['Simulated interferogram of nitrogen. All wavelengths meet in the bright central fringe.', 'Nitrogen spectrum recovered from b and the temperature fit. The simulated input was 1500 K.', 'Calibration: neon lines set the wavelength scale, argon lines test it. Labels are in nanometres.'] },
    ] },
  { id: 'beam', color: '#ffb03a', name: 'Laser beam shaping', title: 'Square laser patterns for crack inspection', thumb: 'slm',
    text: 'Cracks on the surface of the epoxy moulding compound (EMC) can ruin a chip package. A spatial light modulator (SLM) shapes one high-power laser into a square pattern that heats the package edges in one step, so that cracks can be found on a production line.',
    facts: [['Goal', 'Even heating along the package edges for crack detection'], ['Principle', 'A computed hologram controls the phase of the laser'], ['Where', 'POM Lab, SeoulTech, 2026']],
    parts: [
      { id: 'slm', label: '', title: 'Shape the pattern and blur the zero order',
        text: ['An SLM never controls all of the light. The rest stays in the “zero order” and focuses into one hot spot that can damage the sample or spoil the pattern.', 'My algorithm adds a lens phase to the hologram. The square pattern then forms in a different plane from the zero-order focus, so the leftover light spreads into a weak, wide disc. The optimisation includes this disc when it balances the spots.'],
        alt: 'A spatial light modulator sends a square array of laser spots onto the edges of a chip package, with a faint blurred zero order in the centre', cap: 'The modulator sends a square of equal spots onto the package. The faint wide beam is the blurred zero order.', labels: [['Laser', 66, 9], ['Spatial light modulator', 22.5, 12], ['Zero order, blurred', 31, 59], ['Chip package (EMC)', 84, 77]],
        panels: ['Computed hologram: square pattern plus lens phase.', 'Without blur, 5% leftover light makes a spot almost as strong as the pattern.', 'With blur, the peak of the zero order drops to about 3% of a pattern spot.'] },
    ] },
  { id: 'traffic', color: '#5fe0a0', name: 'Sensor fusion', title: 'Sensor fusion for vehicle classification', thumb: 'car',
    text: 'Traffic systems need to know which vehicles pass and whether they keep their lane. I combine small, low-cost sensors with neural networks that are light enough for embedded boards.',
    facts: [['Goal', 'Classify vehicles and detect lane crossing'], ['Principle', 'Each sensor sees a different property: shape, heat or magnetic field'], ['Where', 'Hanoi University of Science and Technology, 2024 to 2026']],
    parts: [
      { id: 'car', label: '', title: 'Shape, heat and magnetic field',
        text: ['A laser rangefinder gives the shape of the vehicle and an infrared sensor gives its heat pattern. Together they reached 94% average accuracy. In a related study, one magnetic sensor under the lane marking separated normal driving from lane crossing with 89.75% accuracy.', 'This work led to my engineering thesis and three journal papers.'],
        alt: 'A car on a wet road, scanned by a green laser fan, with blue magnetic field lines and a sensor in the lane marking', cap: 'Laser rangefinder (green), magnetic field of the vehicle (blue) and magnetic sensor in the lane marking (yellow).',
        links: [['10.58845/jstt.utt.2026.en.6.5.364-377', 'Attention fusion under noise'], ['10.58845/jstt.utt.2026.en.6.1.112-123', 'Rangefinder and infrared'], ['10.58845/jstt.utt.2025.en.5.3.98-111', 'Magnetic sensor']],
        panels: ['Magnetic field around a vehicle, modelled as two dipoles.', 'Vertical field at the sensor for a car in its lane and a car crossing the line.', 'Height profile and infrared signal of a passing car.'] },
    ] },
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
  ['Present', 'Teaching assistant (Trợ giảng)', 'School of Mechanical Engineering, Hanoi University of Science and Technology (HUST)', 'hust'],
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
