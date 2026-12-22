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
    'Programming': ['Python', 'JavaScript', 'Responsive Web Design (freeCodeCamp Certified)'],
    'Robotics & Software': ['ROS 2', 'SLAM Toolbox', 'Gazebo', 'RViz2', 'Spot SDK', 'Docker', 'Linux', 'Git', 'GitHub Actions'],
    'Mechanical': ['CAD', 'SolidWorks (CSWA certified)', 'Fusion 360', '3D printing', 'laser cutting', 'rapid prototyping'],
    'Electronics': ['Basic KiCad', 'Microcontroller & SBCs (Arduino, ESP32, Raspberry Pi)', 'Li-ion battery packs', 'sensors & motors', 'soldering & chip rework'],
    'AI': ['Personal Knowledge Management (LLMWiki)', 'MCP & API', 'AI Workflow automation & Ops', 'Context Engineering'],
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
    slug: 'beachboy', layout: 'top', kind: 'project', title: 'BeachBoy', year: '2026', org: 'CDE3301 · with ReSustainability',
    thumb: 'img/beachboy.png',
    short: 'A beach-cleaning attachment for a robot base that picks litter out of wet and dry sand.',
    meta: [['Role', 'Testing & evaluation, mechanical design, project management, design engineering'], ['Period', 'Jan – Nov 2026'], ['Team', '5 · CDE3301 Ideas to Proof-of-Concept'], ['Partner', 'ReSustainability Pte Ltd']],
    model: 'beachboy', media: 'PHOTO · BeachBoy on Palawan Beach during the field test',
    metrics: [['>80%', 'collection rate on the bench'], ['Top 5', 'CDE Innovation Challenge'], ['A', 'CDE3301']],
    links: [['Project site', 'https://jeonwonje.github.io/beachboys/']],
    body: [
      { img: 'img/beachboy-final.jpg', cap: 'final Proof-Of-Concept', side: 'right', w: '34%' },
      `Under CDE3301 Ideas to Proof-Of-Concept year-long project, my team of 5 developed and field-tested a beach-cleaning robotic platform using the BotSync Copernicus that works on both wet &amp; dry sand. Built on a BotSync Copernicus we repaired, it has a quick-release conveyor-belt collection system with spokes, a friction-driven oscillatory half-drum separation mechanism inspired by trommel drum machinery, and a detachable collection plate and bin. This allows the BeachBoy to traverse and collect debris on both wet &amp; dry sand, separate the debris from sand, and consolidate it in a bin for easy cleanup by accompanying operators.`,
      `Being a self-proposed project, we encountered numerous setbacks from the get-go, but constantly pushed through the problems that seemed impossible to solve, eventually building a proof-of-concept that achieved Top 5 in CDE Innovation Challenge's EUREKA Track and A for CDE3301.`,
      `When we first self-proposed our initial project idea for the module, we were met with a lot of skepticism and questioning about what we wanted to do. They felt we did not have the technical depth to execute the project and we wanted to do too many things at once, and many constantly warned us self-proposed projects usually do not do well as they tend to get lost in their own scope. Despite feeling very discouraged, we were confident in our idea, continued pitching our case and got approval to carry on the project.`,
      { img: 'img/beachboy-matrix.jpg', cap: 'morphological matrix', side: 'left', w: '26%' },
      `Starting from scratch while others already had pre-defined project scopes, industry partners, and even work from past batches to build on, we had to put in the extra work to catch up. The rigorous independent work, from securing partners to navigating ambiguity, was invaluable. We cold emailed various companies before securing ReSustainability Pte Ltd as our industry partner. My biggest takeaway was rediscovering the "lost engineering design mindset" Prof Aleks emphasised. Learning design engineering concepts such as the Double Diamond process, first principles thinking, morphological matrices etc massively aided us in scoping our problem &amp; finding solution gaps to form our morphological matrix, core user needs &amp; design requirements. We then could test and iterate on various low-fidelity prototypes, get feedback early on, and scope down onto our first proposed proof-of-concept. By fusing industry-focused thinking with design principles, we developed something business-viable that creates genuine societal impact. Constructing our problem-solution narrative allowed me to apply interdisciplinary frameworks, using RC4’s "fixes that fail" systems archetype to articulate exactly why current methods demand an automated solution.`,
      { img: 'img/beachboy-conveyor.jpg', cap: 'first conveyor prototype for interim presentation', side: 'right', w: '24%' },
      `With the build phase, we were only met with setback after setback. Our only viable robotic platform available to us, the BotSync Copernicus, had to be repaired before we could even start work. As we didn't want to waste our budget procuring a new UGV, we spent the summer repairing it, reviving the base by replacing its dead onboard computer with a Raspberry Pi 5, bypassing the STM32 and driving both motor drives directly over RS485.`,
      { img: 'img/beachboy-sketches.jpg', cap: 'concept design sketches', side: 'left', w: '40%' },
      `The system can be split into the collection, separation and storage subsystems. I worked on the separation &amp; storage subsystems, building a friction-driven oscillating half-drum separation inspired by trommel drum machinery and the detachable collection bin, testing various driving &amp; separation mechanisms, working through multiple iterations and improving the subsystems across tests. I also created and maintained our testing metrics and build log based on functional &amp; user metrics derived from design requirements and industry standards such as the NASA-TLX and System Usability Scale, improving collection across tests.`,
      { clear: 'left' },
      `Early in the semester, we prioritised building a complete system before testing, wanting to avoid testing a half-built machine. When we finally deployed to the sandpit, multiple failures occurred simultaneously. Most notably, debris falling off the conveyor because no one had designed the conveyor-to-drum transfer.`,
      { img: 'img/beachboy-poc1.jpg', cap: 'first full Proof-Of-Concept version', side: 'left', w: '34%' },
      `Catching this early prompted an early pivot we were happy about, trialling a fixed brush, to doing a full system rebuild by extending the conveyor and cutting the drum in half. I realised we could have caught this problem earlier had we done this earlier, and hence created the test programme &amp; build log. This allowed us to achieve much better results in bench test 1 and subsequently bench test 2, clearing us for a field test. Through this, I realised that rigorous testing and validation are what separate a good engineering product from a great one. Building without proper evaluation is essentially building blind. Quantifiable metrics replace assumptions with data-driven evidence and steer iterations toward convergence with design requirements. Without them, our proof-of-concept would not have achieved its current performance.`,
      { img: 'img/beachboy-field.jpg', cap: 'field & pilot testing @ Tanjong beach with ReSustainability', side: 'right', w: '26%' },
      `The field test revealed new critical gaps. The pivoting conveyor jammed and stalled the robot, wet sand caused debris to drop during transfer, and collection rates fell short. While frustrating, we realised that this proves the necessity of field-driven iteration to bridge the gap between proof-of-concept and a viable commercial product. These failures exposed the limitations of our static tests in replicating real-world conditions, and the importance of proper test design to reduce the chance of such failures.`,
      { img: 'img/beachboy-cdeic.jpg', cap: 'BeachBoys at CDE Innovation Challenge, achieving top 5 in the EUREKA Track', side: 'left', w: '24%' },
      `Whilst we managed to hit most of our design requirements, the failures were more important: they taught us valuable lessons to bring forward on future engineering projects we work on. I believe that with many more prototypes, BeachBoy can evolve into a robust, deployable solution for beaches across Singapore. I believe that if the problem could be solved so easily, it was never a problem as impactful to work on in the first place.`,
      `Ultimately, my biggest takeaway is that what you think you should build and what the user actually needs can be two different worlds. Bridging that gap requires breaking problems down into first principles, following the Double Diamond process, and defining clear design requirements via early-stage prototyping and user testing &amp; validation before the first build begins to ensure alignment from day one. I also honed a lot of my technical skills in mechanical design, building real-world mechanisms, designing for manufacturing &amp; assembly, parts selection &amp; procurement, and engineering &amp; systems design.`,
    ],
    skills: ['Fusion 360', 'Rapid prototyping', 'Embedded systems (Raspberry Pi, RS485)', 'Test & evaluation', 'Systems design', 'Design engineering'],
  },
  {
    slug: 'spot', kind: 'experience', year: '2026', org: 'UROP · Engineering Design & Innovation Centre, NUS',
    title: 'Reviving a State-of-the-Art Quadruped: Systems Diagnostics, Failure Analysis, and Restoration of the Boston Dynamics SPOT Robot',
    card: 'Reviving a State-of-the-Art Quadruped',
    exp: ['Engineering Design & Innovation Centre @ NUS', 'Robotics Research Intern (UROP)',
      'Reviving a State-of-the-Art Quadruped: Systems Diagnostics, Failure Analysis, and Restoration of the Boston Dynamics SPOT Robot'],
    thumb: 'img/spot.png',
    short: 'Diagnosing and repairing a Boston Dynamics Spot without vendor parts or joint-level access.',
    desc: 'Rebuilt both battery packs, traced a frozen hind leg to its encoder and brought Spot back to autonomous missions.',
    meta: [['Role', 'Robotics Research Intern (UROP)'], ['Period', 'May – Jul 2026'], ['Team', 'With Yi Zhang · supervised by Nicholas Chew'], ['Press', 'CDE News feature']],
    layout: 'top', model: 'spot', media: 'PHOTO · Spot on the E2A stairs, or mid-teardown on the bench',
    metrics: [],
    facts: [['Diagnosed faults', 'Chemically dead battery packs, faulty left hind leg post-reduction iC-Haus iC-MU Hall encoder'],
      ['Repair work', 'Reverse engineered and rebuilt both battery packs, replacement of encoder IC using hotplate and reflow soldering']],
    links: [['CDE News', 'https://cde.nus.edu.sg/news/operation-spot-bringing-a-robot-dog-back-to-life/'], ['Repo', 'https://github.com/eggsacc/spot-rehab']],
    body: [
      `Over the summer, my friend and I were presented with a unique opportunity to work on a State-of-the-Art Quadruped, the Boston Dynamics SPOT as Robotics Research Interns under the Undergraduate Research Opportunity Programme (UROP), even being featured on CDE News. What made this unique was not just the robot, but what we were going to do. Instead of an application-based project with SPOT as our robotic platform, we were instead tasked to revive it, without vendor parts or joint-level API access. It was previously used in the NUS Beadz Lab as part of their IRBIS (Integrated Robotic BIM Inspection System) project, but was decommissioned due to battery failure and a faulty hind motor joint.`,
      { row: 'left', w: '20%', figs: [{ img: 'img/spot-battery-partial.jpg', cap: 'Battery Pack being assembled after spot welding' }, { img: 'img/spot-battery-welded.jpg', cap: 'fully welded and assembled battery pack' }], text: [
        `The first step for diagnosis & fault analysis was to get SPOT up and running. To do so, we had to rebuild the battery from scratch. What we did:`,
        { list: [
        'Reverse engineering of lithium cell layout & connections to BMS',
        'Replication of original battery design in CAD',
        'Custom 3D-printed brackets to fit lithium cell replacement',
        'Custom laser-cut nickel tabs to join lithium cells',
        'Rebuilt both packs on Samsung INR18650-30Q cells with reverse-engineered ABS-GF brackets and laser-cut nickel strips, spot welding 112 individual cells together.',
      ] },
      ] },
      { row: 'right', w: '40%', figs: [{ img: 'img/spot-dashboard.jpg', ar: '2/1', cap: 'The ROS 2 spot_diagnostics package dashboard and the admin console joint visualiser' }], text: [
        `With the battery fully repaired, we could finally power on the robot. We first ran a series of tests, attempting to sit, stand, walk, and ran SpotCheck which failed as the robot could not get into a sit pose. When powered on, we jogged all the legs, and identified the faulty leg to be the left hind leg as it was able to be rotated while they were meant to be locked and not back-drivable. The fault could also be seen in the admin console visualiser where the leg was in an obviously awkward position, which led us to highly suspect an encoder issue. However, the visualiser only shows one instantaneous value at a time and keeps no history, so it can confirm that a joint is frozen but cannot show the shape of a joint's motion over time or compare joints side by side and had high latency of response, motivating the development of a custom diagnostics dashboard. We hence built spot_diagnostics, a ROS 2 package subscribing to /joint_states and serving per-leg time-series plots for fault analysis. From the dashboard, we could see left_hind_x as the frozen joint angle, but could not confirm which exact part of the left hind x joint was the faulty one.`,
      ] },
      { row: 'left', w: '22%', figs: [{ img: 'img/spot-teardown.jpg', cap: 'SPOT undergoing full teardown' }], text: [
        `This led us to do a full robot teardown to understand the electronic architecture, actuator control electronics reverse engineering to understand control behaviour and location of electrical test points, and systematic component swap tests between faulty leg and working leg to isolate the fault. The frozen-angle fault stayed local to the left hip through every swap, and when the cables were swapped the fault transferred to the console's right hip, which proved the boards and cables themselves work. This cleared the drivers, connectors, and communications, and directed the investigation into the sensor itself. A teardown of the hip-X motor then exposed the secondary output encoder at the harmonic-drive output, which became the prime suspect.`,
      ] },
      `We wanted actual data of the fault to check if it was a physical one or a software & configuration issue, and hence did in-circuit flash dumping of encoder config EEPROM and using the register map to decode the settings, which we compared between the healthy and faulty encoders and found them to be byte-for-byte identical, narrowing the fault to be a physical one.`,
      `To get the actual sensor read from the encoder, I designed an FX23 Breakout board via KiCad. However, testing led us to realise that the encoder's RS-485 transceiver routes through a different connector into the driver board, so only the driver board's processed output is exposed on the connector the breakout probed, which showed ground-only continuity. The bench-readout plan was hence retired.`,
      { w: '75%', pair: [{ ar: '4/3', img: 'img/spot-eeprom.jpg', cap: 'Encoder Config EEPROM dump using an RPi4' }, { ar: '4/3', img: 'img/spot-fx23.jpg', cap: 'FX23 Breakout Board PCB Design' }] },
      `We hence followed up on our mechanical failure hypothesis of the encoder, and hence replaced the encoder IC using hotplate and reflow soldering. However, the SpotCheck still flagged an unhealthy encoder, and hence we filed the spacer to reduce the air gap with the magnet disc, which eventually brought it to a healthy level. The final hypothesised fault model was that the left secondary output encoder was the faulty component, but the failure was exacerbated by the repeated teardown and reassembly during diagnosis causing the degradation of both magnet discs, and hence the air gap reduction was required to strengthen the magnetic field detected by the encoder.`,
      { w: '75%', pair: [{ ar: '4/3', img: 'img/spot-actuator.jpg', cap: "SPOT's actuator teardown, revealing a BLDC Motor with a Harmonic reducer output" }, { ar: '4/3', img: 'img/spot-ic.jpg', cap: 'The iC-MU secondary-encoder chip under rework.' }] },
      `With the repair closed as functionally complete, we ran autonomous missions using SPOT AutoWalk as a proof-of-repair and demonstration of all its working capabilities. It was made to run multi-waypoint missions across various terrain like stairs, flat ground, sloped ground etc, which it completed successfully. Using the SPOT SDK, I also built a custom-built behaviour tree, hand-built to add an operator Prompt, a conditional Switch over scripted body-pose actions, and a repeat loop that the linear AutoWalk cannot express as demonstration of its full capabilities after the repair.`,
      { pair: [{ img: 'img/spot-bt.jpg', cap: 'The custom Mission behaviour tree, hand-built to add an operator Prompt, a conditional Switch over scripted body-pose actions, and a repeat loop that the linear AutoWalk cannot express.' }, { img: 'img/spot-pointcloud.jpg', cap: 'Point cloud map generated after autonomous patrol mission across 3 floors' }] },
      `This repair was not a simple one and taught me a lot about fault analysis. A lot of times we were met with roadblocks that felt like the end of the project, but systematic analysis & diagnosis of the architecture and eliminating potential root causes via even the most rudimentary method of component swapping helped us move things forward even when we almost gave up. I also gained a lot of technical knowledge and skills from the battery rebuild, tearing down and analysing the robot's electronic architecture, actuator and embedded knowledge from analysing its BLDC motors, motor drivers & encoders, gained basic PCB design skills with KiCad, and applied my previous knowledge of behaviour trees to build and run my own autonomous missions using the SPOT SDK.`,
      `The proudest moment of the project is seeing SPOT fully repaired for the first time, being able to move with no issues. Now, it is still in operation at NUS IDP Hub for demonstration purposes.`,
      { img: 'img/spot-team.jpg', cap: 'Nicholas, our Supervisor (left), Yizhang (middle) and I (right) with fully repaired SPOT', side: '', w: '36%' },
    ],
    skills: ['Fault diagnosis', 'ROS 2', 'SPOT SDK', 'Basic KiCad PCB design', 'Li-ion battery packs', 'sensors & motors'],
  },
  {
    slug: 'me3243', kind: 'project', title: 'Path planning & motion control', year: '2026', org: 'ME3243 Robotic System Design',
    thumb: 'img/me3243.svg',
    short: 'Upgrading a simulated TurtleBot3 from Dijkstra and Pure Pursuit to Theta* and Regulated Pure Pursuit.',
    meta: [['Role', 'Planner, controller & evaluation'], ['Period', 'Oct – Nov 2026'], ['Stack', 'ROS 2 · Gazebo · Python']],
    layout: 'top', model: null, media: null, hero: 'img/me3243-poster.jpg', heroAR: '842/1190', heroLink: true,
    metrics: [['−76%', 'RMS tracking error'], ['−10%', 'driven path length'], ['180 → 1', 'plans per run'], ['A', 'ME3243']],
    links: [],
    body: [
      `Worked on this project under ME3243 Robotic System Design. Our group implemented the baseline Dijkstra path planning and a pure pursuit motion controller, and developed improvements & an evaluation pipeline for results analysis. The final implementation used Theta* + SG Path Smoothing, Regulated Pure Pursuit + Rotate-to-heading, a Finite State Machine, with an evaluation node & pipeline for data analysis. This shortened driven paths by up to 10%, reducing RMS tracking error by up to 76% and reducing plans per run from 180 to 1 with minimal time to goal change.`,
      `What I did:`,
      { list: [
        'Developed & implemented a Finite State Machine for multi-goal mission runs & state switching to reduce path requests from 180 to 1 per run with minimal time to goal change, potentially saving compute during sim2real deployments.',
        'Developed a ROS 2 node and pipeline for results evaluation via published topics and data visualisation using Excel and Matplotlib, and automated evaluation runs via bash scripting.',
        'Overall system implementation, testing & evaluation, and debugging.',
      ] },
      { w: '75%', pair: [{ img: 'img/me3243-nodes.jpg', cap: 'ROS 2 node graph', fit: 'contain', ar: '16/9' }, { img: 'img/me3243-pipeline.jpg', cap: 'testing pipeline with the evaluator node, bash scripting and analysis & plotting scripting', fit: 'contain', ar: '16/9' }] },
      { w: '75%', pair: [{ img: 'img/me3243-fsm.jpg', cap: 'Behavior node state machine', fit: 'contain', ar: '16/9' }, { img: 'img/me3243-runs.jpg', cap: 'baseline vs fully improved runs', fit: 'contain', ar: '16/9' }] },
    ],
    skills: ['ROS 2', 'Path planning', 'Motion control', 'Python', 'Data analysis'],
  },
  {
    slug: 'amr', kind: 'project', title: 'Autonomous Mobile Robot (AMR) for modern warehouse intralogistics', year: '2026', org: 'CDE2310 Fundamentals of System Design',
    thumb: 'img/amr.png',
    short: 'Designing, implementing and validating an AMR workflow inspired by modern warehouse intralogistics, using the TurtleBot3 platform, self-designed mechanisms and ROS 2 Humble, deployed after simulation in Gazebo Fortress.',
    meta: [['Role', 'Payload mechanism & integration'], ['Period', 'Jan – Apr 2026'], ['Team', 'Group 10'], ['Stack', 'ROS 2 Humble · SOLIDWORKS']],
    layout: 'top', model: 'turtlebot',
    metrics: [['A', 'CDE2310']],
    facts: [['Tech stack', ['SLAM using slam_toolbox', 'Nearest-frontier exploration', 'A* path planning', 'Pure Pursuit controller', 'ArUco marker detection via RPi Camera', 'Payload storage & deployment via helix storage & Rack-and-Pinion Servo-driven launcher']]],
    links: [['Project site', 'https://kmyming.github.io/CDE2310_G10_2526/']],
    body: [
      { row: 'left', w: '28%', figs: [{ img: 'img/amr-build.jpg', cap: 'final build of our AMR', ar: '1/1', pos: '50% 62%' }], text: [
        `Undertook CDE2310 (Fundamentals of Systems Design), learning about systems design and engineering via a robotic system. The objective is to design, implement, and validate an Autonomous Mobile Robot (AMR) workflow inspired by modern warehouse intralogistics, using the TurtleBot3 platform, self-designed mechanisms and ROS 2 Humble, with deployment after simulation in Gazebo Fortress.`,
        `Our tech stack: SLAM using slam_toolbox, nearest-frontier exploration, A* path planning, Pure Pursuit controller, ArUco marker detection via RPi Camera, payload storage & deployment via helix storage & Rack-and-Pinion Servo-driven launcher.`,
      ] },
      `What my work focused on:`,
      { list: ["Mechanical subsystem payload design in SOLIDWORKS, designing a helix storage & spring-loaded rack-and-pinion ball launcher and iterating it through several 3D-printed prototypes."] },
      `I iterated through multiple designs for the payload storage and launcher design, from doing a literature review of possible designs and initial concept designs during the Preliminary Design Review (PDR), to realising failures in my design during actual assembly and testing, and hence iterating on them till I hit the Factory Acceptance Test (FAT) standard for the mechanical subsystem. Some notable iterations were using a sector gear for the pinion, including a side wall on the launcher to prevent the ball from falling out during transfer, optimising the wall distance, pusher geometry and launcher to increase ball launch distance, and adding paper gates to prevent the balls from rolling off before launch.`,
      { w: '75%', pair: [{ ar: '4/3', img: 'img/amr-launcher.jpg', cap: 'final rack-and-pinion launcher design' }, { ar: '4/3', img: 'img/amr-helix.jpg', cap: 'final helix storage design' }] },
      { list: ["ROS 2 node development for mechanical subsystem & system integration into one ROS 2 package."] },
      `I developed the ROS 2 node to actuate the launcher, using multithreading to time the launcher reload cycle and testing various timing configurations to optimise per the given delivery intervals. I also integrated the nodes developed by everybody for various tasks like navigation, FSM, ArUco marker detection into a single ROS 2 launch package.`,
      { img: 'img/amr-shooter.jpg', cap: 'system flow diagram of shooter node', side: '', w: '100%' },
      { list: ["Developed general CONOPS and an automated agentic changelog & PR pipeline via GitHub Actions & Gemini 2.5 Flash Lite."] },
      `Developed the general CONOPS during the conceptual design phase. I also sought to automate documentation by developing a simple CI pipeline with an automated agentic changelog & PR pipeline via GitHub Actions using PR Agent & Gemini 2.5 Flash Lite. This allowed us to write our PR descriptions, and update our changelog automatically with every commit and PR, without us having to fuss over proper technical documentation of our project and focus on the building.`,
      { row: 'left', w: '36%', figs: [{ img: 'img/amr-run.jpg', cap: 'our robot during the final run', ar: '4/3' }], text: [
        { list: ["Closed Sim2Real gaps during deployment by tracking down TF frame drops that broke the transform tree."] },
        `The biggest challenge of this project was not the stack, but the deployment of the real-world robotics. Working with limited hardware, using a TurtleBot3 with an RPi4 and an OpenCR Board communicating with our laptop over our own hotspot, we had to optimise our stack to run within the limited compute. We faced many challenges during Sim2Real deployment. Some notable ones include Sim2Real transfer of our SLAM & Navigation stack, the hardware being barely able to keep up with running SLAM with OpenCV for ArUco marker detection, TF frame drops that broke the transform tree & stalled SLAM entirely.`,
      ] },
      { row: 'right', w: '44%', figs: [{ img: 'img/amr-vmodel.jpg', cap: 'V-model of System Engineering adapted for CDE2310', ar: '1280/535' }], text: [
        `Being my first foray into actual robotics and sim2real deployment, it was a massive leap for me. However, through this was where I grew the most, learning crucial technical concepts in robotics, honing my mechanical design skills in designing real-world mechanisms, and struggling through the challenges we faced and finding the solutions even if unconventional. However, my biggest takeaway would be the systems design & engineering principles we applied throughout this project, from going through the entire V-model cycle in building a system, to creating PDRs, end user documentations and FATs etc, it taught me how to design with the system in mind, build a system from ground up and integrate subsystems together to form the final end product, and evaluating them via Technical Performance Measures & Measures of Effectiveness etc.`,
      ] },
    ],
    skills: ['SOLIDWORKS', '3D printing', 'ROS 2', 'Python', 'Systems engineering & integration', 'Git', 'GitHub Actions', 'Gemini API'],
  },
  {
    slug: 'claudius', kind: 'project', title: 'Claudius, my AI agent', year: '2026', org: 'Personal project',
    thumb: 'img/claudius.svg',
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
    skills: ['Knowledge management (LLMWiki)', 'MCP & API', 'Agent skills & persistent memory', 'AI workflow automation'],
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
    skills: ['JavaScript (Apps Script)', 'API integration', 'Discord bots', 'Technical teaching & Classroom Instruction'],
  },
  {
    slug: 'fkh69', kind: 'project', title: 'FKH-69 MK II', year: '2022', org: 'SAFMC 2022 · Victoria Junior College',
    thumb: 'img/fkh69.jpg', hero: 'img/fkh69.jpg',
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
    skills: [],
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
    skills: [],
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
    skills: [],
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
    skills: [],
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
    skills: ['AI workflow automation', 'Business operations', 'Process design', 'Content distribution and analytics', 'Client management'],
  },
];
