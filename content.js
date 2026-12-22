/* Portfolio v3: all copy lives here. Drafted by Claudius from Ming's resume, LinkedIn and project logs; Ming to refine. */
window.SITE = {
  name: 'Kow Ming Yuan',
  hello: [
    `Hi! I'm Ming, a penultimate-year Mechanical Engineering student at NUS on the Engineering Scholars Programme. I want to do applied robotics and engineering work with direct, long-lasting positive impact on real problems, especially where engineering meets energy, sustainability and wildlife conservation.`,
    `I'm looking for a summer internship from May to August 2027 in robotics and mechanical engineering, energy and sustainability, or nature tech and wildlife conservation. Feel free to reach out!`,
    `I'm minoring in the Innovation &amp; Design Programme (iDP) and Computer Science, with specialisations in Robotics and in Energy &amp; Sustainability. I've gained experience in building &amp; repairing robotic systems end-to-end with tools like ROS 2, SolidWorks &amp; Fusion 360, embedded systems and rapid prototyping through projects like the BeachBoy, a Beach-Cleaning Robotic Platform for both wet &amp; dry sand, and diagnosing &amp; repairing a Boston Dynamics SPOT with no vendor parts or joint-level access.`,
    `I also founded MING.PHOTO, a photography and videography business built on 8+ years behind the camera, covering sports, events, concerts, street and travel. Running it alongside a demanding degree has sharpened my project management, client relations and content distribution strategy, as well as my skills in building agentic systems and optimising workflows with AI.`,
  ],
  topSkills: ['ROS 2', 'SOLIDWORKS', 'Fusion 360', 'Python', 'Rapid prototyping', '3D printing', 'Fault diagnosis',
    'Spot SDK', 'Path planning', 'Raspberry Pi', 'Embedded systems', 'Li-ion battery packs', 'KiCad', 'Systems design',
    'Test & evaluation', 'Gazebo', 'Docker', 'Git', 'Claude Code & MCP', 'Laser cutting'],
  selected: ['beachboy', 'spot', 'amr', 'me3243', 'claudius', 'fkh69'],
  email: 'e1516775@u.nus.edu',
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/mingyk/'],
    ['GitHub', 'https://github.com/Kmyming'],
    ['ming.photo', 'https://www.instagram.com/ming.photo/'],
  ],
  about: [
    `I'm a Mechanical Engineering student at NUS on the Engineering Scholars Programme, minoring in Innovation &amp; Design and
    Computer Science, with specialisations in Robotics and in Energy &amp; Sustainability. I spend most of my time building and
    repairing robots: a Boston Dynamics Spot that arrived dead, a beach-cleaning machine for wet sand, a warehouse robot that
    launches its own payloads. When I'm not doing that, I'm usually behind a camera.`,
    `I'm a problem solver at heart, and I'm happiest when a problem is hard. Robotics gives me plenty of those. A robot fails
    in the gaps between mechanical, electrical and software work, so fixing one means understanding all three and tracing
    the fault back to its cause. Taking Spot apart and finding out why one leg froze on every boot was the most fun I've had
    in engineering, precisely because we were wrong twice before we were right.`,
    `I've loved animals for as long as I can remember, and that grew into caring about the places they live. It's why I
    pushed for a beach-cleaning robot in CDE3301, why I spent a year with Project OceaNUS raising funds and building
    solar-powered lamp posts in a village in Laos, and why I chose the Energy &amp; Sustainability specialisation. I want my
    work to count for something bigger than the next product.`,
    `My long-term goal is to bring these together: robots and engineered systems that protect wildlife, restore
    ecosystems and make clean energy practical. I've been given more chances than most, from a scholarship to the people
    who've taught me, and I see that as a responsibility. The best use I can make of it is to build things that do good.`,
  ],
  education: [
    ['National University of Singapore', 'B.Eng. Mechanical Engineering (Hons) · Engineering Scholars Programme · GPA 4.84 / 5.00', '2025 – 2028'],
    ['University of Waterloo', 'Exchange · Feedback control, thermodynamics, mechanics of machines', 'Jan – Apr 2027'],
    ['Hanyang University', 'Winter School · Numerical Analysis (A+)', '2025 – 2026'],
    ['Victoria Junior College', 'GCE A-Levels · Physics, Chemistry, Mathematics, Economics, H3 Physics', '2021 – 2022'],
  ],
  skills: {
    'Mechanical': ['SOLIDWORKS (CSWA)', 'Fusion 360', '3D printing', 'Laser cutting', 'Mechanism design', 'Rapid prototyping'],
    'Robotics': ['ROS 2', 'slam_toolbox', 'Gazebo', 'RViz2', 'Spot SDK', 'Path planning', 'Motion control'],
    'Electronics': ['KiCad (basic)', 'Raspberry Pi', 'Arduino', 'ESP32', 'RS485', 'Li-ion packs', 'Soldering & chip rework'],
    'Software': ['Python', 'JavaScript', 'Bash', 'Linux', 'Docker', 'Git', 'GitHub Actions'],
    'AI & tools': ['Claude Code', 'MCP', 'LLM wiki', 'Gemini API', 'Workflow automation'],
  },
  awards: [
    ['CDE Innovation Challenge, EUREKA Track: Finalist, Top 5', '2026'],
    ['RC4 Pitching Competition: 3rd, $10,000 grant', '2026'],
    ['Certified SOLIDWORKS Associate', '2026'],
    ['NUS Engineering Scholars Programme', '2025'],
    ['Commanding Officer Coin, BMTC School 2', '2024'],
    ['Singapore Science & Engineering Fair: Finalist', '2022'],
    ['Singapore Physics League: Honourable Mention', '2022'],
    ['A*STAR Science Award', '2019'],
  ],
};

/* kind: project | experience. model: beachboy | turtlebot | spot | null. media = photo still needed (placeholder note). */
window.ENTRIES = [
  {
    slug: 'beachboy', kind: 'project', title: 'BeachBoy', year: '2026', org: 'CDE3301 · with ReSustainability',
    thumb: 'img/beachboy.png', main: ['Fusion 360', 'Mechanism design', 'Raspberry Pi 5', 'Test & evaluation'],
    short: 'A beach-cleaning attachment for a robot base that picks litter out of wet and dry sand.',
    meta: [['Role', 'Separator, storage & base revival'], ['Period', 'Jan – Nov 2026'], ['Team', '5 · CDE3301'], ['Partner', 'ReSustainability Pte Ltd']],
    model: 'beachboy', media: 'PHOTO · BeachBoy on Palawan Beach during the field test',
    metrics: [['>80%', 'collection rate on the bench'], ['76 / 96', 'runs sand-to-bin at build 4, up from 5'], ['Top 5', 'CDE Innovation Challenge']],
    links: [['Project site', 'https://jeonwonje.github.io/beachboys/']],
    body: [
      `Beach crews clear the wet strip by the waterline by hand. Wet sand clumps, sticks and clogs anything with a mesh, so
      most cleaning machines stay on the dry sand. Our team of five found our own industry partner, ReSustainability, and
      spent the year building a module for an existing robot base that could lift litter out of both.`,
      `Before we could test anything, the base itself had to work. The BotSync Copernicus we were given had a dead onboard
      computer, so I replaced it with a Raspberry Pi 5, cut the STM32 out of the loop and drove both motor drivers directly
      over RS485.`,
      `My part of the machine was the middle: the separator that shakes sand away from litter, and the bin it empties into.
      It started as a full trommel drum, a rotating mesh cylinder like the ones used in quarries. The first rim was 3D printed
      and too small. A bicycle rim replaced it, then we halved the drum into a rocking plate to save space, and the capstan
      drive that rocked it died halfway through a test day. The version that worked is a friction drive held against the
      rim by springs.`,
      `The biggest lesson came from build 3. We changed four things at once, the numbers moved, and nobody could say which
      change had done it. Build 4 tackled one problem at a time, and 76 of 96 runs carried debris all the way to the bin,
      against 5 the build before. Intake in dry sand went from 67% to 92%.`,
      `Then we took it to Palawan Beach, and intake fell to about a third. Nothing had broken; the sandpit just wasn't the
      beach. I designed our test programme, including the NASA-TLX and System Usability Scale for the people who would
      use it, and the field day taught us more than every bench run combined. If we built a sixth version, I would start
      on the beach and design the intake around what we saw there. BeachBoy still reached the top five of the CDE
      Innovation Challenge.`,
    ],
    skills: {
      used: ['Fusion 360', '3D printing', 'Laser cutting', 'Raspberry Pi 5', 'Python'],
      gained: ['Mechanism design', 'RS485 motor control', 'Test & evaluation design', 'NASA-TLX & SUS', 'Systems design', 'Working with an industry partner'],
    },
  },
  {
    slug: 'spot', kind: 'experience', year: '2026', org: 'UROP · Engineering Design & Innovation Centre, NUS',
    title: 'Reviving a State-of-the-Art Quadruped: Systems Diagnostics, Failure Analysis, and Restoration of the Boston Dynamics SPOT Robot',
    card: 'Reviving a State-of-the-Art Quadruped',
    exp: ['Engineering Design & Innovation Centre @ NUS', 'Robotics Research Intern (UROP)',
      'Reviving a State-of-the-Art Quadruped: Systems Diagnostics, Failure Analysis, and Restoration of the Boston Dynamics SPOT Robot'],
    thumb: 'img/spot.png', main: ['Fault diagnosis', 'ROS 2', 'Spot SDK', 'KiCad'],
    short: 'Diagnosing and repairing a Boston Dynamics Spot without vendor parts or joint-level access.',
    desc: 'Rebuilt both battery packs, traced a frozen hind leg to its encoder and brought Spot back to autonomous missions.',
    meta: [['Role', 'Robotics Research Intern (UROP)'], ['Period', 'May – Jul 2026'], ['Team', 'With Yi Zhang · supervised by Nicholas Chew'], ['Press', 'CDE News feature']],
    model: 'spot', media: 'PHOTO · Spot on the E2A stairs, or mid-teardown on the bench',
    metrics: [['2', 'battery packs rebuilt from cells'], ['3', 'autonomous missions passed'], ['0', 'vendor parts used']],
    links: [['CDE News', 'https://cde.nus.edu.sg/news/operation-spot-bringing-a-robot-dog-back-to-life/'], ['Repo', 'https://github.com/eggsacc/spot-rehab']],
    body: [
      `Spot arrived dead. Both batteries were flat beyond saving and one hind leg froze on every boot. Boston Dynamics doesn't
      sell parts to people like us, and the API stops above the joints, so everything we learnt had to come from the signals
      the robot already exposed.`,
      `I rebuilt both battery packs from Samsung 30Q cells, with ABS-GF brackets and laser-cut nickel strips. I wrote
      <code>spot_diagnostics</code>, a ROS 2 package that plots every joint per leg, so a frozen joint shows up as a flat line.
      Then we took the robot apart, mapped its electronics, designed a breakout board in KiCad and compared the encoder EEPROM
      dumps byte by byte.`,
      `Our first root cause was a bad encoder chip, and the evidence looked clean: the fault followed the chip when we swapped
      legs. We replaced it, and both hind legs flagged. The breakout board I designed turned out to probe the wrong connector.
      The real cause was quieter. Every teardown had worn the magnet discs the encoders read, and filing a spacer to bring the
      air gap down to 0.15 mm brought the left leg back.`,
      `Being wrong twice changed how I debug. I now write everything down with a date, because the log is what caught our wrong
      assumptions, and I check whether my own testing is changing the thing I'm measuring.`,
      `Our proof of repair was Spot standing, walking, climbing stairs and running three Autowalk missions around E2A with a
      behaviour tree we built on the Spot SDK. We also brought the rear camera back by moving firmware over from a working one.`,
    ],
    skills: {
      used: ['ROS 2', 'Python', 'Linux', 'Docker', 'Soldering'],
      gained: ['Fault diagnosis', 'Spot SDK & Autowalk', 'KiCad (basic)', 'Li-ion pack building', 'Chip rework', 'EEPROM analysis', 'Engineering logbooks'],
    },
  },
  {
    slug: 'me3243', kind: 'project', title: 'Path planning & motion control', year: '2026', org: 'ME3243 Robotic System Design',
    thumb: 'img/me3243.svg', main: ['ROS 2', 'Path planning', 'Motion control', 'Python'],
    short: 'Upgrading a simulated TurtleBot3 from Dijkstra and Pure Pursuit to Theta* and Regulated Pure Pursuit.',
    meta: [['Role', 'Planner, controller & evaluation'], ['Period', 'Oct – Nov 2026'], ['Stack', 'ROS 2 · Gazebo · Python']],
    model: null, media: null, hero: 'img/me3243.svg',
    metrics: [['−76%', 'RMS tracking error'], ['−10%', 'driven path length'], ['180 → 1', 'plans per run']],
    links: [],
    body: [
      `The brief was a simulated TurtleBot3 with a basic Dijkstra planner and a Pure Pursuit controller, and the job was to
      make it better. Before changing anything I wrote an evaluation node that logged every run, and a Bash script that re-ran
      the course on its own. It felt slow at the time. It meant every change after that came with a number instead of a
      feeling.`,
      `Dijkstra became Theta*, which cuts corners across the grid, with Savitzky–Golay smoothing on top. Pure Pursuit became
      Regulated Pure Pursuit with a rotate-to-heading step, so the robot slows into curves instead of swinging wide. Driven
      paths got up to 10% shorter and RMS tracking error fell by up to 76%.`,
      `The surprise was hiding in the logs: the robot was replanning 180 times per run. A small state machine for multi-goal
      missions cut that to one, with almost no change to time-to-goal. On a real robot that is compute you get back. The next
      step would be hardware, to see whether smoother paths survive wheel slip and sensor noise that a simulator never shows.`,
    ],
    skills: {
      used: ['ROS 2', 'Python', 'Gazebo'],
      gained: ['Path planning (Theta*)', 'Regulated Pure Pursuit', 'State machines', 'Matplotlib', 'Bash automation', 'Experiment design'],
    },
  },
  {
    slug: 'amr', kind: 'project', title: 'Autonomous Mobile Robot (AMR) for modern warehouse intralogistics', year: '2026', org: 'CDE2310 Fundamentals of System Design',
    thumb: 'img/amr.png', main: ['SOLIDWORKS', 'ROS 2', '3D printing', 'System integration'],
    short: 'Designing, implementing and validating an AMR workflow inspired by modern warehouse intralogistics, using the TurtleBot3 platform, self-designed mechanisms and ROS 2 Humble, deployed after simulation in Gazebo Fortress.',
    meta: [['Role', 'Payload mechanism & integration'], ['Period', 'Jan – Apr 2026'], ['Team', 'Group 10'], ['Stack', 'ROS 2 Humble · SOLIDWORKS']],
    model: 'turtlebot',
    metrics: [['4', 'launcher body iterations'], ['1', 'ROS 2 package for the whole stack']],
    links: [['Project site', 'https://kmyming.github.io/CDE2310_G10_2526/']],
    body: [
      `The mission was to explore an unknown warehouse, find ArUco markers at each station and deliver ping-pong balls to
      them. The team stack used slam_toolbox for mapping, frontier exploration, A* and Pure Pursuit.`,
      `My part was the payload. I designed a servo-driven rack-and-pinion launcher with a spring, fed by a helix magazine, in
      SOLIDWORKS. It went through four main bodies and two pushers on the printer before it fed reliably, and then I wrote
      its ROS 2 node.`,
      `The mechanism turned out to be the easy part. I pulled everyone's nodes into one package, and on the real robot it kept
      losing itself. The cause was TF frames dropping, which broke the robot's idea of where it was. Fixing that closed most
      of our sim-to-real gap and taught me that systems tend to fail at the joins between parts.`,
      `On the side, I set up a GitHub Actions pipeline that used Gemini 2.5 Flash-Lite to write our changelog and pull-request
      notes, so nobody had to.`,
    ],
    skills: {
      used: ['SOLIDWORKS', '3D printing', 'Python', 'Git'],
      gained: ['ROS 2 Humble', 'slam_toolbox', 'Gazebo', 'TF debugging', 'System integration', 'CONOPS', 'GitHub Actions', 'Gemini API'],
    },
  },
  {
    slug: 'claudius', kind: 'project', title: 'Claudius, my AI agent', year: '2026', org: 'Personal project',
    thumb: 'img/claudius.svg', main: ['Claude Code', 'MCP', 'Python', 'Automation'],
    short: 'A personal AI agent with a long-term memory, reachable from Telegram.',
    meta: [['Role', 'Solo build'], ['Period', 'Jul 2026 – now'], ['Stack', 'Claude Code · MCP · Python · systemd']],
    model: null, media: null, hero: 'img/claudius.svg',
    metrics: [],
    links: [],
    body: [
      `I kept losing context between tools: project notes in one place, tasks in another, half-finished ideas everywhere. So I
      built an agent that keeps its memory in a plain Markdown wiki and talks to me over Telegram.`,
      `It tracks tasks across my projects, syncs deadlines to my calendar, keeps a log of what it did and runs skills I wrote for
      it. One of them scans internship boards every day at noon, scores what it finds and sends me a short digest. It also
      helped build this website.`,
      `The hard part was never the model. It was memory and boundaries: what the agent should remember, where it writes, and
      what it must never do without asking. Read-only by default turned out to be the most useful rule I set.`,
    ],
    skills: {
      used: ['Python', 'Linux', 'Git'],
      gained: ['Claude Code', 'MCP', 'Agent skills', 'Context engineering', 'systemd', 'Workflow automation'],
    },
  },
  {
    slug: 'teaching', kind: 'experience', title: 'TinkerTanker', year: '2023 – 25', org: 'Software Development Intern · Trainer',
    exp: ['TinkerTanker', 'Software Development Intern · Trainer'],
    short: 'Building classroom tools as an intern, then going back to teach Swift, micro:bit and Figma in schools.',
    desc: 'Taught technology education classes across several schools, automated proposal writing and built a class submission tracker, automating company operations and enhancing the learning experience.',
    meta: [['Roles', 'Software Development Intern, then Trainer'], ['Period', 'Feb 2023 · Feb – Jul 2025']],
    model: null, media: null, hero: 'img/tinkertanker.jpg', heroAR: '4/3', heroPos: '0% 50%', heroAlt: 'SwiftUI Name Card App lesson set up on a monitor, iPad and laptop',
    metrics: [],
    links: [],
    body: [
      `As a software development intern in Feb – Mar 2023 I built two tools. The first was Templater, a Google Docs add-on
      written in Google Apps Script with HTML sidebars. It adds a Templater menu to a proposal, with forms for the intro, info and
      closing pages. You fill in the client details and dates, and it inserts the formatted section at the cursor or at the end
      of the document.`,
      `The second was MastoTracker, a submission tracker for the Swift Accelerator 2023 classes. Students posted their work on the
      company's own Mastodon server under a class hashtag. A Node.js script used the Mastodon API to search those tags, so it
      could pull up one student's submissions, a whole class's or everyone's. It could also list who was in a class, create new
      accounts and reply to a submission. New posts went into the class Discord through a webhook.`,
      `In 2025 I went back as a technology education trainer and taught Swift and SwiftUI, micro:bit and Figma across several
      schools. Explaining something to a class is the fastest way to find out you only half understand it, and students will
      find every edge case you missed.`,
    ],
    skills: { used: ['JavaScript', 'Node.js', 'Google Apps Script', 'HTML', 'Mastodon API', 'Discord webhooks', 'Swift', 'micro:bit', 'Figma'], gained: ['API integration', 'Workflow automation', 'Classroom instruction', 'Public speaking'] },
  },
  {
    slug: 'fkh69', kind: 'project', title: 'FKH-69 MK II', year: '2022', org: 'SAFMC 2022 · Victoria Junior College',
    thumb: 'img/fkh69.jpg', main: ['Team lead', 'Electronics', 'Flight testing'], hero: 'img/fkh69.jpg',
    short: 'A fixed-wing RC aircraft for the Singapore Amazing Flying Machine Competition.',
    meta: [['Role', 'Team lead'], ['Period', 'Jan – Mar 2022'], ['Category', 'C1 fixed wing']],
    model: null, media: null,
    metrics: [],
    links: [],
    body: [
      `FKH-69 MK II was our entry for the C1 fixed-wing category of the Singapore Amazing Flying Machine Competition. I led the
      team and built the fuselage, then brought the electrical and mechanical parts together and ran the flight tests.`,
      `It was my first time leading a build. Most of the work was trade-offs between size, weight, power and cost: every gram
      saved in the fuselage went back into battery or margin. It was also where I learnt that a plan only matters if the
      whole team can see it.`,
    ],
    skills: { used: [], gained: ['Electronics', 'SWaP-C trade-offs', 'Flight testing', 'Project management'] },
  },
  {
    slug: 'mars', kind: 'project', title: 'Mars 2026', year: '2022', org: 'VJC Science Research Programme · SSEF finalist',
    short: 'Finding the shortest feasible travel time to Mars with the FreeFlyer astrodynamics software.',
    meta: [['Role', 'Researcher'], ['Period', 'Dec 2021 – Mar 2022'], ['Shown at', 'SSEF 2022 (finalist) · International Elementz Fair 2022']],
    model: null, media: null, hero: 'img/mars-ssef.jpg', heroAlt: 'The Mars 2026 team at SSEF 2022',
    metrics: [],
    links: [['Read the paper', 'docs/mars-2026-research-paper.pdf']],
    body: [
      `Under the VJC Science Research Programme, my friends and I set out to find the shortest travel time to Mars and whether
      that transfer was actually feasible, using the FreeFlyer astrodynamics software. The project made the finals of the
      Singapore Science &amp; Engineering Fair 2022, and we also took it to the International Elementz Fair 2022.`,
      `It was our first real research project, and most of it was learning from zero. We read paper after paper to understand
      interplanetary transfers well enough to pick a topic that was actually viable. Then we had to learn FreeFlyer, change its
      scripts to output the data we needed, and debug why it often didn't. Writing the paper taught me how to break a complex
      idea down so someone else can follow it.`,
      `School research isn't industry research, but this was where I first pictured myself doing this kind of work.`,
    ],
    skills: { used: [], gained: ['Orbital mechanics', 'FreeFlyer', 'Mission simulation', 'Literature review', 'Research writing'] },
  },
  {
    slug: 'realtek', thumb: 'img/realtek.svg', kind: 'experience', title: 'IC design intern', year: '2022', org: 'Realtek Semiconductor',
    short: 'A Verilog project on a BASYS3 FPGA, through the MOE STEM Talent Internship.',
    desc: 'Built a Verilog project on a BASYS3 FPGA through the MOE STEM Talent Internship.',
    meta: [['Period', 'Dec 2022']],
    model: null, media: null, metrics: [], links: [],
    body: [`Through the MOE STEM Talent Internship I worked on a Verilog project on the BASYS3 FPGA. It was my first look at
      hardware description languages, where you describe a circuit instead of writing steps, and it changed how I think about
      what a chip is doing.`],
    skills: { used: [], gained: ['Verilog', 'FPGA basics'] },
  },
  {
    slug: 'oceanus', kind: 'experience', title: 'Project OceaNUS', year: '2025 – 26', org: 'Engineering Volunteer & Publicity Associate · NUS',
    exp: ['Project OceaNUS', 'Engineering Volunteer & Publicity Associate'],
    short: 'Sustainable infrastructure for ASEAN communities, from fundraising to building on site.',
    desc: 'Ran publicity campaigns fundraising over $5,000, and helped build sustainable infrastructure & solar-powered lamp posts in Na Xath Village, Laos.',
    meta: [['Role', 'Engineering Volunteer & Publicity Associate'], ['Period', 'Aug 2025 – Jun 2026'], ['Where', 'Singapore · Na Xath, Lao PDR']],
    model: null, media: null, hero: 'img/oceanus.jpg', heroAR: '1/1', heroPos: '50% 67%', thumbPos: '50% 44%', heroAlt: 'Project OceaNUS AY 25/26 poster, Na Xath, Laos',
    metrics: [['$5,000+', 'raised for the trip']],
    links: [],
    body: [
      `Project OceaNUS is a student-led community project started by NUS Environmental Engineering students, aiming to improve
      living conditions in ASEAN communities with sustainable infrastructure.`,
      `I was both an engineering volunteer and a publicity associate. I produced the publicity for our fundraising campaigns and
      workshops, which raised over $5,000. On the overseas trip to Na Xath village in Lao PDR, we built sustainable infrastructure
      and solar-powered lamp posts. Back home
      we ran tree planting, mangrove clean-ups and upcycling workshops with Children's Wishing Well.`,
      `Standing under a lamp post we had wired ourselves, in a village that had been dark at night, made sustainability feel
      concrete in a way no lecture had.`,
    ],
    skills: { used: ['Photography', 'Videography', 'Content design'], gained: ['Fundraising', 'Community engagement', 'Solar installation basics'] },
  },
  {
    slug: 'ming-photo', kind: 'experience', title: 'MING.PHOTO', year: '2025 –', org: 'Founder and lead photographer',
    short: 'Turning eight years of photography into a sports and events business.',
    desc: "Turned 8+ years of photography from a hobby into a profitable photography and videography business for sports, corporate & events. Notable events include HYROX Singapore, Singapore Floorball League, Pesta Sukan Basketball, National School Games, SIA Cabin Crew Games, PM Wong's Visit to AMGD.SG",
    meta: [['Role', 'Founder'], ['Period', 'Jan 2025 – now'], ['Clients', 'HYROX Singapore, Singapore Floorball League, SIA']],
    model: null, media: null, hero: 'img/mingphoto-floorball.jpg?v=2', heroAR: '1800/1119', heroAlt: 'VJC boys celebrating at the A Division floorball final, Our Tampines Hub',
    metrics: [['300K+', 'likes across platforms'], ['8+', 'years shooting']],
    links: [['Instagram', 'https://www.instagram.com/ming.photo/']],
    body: [
      `MING.PHOTO is my photography and videography business for sports, corporate work and events, from HYROX Singapore and
      the Singapore Floorball League to the SIA Cabin Crew Games.`,
      `Running it next to a degree forced me to build systems: how I quote, how I hand over, how I keep several clients on
      schedule in the same week. Sport doesn't give you a second take, so I plan positions, backups and delivery before the
      event starts. That habit of preparing for the moment you only get once carries straight into field testing.`,
    ],
    skills: { used: ['Lightroom', 'Photoshop', 'DaVinci Resolve'], gained: ['Client management', 'Pricing', 'Content distribution', 'AI workflow automation'] },
  },
];
