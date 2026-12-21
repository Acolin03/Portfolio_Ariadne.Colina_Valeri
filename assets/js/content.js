/* =====================================================================
   CONTENT FILE: this is the only file you need to edit.
   Everything on the site (your info, projects, experience) comes from here.

   Lines marked TODO are placeholders. Replace them with your own words,
   or delete the line if you don't need it. On the live site, anything
   still marked TODO is hidden automatically.

   To add a NEW PROJECT: copy one whole { ... } block inside "projects",
   paste it at the end of the list, and change the text.
   See README.md for step-by-step instructions.
   ===================================================================== */

const SITE = {
  name: "Ariadne Colina-Valeri",
  title: "Electrical Engineering Student",
  school: "Tufts University",
  graduation: "B.S. Electrical Engineering, May 2028",
  honors: ["SHPE Scholar", "HSF Scholar", "Dean's List (2024 to 2026)", "BEST Scholar", "HIFF Scholar", "QuestBridge Scholar", "Tufts Full-Ride Scholarship"],
  coursework: ["Robot Design", "Embedded Systems", "Circuits and Electronics", "Linear Systems", "General Physics"],
  tagline: "",
  email: "ariadnecolina@gmail.com",
  schoolEmail: "ariadne.colina_valeri@tufts.edu",
  phone: "(813) 847-5642",
  linkedin: "https://www.linkedin.com/in/ariadne-colina-valeri",
  github: "https://github.com/Acolin03",
  resume: "resume.pdf",
  portfolioPdf: "portfolio.pdf",
  url: "https://acolin03.github.io/Portfolio_Ariadne.Colina_Valeri/",
  photo: "assets/img/profile.jpg",
  contactNote: "Open to internships in signal processing, embedded systems and machine learning.",

  about: [
    "I am a Junior studying Electrical Engineering at Tufts University, focused on signal processing, embedded systems and machine learning.",
    "My projects range from audio hardware and musical instruments to control systems, robotics and machine learning research. I have also interned as a Control Systems Engineer at GE Transportation / Wabtec and researched RRAM memory at the Tufts Emerging Circuits and Systems Lab."
  ],

  languages: ["English (fluent)", "Spanish (fluent)", "French (fluent)", "Italian (beginner)"],

  interests: ["Singing", "Rock climbing (Tufts Climbing Team)", "Artistic swimming: 2021 USA Florida Junior Champion and 2022 Olympic Trials Qualifier"],

  skills: {
    "Programming": ["C", "C++", "Python (PyTorch, pandas, CUDA)", "MATLAB", "SystemVerilog", "Arduino", "UART", "SPI", "I2C"],
    "Hardware and Design": ["AutoCAD", "SolidWorks", "Onshape", "LTspice", "PCB design"],
    "Lab Tools and Components": ["Oscilloscope", "FPGA board", "Analog Discovery 2 (logic/spectrum analyzer)", "STM32 microcontroller", "ESP32"],
    "Methods": ["State machines", "Signal filtering", "PID control", "Machine learning (CTGAN, PINN)"]
  },

  experience: [
    {
      group: "Engineering Experience",
      role: "Control Systems Engineer Intern",
      org: "GE Transportation / Wabtec, Erie, PA",
      date: "May 2026 to July 2026",
      points: [
        "Automated the extraction of locomotive diagnostic data in Python, reducing a process that required a full afternoon to 1hr 36min.",
        "Built a Fault Analysis Module (FAM) from circuit schematics that flags failing parts across 63 locomotive devices.",
        "Conducted forced open and closed fault tests on each device, exposing an FPGA offset that skewed the data differently on each train.",
        "Authored device-specific fault analysis documentation to shorten troubleshooting time on the locomotive."
      ]
    },
    {
      group: "Engineering Experience",
      role: "Research Assistant",
      org: "Tufts Emerging Circuits and Systems Lab",
      date: "Sept. 2025 to April 2026",
      points: [
        "Replaced a published RRAM memory model (CVAE) with a CTGAN to search for higher-performing designs.",
        "Expanded the training data tenfold (to 5,000 samples) and used a physics-informed neural network (PINN) to reject physically impossible designs.",
        "Identified an Al2O3 design with 25% higher endurance and 11% lower switching energy than the published result."
      ]
    },
    {
      group: "Leadership Experience",
      role: "Resident Assistant",
      org: "Tufts Residential Life and Learning",
      date: "Jan. 2026 to Present",
      points: [
        "Respond to resident incidents and resolve issues in high-pressure situations, mediating disputes and fostering a collaborative living environment in a house of 60 residents.",
        "Serve 24-hour on-call duty shifts, addressing lockouts, noise complaints and inquiries from residents and campus police.",
        "Plan and execute three programs per month within a fixed budget, ranging from house events to neighborhood events across several residence halls.",
        "Conduct health and safety inspections and coordinate shift coverage across a staff of 18 Resident Assistants."
      ]
    },
    {
      group: "Leadership Experience",
      role: "Head Treasurer",
      org: "SOLES (Tufts chapter of SHPE) and IEEE at Tufts",
      date: "Sept. 2024 to Present, head treasurer since March 2026",
      points: [
        "Manage all purchasing requests through Tufts Treasury and maintain a spending tracker; rebuilt the annual budgets, negotiating a 10% increase in funding and preventing budget cuts.",
        "Lead the five-person SOLES treasury team within an executive board of approximately 17, coordinating with the events team so that every event is funded and supplied.",
        "Direct the logistics of the chapter's attendance at the SHPE National Convention, including flights, tickets and check-in.",
        "Prepare members for the convention, including guidance on their portfolios and LinkedIn profiles."
      ]
    }
  ],

  /* -------------------------------------------------------------------
     PROJECTS
     id:       short name with no spaces (also the image folder name)
     featured: true = shown on the Projects tab
     category: which group it sits in on the Projects tab (see categories below)
     status:   add status: "In progress" for something you are still building.
               It goes in the "Current Projects" group at the top.
     fields:   the filter buttons on the Projects tab this project appears
               under (Embedded Systems, Signal Processing, Machine Learning,
               Digital Design, Software, Instrument Design)
     cover:    main image, inside assets/img/projects/<id>/ (leave "" for none)
               or "youtube:VIDEO_ID" to use a YouTube video's thumbnail
     sections: the story of the project, in order. Each has a heading
               and a list of paragraphs (body). A section can instead
               show a picture beside two short texts: image, missing
               (the gap it answers) and fix (the solution).
     gallery:  images and videos with captions, shown at the top of the
               project page. For a YouTube video use
               { type: "youtube", id: "VIDEO_ID", caption: "..." }
               and add vertical: true if it is a Short.
               Add half: true to put a video beside the next picture.
               Add wide: true to give an image the full row, or pair: true
               to put it beside the next image at the same height.
     links:    buttons under the project's title (code, report, poster)
     ------------------------------------------------------------------- */
  /* Project categories, in the order they show on the Projects tab (same as the
     Project Notes doc). Each project names one in its category field.
     fill = the block's pastel, tint = the light row color, ink = the dark accent. */
  categories: [
    { name: "Sensing",    fill: "#C6E6DA", tint: "#F4FAF7", ink: "#3E8E74", doodle: "antenna" },
    { name: "Filtering",  fill: "#D3DCF2", tint: "#F6F8FD", ink: "#4C63A0", doodle: "wave" },
    { name: "Sound",      fill: "#F4D9CD", tint: "#FDF7F4", ink: "#B8694A", doodle: "notes" },
    { name: "Optimizing", fill: "#E1D6F2", tint: "#F9F6FD", ink: "#7A64B0", doodle: "network" },
    { name: "Apps",       fill: "#F3E6BF", tint: "#FDFAF1", ink: "#A07D24", doodle: "phone" }
  ],

  projects: [
    {
      id: "slam-robot",
      category: "Sensing",
      featured: true,
      title: "Autonomous ESP32 Robot",
      fields: ["Embedded Systems"],
      course: "Junior Design",
      date: "Sept. 2026 to Dec. 2026",
      summary: "An autonomous robot that follows a colored lane, avoids obstacles using IR and color sensing, and changes speed with sound.",
      result: "It takes only our team's commands, follows the lane, stops for obstacles, and speeds up when it is loud and slows down when it is soft.",
      tools: ["ESP32", "Arduino", "IR LED and photodetector", "Colored LEDs", "PCB design", "SolidWorks"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Team command (with our key) → ESP32 state machine → IR obstacle check + color lane check + sound level → motors",
          "The robot drives itself, so every move depends on things it can trust: commands only count if they carry our team key, and sensor readings have the room light taken out."
        ]},
        { heading: "Only Our Team's Commands", body: [
          "Commands come in over WiFi (a websocket). Each one has to carry our team key, and any command without it is ignored.",
          "I built a state machine with 7 states: the robot is always in one of them, and only trusted commands switch it between them."
        ]},
        { heading: "Seeing Obstacles (IR)", body: [
          "An IR LED shines forward and a light sensor measures what bounces back off an obstacle. Light already in the room hits the sensor too, so the robot reads once with the LED on and once with it off, then subtracts. What's left is only the reflection.",
          "At startup the robot learns its normal reading and how much it jumps around. It stops only when the reading rises 6 standard deviations above normal (6 times further than its usual jumping around), so small flickers don't stop it."
        ]},
        { heading: "Seeing the Lane", body: [
          "LEDs of different colors take turns lighting the track, and the sensor measures how much of each color bounces back. Black, yellow, red and blue each reflect the colors differently, so the pattern tells the robot which color it's on."
        ]},
        { heading: "Result", body: [
          "The robot follows the lane on the solo track, stops for obstacles and takes only our team's commands. For Go Beyond, sound sets its speed: loud makes it speed up and soft makes it slow down.",
          "Unfortunately, the final chassis (the ladybug body) and the custom PCB were not used because of time constraints."
        ]}
      ],
      gallery: [
        { type: "youtube", id: "ofAiXhvCFrs", half: true, caption: "The robot on the solo track" },
        { type: "image", src: "track-route.jpg", caption: "The solo track route: the robot makes moves 1 to 7 in order." },
        { type: "youtube", id: "IEP2Dk-11FM", caption: "Our Go Beyond demo: loud sound speeds the robot up and soft sound slows it down." }
      ],
      links: []
    },
    {
      id: "midi-instrument",
      category: "Sensing",
      status: "In progress",
      featured: true,
      title: "Hadouken MIDI Instrument",
      fields: ["Instrument Design"],
      course: "Electronic Musical Instrument Design",
      date: "Fall 2026",
      summary: "A gesture-controlled instrument played with the hands and feet, built by a team of four. I built the Max patch and the Reason instruments it plays.",
      result: "The first version plays 8 notes in 7 modes on 4 instruments, all controlled by the hands and feet.",
      tools: ["Max", "Reason (Subtractor, NN-19)", "MIDI", "Arduino Mega", "Bend sensors", "Time-of-flight distance sensor (I2C)", "Slide potentiometers", "Onshape", "Laser cutting", "3D printing"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Hand and foot sensors → Arduino Mega → my Max patch → MIDI → Reason instruments → sound",
          "The Hadouken is the Street Fighter move where a player gathers energy in their hands and releases it. Our goal was to turn that gesture into an instrument anyone can play without training."
        ]},
        { heading: "What Each Part Controls", image: "footboard-cad.jpg", body: [
          "Fingers → 8 notes",
          "Thumb buttons → octave up or down",
          "Distance between the hands → vibrato",
          "Foot sliders → volume, panning, pitch bend",
          "Foot buttons → instrument, octave, mode, sustain"
        ]},
        { heading: "My Max Patch: Sensor Numbers → MIDI", image: "max-patch.jpg", body: [
          "MIDI is the language instruments understand: which note, how hard, how loud and so on, all as numbers from 0 to 127. The Arduino sends every sensor reading on one line, and my patch reads it 50 times a second and turns each value into MIDI.",
          "Bending a finger past a set point plays its note, and how far it bends sets how hard it plays (30 to 127). Each slider's real range is stretched to fit 0 to 127, and since a slider rarely rests exactly in the middle, anything from 60 to 68 counts as center.",
          "Vibrato is a wobble in pitch, made by a slow repeating wave (an LFO), and it gets stronger as the hands move apart. The 7 modes (Ionian to Locrian) pick which 8 notes the fingers play."
        ]},
        { heading: "What We Fixed", image: "wiring-box.jpg", body: [
          "Notes playing twice: with one MIDI port, every note also played on whichever track was selected in Reason. Splitting into two ports fixed it, with volume and panning on their own port so they always control the instrument that's playing.",
          "Stuck notes: before the instrument or key changes, the patch turns off any note still playing.",
          "Broken sensors: soldering heat kept breaking the bend sensors, so now they're clipped in."
        ]},
        { heading: "Result So Far", body: [
          "The first version plays 8 notes in any of 7 modes and 12 keys, three octaves up or down from middle C, on 4 instruments in Reason. Next, we want a wireless version."
        ]}
      ],
      gallery: [
        { type: "image", src: "gloves.jpg", wide: true, caption: "Wearing the hand sensors: bending a finger plays its note." },
        { type: "image", src: "hand-sensors.jpg", pair: true, caption: "The hand sensors on their own: a bend sensor on each finger." },
        { type: "image", src: "footboard-top.jpg", caption: "The footboard from above: 3 sliders, 7 buttons and the screen." },
        { type: "image", src: "sketch.jpg", wide: true, caption: "Our sketch of the player, zooming in on the hand sensors and the footboard." },
        { type: "image", src: "reason.jpg", caption: "Reason's Subtractor synthesizer and NN-19 sampler, the instruments the notes play on." },
        { type: "image", src: "schematic.jpg", caption: "The full circuit: bend sensors, slide potentiometers, buttons, the distance sensor and the screen, all wired to an Arduino Mega." }
      ],
      links: []
    },
    {
      id: "cova",
      category: "Apps",
      status: "In progress",
      featured: true,
      title: "Cova",
      fields: ["Signal Processing"],
      course: "Personal project",
      date: "Oct. 2026 to Present",
      summary: "A phone app that measures which colors suit you, so you stop guessing what to wear.",
      result: "The color test runs on the phone and is next tested in real rooms.",
      tools: ["Python", "JavaScript", "Firebase"],
      sections: [
        { heading: "Goal", body: [
          "Apps that read your colors from a selfie measure skin about 7.6 color steps away from a lab instrument, so most of the color seasons they give are wrong. Cova has to measure skin, hair and eye color accurately in any room and for every skin tone."
        ]},
        { heading: "How It Works", body: [
          "Cova reads skin, hair and eye color with the phone and turns them into a profile of the colors that suit you."
        ]},
        { heading: "Result So Far", body: [
          "In a simulation of 4,000 people built from 100 real skin measurements, a reading error of 2 gave the wrong season 22% of the time, which shows how accurate the reading has to be. The color test now runs on the phone, and next I test it in different rooms, aiming for an error under 0.5."
        ]}
      ],
      gallery: [],
      links: []
    },
    {
      id: "astrolabe",
      category: "Apps",
      featured: true,
      title: "Astrolabe App",
      fields: ["Software"],
      course: "Personal project",
      date: "Aug. 2026 to Dec. 2026",
      summary: "An app I built to stay organized without spending more time planning than doing.",
      result: "Live at myastrolabe.web.app, syncing through Firebase in five languages.",
      tools: ["JavaScript", "HTML and CSS", "Firebase", "Google Calendar sync"],
      cover: "card.jpg",
      sections: [
        { heading: "Goal", body: [
          "I realized I was spending more time planning my day than actually doing it, since the apps I used each covered one piece (a calendar for classes, a task list for homework and something else for money and habits) and none of them worked together. Astrolabe has to bring those pieces into one app, where each part answers something those apps were missing."
        ]},
        { heading: "How It Works", body: [
          "I wrote Astrolabe in plain HTML, CSS and JavaScript, and it syncs through Firebase. These are three of its parts and the gap each one answers."
        ]},
        { heading: "A Syllabus in One Paste", image: "syllabus.png",
          missing: "Every class hands out a syllabus with every deadline buried inside, and adding a class means filling out form after form.",
          fix: "Paste a syllabus or drop its PDF, and every deadline lands in the planner. The class is made from it too: when it meets, its office hours and every dated hand-in as a task." },
        { heading: "Type It Like a Text", image: "typeit.png",
          missing: "Other apps make you fill out forms and fields.",
          fix: "One message like \"pset 4 due monday, coffee 5.25, work at the library tues thurs 4-8\" becomes a task, an expense and a weekly shift, each saved for the right day. You can also ask \"what's due this week?\" or say \"move pset 4 to tuesday\"." },
        { heading: "Plan My Week", image: "planweek.png",
          missing: "Other apps only know due dates, not when the work will actually get done.",
          fix: "You pick a task, and the app finds a free hour in your real schedule before it is due. Only the times you say yes to go on the calendar." },
        { heading: "Result", body: [
          "Astrolabe is live at myastrolabe.web.app. It syncs across devices through Firebase, can be end-to-end encrypted and works in five languages."
        ]}
      ],
      gallery: [],
      links: [
        { label: "Open Astrolabe", url: "https://myastrolabe.web.app" }
      ]
    },
    {
      id: "uav-control",
      category: "Filtering",
      featured: true,
      title: "UAV Pitch Control and RF Signal Restoration",
      fields: ["Signal Processing"],
      course: "Linear Systems",
      date: "Jan. 2026 to May 2026",
      summary: "A PID controller that keeps a UAV level in pitch, paired with a Wiener filter that restores the RF signals it collects.",
      result: "2.6% overshoot, and 77% less error in the restored RF signal than a direct inverse.",
      tools: ["MATLAB", "PID control", "Wiener filtering"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "PID steadies the UAV → shorter wobble → less blur on the RF (radio) signal → Wiener filter un-blurs it",
          "The UAV is a drone carrying an antenna that records radio signals. When it wobbles, the antenna smears the signal the way a shaky camera blurs a photo, so a steadier drone means less blur."
        ]},
        { heading: "Part 1: Keeping the UAV Steady (PID)", body: [
          "A PID controller keeps comparing the drone's tilt to where it should be and pushes it back. P pushes based on how far off it is right now, D pushes based on how fast it's moving (like friction, which lets it settle), and I pushes on small error that builds up over time, so it lands exactly on target.",
          "Using Routh-Hurwitz analysis (a test of whether a system settles or runs away), I proved that P alone rocks back and forth forever and PI gets worse over time, so it needed all three.",
          "I tried 15,625 combinations of how hard P, I and D push, kept the ones that met real UAV specs, picked the one that pushes the least while still passing, and zoomed in around it 10 times."
        ]},
        { heading: "Part 2: Un-blurring the Signal (Wiener Filter)", body: [
          "Even with PID, the drone wobbles for about 0.5s after a bump, so the recording of radar, chirp and communication signals comes out smeared: each sample gets mixed with its neighbors.",
          "Looking at the signal as frequencies, the blur is just multiplication (recorded = blur × clean), so the obvious fix is to divide by the blur. The problem is that the blur is almost 0 at some frequencies, and dividing the noise by almost 0 makes the noise huge.",
          "The Wiener filter divides by the blur with a small number added to the bottom, so it can never divide by 0. Where the blur kept the signal, it acts like dividing; where the blur wiped it out, it backs off instead of making the noise huge."
        ]},
        { heading: "Result", body: [
          "The PID controller rises in 52ms, overshoots by only 2.6% and settles in 500ms, all within real UAV specs. The Wiener filter cut the error 77% compared with dividing directly (MSE 2.272 to 0.521).",
          "A controller that took 2s to settle instead of 0.5s made the blur 4 times longer (11 to 44 samples) and the restored signal 1.5 times worse, so better control directly means cleaner radio data."
        ]}
      ],
      gallery: [
        { type: "image", src: "controllers.png", wide: true, caption: "Four controllers on the same UAV model: P-only oscillates indefinitely, PI diverges, PD settles with a steady-state error, and only the full PID (green) holds level." },
        { type: "image", src: "step-response.png", caption: "Step response of the optimal PID controller: 52ms rise time and 2.6% overshoot." },
        { type: "image", src: "cost-map.png", caption: "Cost of each gain combination. Dark regions fail the specifications, and the red star marks the optimum." },
        { type: "image", src: "wiener.png", wide: true, caption: "Wiener filter: error against the filter setting (left) and the restored RF signal over the original (right)." },
        { type: "image", src: "coupling.png", wide: true, caption: "A steadier UAV produces a shorter blur and a lower restoration error." }
      ],
      links: [
        { label: "Read the Full Report (PDF)", url: "assets/docs/EE23_UAV_Report.pdf" }
      ]
    },
    {
      id: "dj-board",
      category: "Sound",
      featured: true,
      title: "DJ Board on an STM32 (Audio Recorder and Effects Processor)",
      fields: ["Embedded Systems", "Signal Processing"],
      course: "Embedded Systems",
      date: "Jan. 2026 to May 2026",
      summary: "A real-time audio effects board that records sound and lets users remix it with seven effects, using only on-chip memory.",
      result: "Stores 5s of 12-bit audio in 40KB and plays 7 effects in real time.",
      tools: ["STM32L432KC", "C", "ADC and DAC", "Oscilloscope"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Mic → ADC → 40KB buffer in memory → effects change the buffer → DAC → amp → speaker",
          "Recording at 8kHz (8,000 samples a second) left room for only 2 seconds, so I dropped to 4kHz to get 5 seconds without adding a memory chip. The trade: the board only picks up sounds up to 2kHz instead of 4kHz, so it sounds a little duller."
        ]},
        { heading: "Sound In and Out", body: [
          "The ADC (analog to digital converter) turns the mic's voltage into a number from 0 to 4095, one sample every 250µs. The DAC (digital to analog converter) turns those numbers back into voltage, with silence at 2048, the middle of the range (mid-rail).",
          "A timer interrupts the chip exactly 4,000 times a second. Each time, a state machine checks the mode: Recording saves one sample, Playing sends one to the speaker, Idle does nothing. Saving and playing are both spaced exactly 250µs apart, so playback matches the recording: not faster, slower or wobbly."
        ]},
        { heading: "The Effects", body: [
          "Echo → reverse → speed → loop size → pitch up → pitch down → volume",
          "Each effect is math on the saved numbers. An echo, for example, is the same sound coming back later and quieter, so each sample gets half of the sample from 0.1s earlier added to it."
        ]},
        { heading: "What I Fixed", body: [
          "Hiss: the ADC didn't have enough time to measure each sample, so readings were a little off. I gave it more time (12.5 cycles) so each reading could settle.",
          "Clicks: a speaker pops when its voltage jumps, so it rests at silence (2048) between clips, and each clip fades in and out over 64ms."
        ]},
        { heading: "Result", body: [
          "An oscilloscope confirmed that the playback matched the original recording, and I checked each effect's output on it (such as speed and pitch) to make sure the math was right."
        ]}
      ],
      gallery: [
        { type: "youtube", id: "uLtt11RuFwQ", caption: "Demonstration, part 1" },
        { type: "youtube", id: "Z741Z0-d_P4", vertical: true, caption: "Demonstration, part 2" },
        { type: "image", src: "signal-chain.svg", wide: true, caption: "Signal chain: everything inside the dashed box runs on the STM32, one sample at a time on a 4kHz timer." }
      ],
      links: [
        { label: "View the Poster (PDF)", url: "assets/docs/EE14_DJ_Board_Poster.pdf" }
      ]
    },
    {
      id: "ml-research",
      category: "Optimizing",
      featured: true,
      title: "CTGAN Design Discovery for RRAM",
      fields: ["Machine Learning"],
      course: "Tufts Emerging Circuits and Systems Lab",
      date: "Sept. 2025 to April 2026",
      summary: "Testing whether a more aggressive AI model could find better RRAM memory designs without inventing ones that cannot physically exist.",
      result: "Found an Al2O3 design with 25% higher endurance and 11% lower switching energy than the published one.",
      tools: ["Python", "PyTorch", "pandas", "CUDA", "CTGAN", "PINN"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Training data → CTGAN invents new designs → PINN rejects the impossible ones → best designs",
          "RRAM is a kind of memory. A published framework used AI to suggest RRAM designs, and I tested whether a bolder model could find better ones without inventing designs that can't physically exist."
        ]},
        { heading: "Bolder Model, Same Referee", body: [
          "The published framework used a CVAE, a model that averages what it learned. That keeps it safe on standard designs but smooths away the extreme ones, where the best performance is. I replaced it with a CTGAN, which explores those extremes.",
          "A bolder search can also invent designs that break physics, so I kept the framework's physics model (PINN, a neural network that knows the physics rules) as a referee to throw them out."
        ]},
        { heading: "More Data", body: [
          "The CTGAN fell apart at 500 training samples and stayed noisy at 2,500, so I grew the data tenfold to 5,000. There it worked across 3 materials (Al2O3, HfO2 and TiO2)."
        ]},
        { heading: "Result", body: [
          "The best Al2O3 design lasts 25% more write cycles before wearing out (4.84×10⁹ vs 3.85×10⁹) and uses 11% less energy to flip a bit (310.7pJ vs 350.6pJ), in exchange for slightly slower switching (6.57ns vs 4.07ns). The bolder model works once it has enough data."
        ]}
      ],
      gallery: [
        { type: "image", src: "pareto.png", wide: true, caption: "Final results with 5,000 training samples. Each point is a generated design, and lower and further left is better. The star marks the best overall Al2O3 design." },
        { type: "image", src: "evolution.png", wide: true, caption: "Effect of dataset size: with 500 samples (left) the model collapses, and with 2,500 (right) it improves but remains noisy." }
      ],
      links: [
        { label: "Read the Paper (PDF)", url: "assets/docs/EE94_RRAM_Paper.pdf" }
      ]
    },
    {
      id: "fpga-synth",
      category: "Sound",
      featured: true,
      title: "FPGA Audio Synthesizer",
      fields: ["Digital Design"],
      course: "Digital Logic Circuits",
      date: "Sept. 2025 to Dec. 2025",
      summary: "An 8-octave synthesizer (16Hz to 8kHz) written in SystemVerilog for a MIDI keyboard.",
      result: "Plays all 12 notes across 8 octaves (16Hz to 8kHz), with chords of up to 6 notes.",
      tools: ["SystemVerilog", "FPGA", "PWM"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Keyboard notes + octave switch → FPGA (clock) → 12 note frequencies → PWM mixer → speaker",
          "Every sound here is made from timing alone: a note is a count of clock ticks, and a chord is a pin switched on and off fast enough to fake in-between levels."
        ]},
        { heading: "Making a Note", body: [
          "The clock ticks millions of times a second. To make a note, the FPGA counts ticks and flips the output on for half the count and off for the other half. The fewer ticks per wave, the higher the note."
        ]},
        { heading: "Changing Octaves With a Bit Shift", body: [
          "One octave up is double the frequency, which means half the ticks. Calculating every note by division filled over 250% of the chip, so I wrote the tick counts for one octave by hand and made the other seven with bit shifts.",
          "In normal numbers, crossing off the last zero of 500 gives 50: you divided by 10 without doing any math. The chip stores numbers in binary (only 0s and 1s), where crossing off the last digit divides by 2. So going up one octave means crossing off one digit, which is just wiring and costs the chip nothing."
        ]},
        { heading: "Chords With PWM", body: [
          "A chord adds notes together, so the added wave has every level in between: high when both notes peak, low when both dip. An FPGA pin can only be on or off, so putting two notes on one pin lost those levels and turned the chord into static.",
          "PWM (pulse width modulation) fakes the in-between levels by switching the pin very fast: it counts how many notes are on right now and keeps the pin on for that fraction of each tiny window. More bits fit more notes but make each one quieter, and 3 bits gave the best balance."
        ]},
        { heading: "What I Fixed", body: [
          "Octave off: a tuner showed every note an octave too low, meaning the tick counts were twice too big, so I rebuilt the scale for the real clock.",
          "Low notes: lower notes need more ticks per wave, and the counter that holds them topped out at F#2 (about 92Hz). Widening the counter let it reach down to 16Hz."
        ]},
        { heading: "Result", body: [
          "The keyboard plays all 12 notes across 8 octaves (16Hz to 8kHz), with chords of 5 to 6 notes in the lowest octave and every note at once in the highest."
        ]}
      ],
      gallery: [
        { type: "youtube", id: "7ZHiCPOwTYU", caption: "The synthesizer running on the board" },
        { type: "youtube", id: "cmLPXOcdjE4", vertical: true, caption: "MIDI keyboard demonstration, part 1" },
        { type: "youtube", id: "s6099okv2E0", vertical: true, caption: "MIDI keyboard demonstration, part 2" },
        { type: "image", src: "fpga-chord-high.png", caption: "C and E summed in octave 7 (red), where 2-note chords played cleanly." },
        { type: "image", src: "fpga-chord-low.png", caption: "C and E summed in octave 3 (blue), where the same chord turned to static before PWM mixing." }
      ],
      links: [
        { label: "Read the Full Report (PDF)", url: "assets/docs/ES4_Synthesizer_Report.pdf" }
      ]
    },
    {
      id: "traffic-light",
      category: "Sensing",
      featured: true,
      title: "Smart Traffic Light",
      fields: ["Embedded Systems"],
      course: "Circuits and Electronics",
      date: "Fall 2025",
      summary: "A traffic light that counts the cars passing it and adjusts how long its red and green lights last.",
      result: "Heavy traffic gets a shorter red light and a longer green.",
      tools: ["Arduino", "Photodiode", "Op-amp comparator", "MOSFETs", "Analog Discovery 2"],
      cover: "card.jpg",
      sections: [
        { heading: "The Whole System", body: [
          "Car blocks the light → photodiode → op-amp comparator → one clean pulse per car → Arduino counts → red and green times → LEDs",
          "A light on a fixed timer makes drivers wait just as long on an empty road as on a busy one. This one counts the cars, so more cars shorten the red and lengthen the green."
        ]},
        { heading: "Counting Cars", body: [
          "Each car passes between a light and a photodiode (a sensor that turns light into a signal). That signal is noisy, so an op-amp compares it with a steady reference voltage and turns each car into one clean on/off pulse.",
          "The Arduino counts those pulses during each green light and uses a timer to set the next red. MOSFETs act as switches so the Arduino can power all six LEDs."
        ]},
        { heading: "Result", body: [
          "In our demo, light traffic produced a long red light, and heavy traffic produced a shorter red light and a longer green."
        ]}
      ],
      gallery: [
        { type: "youtube", id: "9rmVGDoX5m4", caption: "Demonstration with light and heavy traffic" },
        { type: "image", src: "breadboard.png", caption: "The complete circuit: photodiode and comparator, Arduino, and the LED traffic lights" }
      ],
      links: []
    }
  ]
};
