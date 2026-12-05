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
               Add wide: true to give an image the full row.
     links:    buttons under the project's title (code, report, poster)
     ------------------------------------------------------------------- */
  projects: [
    {
      id: "slam-robot",
      status: "In progress",
      featured: true,
      title: "Autonomous ESP32 Robot",
      fields: ["Embedded Systems"],
      course: "Junior Design",
      date: "Sept. 2026 to Present",
      summary: "An autonomous robot that follows a colored lane and avoids obstacles using IR and color sensing.",
      result: "So far, it accepts only our team's commands and stops when an obstacle is in front of it.",
      tools: ["ESP32", "Arduino", "IR LED and photodetector", "Colored LEDs", "PCB design", "SolidWorks"],
      cover: "card.jpg",
      sections: [
        { heading: "Goal", body: [
          "The robot has to follow a colored lane and avoid obstacles without anyone controlling it, and it may only accept commands from our own team. That means every decision it makes depends on sensor readings and commands it can trust."
        ]},
        { heading: "How It Works", body: [
          "I built a 7-state state machine on the ESP32 that authenticates every websocket command with our team key and rejects any command without it.",
          "For obstacles, an IR LED shines forward and a photodetector measures the light that bounces back. Light already in the room also reaches the detector, so each reading subtracts the value with the LED off from the value with it on, leaving only the reflected IR. At startup the robot learns its normal level, and it stops its motors only when the signal rises 6 standard deviations above it.",
          "For the lane, LEDs of different colors take turns lighting the track, and a photodetector measures how much of each color reflects back, since black, yellow, red and blue each reflect the colors differently."
        ]},
        { heading: "Result So Far", image: "ladybug-body.png", body: [
          "The state machine and the obstacle detection work, and the lane color sensing is in progress. The ladybug-shaped body is modeled in SolidWorks, and next we assemble the robot inside it on a custom ESP32 PCB, program lane following and use sound (its volume and certain notes) to control the robot's movements."
        ]}
      ],
      gallery: [
        { type: "youtube", id: "9TOmrrsm1gQ", vertical: true, caption: "The robot moving on remote commands" },
        { type: "youtube", id: "sbWKclkbwGo", caption: "CAD walkthrough of the ladybug body, outside and then the inside setup" },
        { type: "image", src: "ladybug-open.png", caption: "The ladybug body with the shell open, showing the inside setup" },
        { type: "image", src: "robot.jpg", caption: "The robot so far, wired on a breadboard around the ESP32." }
      ],
      links: []
    },
    {
      id: "midi-instrument",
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
        { heading: "Goal", body: [
          "The Hadouken is named after the Street Fighter move where a player gathers energy in their hands and releases it. Our goal was an instrument that turns that gesture into music and that anyone can play without training."
        ]},
        { heading: "How It Works", image: "footboard-cad.jpg", body: [
          "Bend sensors on four fingers of each hand play 8 notes, one per finger, and a button under each thumb moves them up or down an octave. A distance sensor on the palm adds vibrato (an LFO) that grows stronger as the hands move apart. Under the feet, a laser-cut footboard holds three slide potentiometers for volume, panning and pitch bend, plus seven buttons that change the instrument, octave and mode or hold notes like a piano's sustain pedal."
        ]},
        { image: "max-patch.jpg", body: [
          "The Arduino prints every sensor reading on one line, and my Max patch reads that line 50 times per second and turns each value into a MIDI message. Bending a finger past a threshold plays a note, and how far it bends sets how hard the note plays (MIDI velocity 30 to 127), and each slider is scaled from its real range into MIDI's 0 to 127, with any value from 60 to 68 counted as center since a slider rarely rests exactly in the middle. Reason then plays the notes on four instruments with different timbres (a Subtractor synthesizer pad, plus a fretless bass, a vibraphone and an organ on the NN-19 sampler).",
          "Sending everything through one MIDI port made each note also play on whichever track was selected, so the messages are split across two ports, with panning and volume on their own port so they always control the instrument that is playing. Two more buttons shift every note through all 12 keys, starting at middle C, and before the instrument or key changes, the patch turns off any notes still playing so none get stuck. The patch also sends the mode, octave, instrument and key to the screen."
        ]},
        { image: "wiring-box.jpg", body: [
          "I also worked with my team on the wiring. A shielded cable runs from the footboard through a box on the player's back up to the hands, held by cable glands that take about 75N of pull before any reaches the wires. The bend sensors kept breaking from soldering heat, so they are now clipped in place instead."
        ]},
        { heading: "Result So Far", body: [
          "The first version plays 8 notes in any of the 7 modes (Ionian through Locrian) and all 12 keys, across three octaves above and below middle C, on 4 instruments. Next, we want a wireless version."
        ]}
      ],
      gallery: [
        { type: "image", src: "assembled.jpg", wide: true, caption: "The assembled footboard, with the hand sensors on the table behind it." },
        { type: "image", src: "sketch.jpg", caption: "Our sketch of the player, the hand sensors and the footboard." },
        { type: "image", src: "reason.jpg", caption: "Reason's Subtractor synthesizer and NN-19 sampler, the instruments the notes play on." },
        { type: "image", src: "schematic.jpg", wide: true, caption: "The full circuit: bend sensors, slide potentiometers, buttons, the distance sensor and the screen, all wired to an Arduino Mega." }
      ],
      links: []
    },
    {
      id: "cova",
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
        { heading: "Goal", body: [
          "The UAV has to stay level while it collects RF signals, and the signals blurred by its shaking have to be restored."
        ]},
        { heading: "How It Works", body: [
          "Using Routh-Hurwitz analysis, I proved that P and PI controllers can never stabilize the UAV, which meant it needed a full PID controller. To find the best PID settings, I searched 15,625 gain combinations and refined the grid 10 times.",
          "Since even a stable UAV shakes slightly and blurs the signals it receives, I then restored a blurred RF signal made of radar, chirp and communications components with noise at 40dB SNR, using a generalized Wiener filter in MATLAB.",
          "The controller's settling time sets how long the blur lasts, so I also simulated a controller that settles in 2 seconds instead of 0.5."
        ]},
        { heading: "Result", body: [
          "The PID controller reached a 52ms rise time, 2.6% overshoot and 500ms settling time, all within real UAV specs, and its 88.3° phase margin is well above the usual 45° guideline. The Wiener filter cut error by 77% compared with a direct inverse (MSE 2.272 to 0.521).",
          "With the slower controller, the blur grew from 11 to 44 samples and the recovery error was 1.5 times worse (MSE 0.539 to 0.827), so better control directly means cleaner RF data."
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
        { heading: "Goal", body: [
          "The board has to record sound and play it back in real time with 7 effects (echo, reverse, speed, loop size, pitch up, pitch down, volume), all within the STM32's 64KB of on-chip memory."
        ]},
        { heading: "How It Works", body: [
          "Recording at 8kHz left room for only 2 seconds of audio, so I lowered the sample rate to 4kHz, which stores 5 seconds of 12-bit audio in a 40KB buffer.",
          "Since every effect depends on a clean recording, the main problem to solve was that playback came out with a high-pitched hiss and clicks. To fix the hiss, I wrote a state machine driven by a 4kHz timer interrupt, so every sample was recorded and played at the same rate, and I lengthened the ADC sampling time to 12.5 cycles so each microphone reading had time to settle.",
          "The clicks came from sudden jumps in the speaker signal, so I held the speaker at mid-rail (its resting level) between clips and faded each clip in and out over 256 samples (64ms)."
        ]},
        { heading: "Result", body: [
          "An oscilloscope confirmed that the playback matched the original recording. I also checked each effect's output on the oscilloscope (such as speed and pitch) to make sure the signal processing was correct."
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
        { heading: "Goal", body: [
          "The project tests whether a more aggressive AI model can find better RRAM memory designs than a published framework, without inventing designs that cannot physically exist."
        ]},
        { heading: "How It Works", body: [
          "The published framework I extended used a CVAE, a model that averages its training data. That made it reliable for standard designs, although it also smoothed away the extreme designs where the best performance is found. I therefore replaced the CVAE with a CTGAN, which searches those extremes more aggressively. Since an aggressive search can also invent designs that cannot physically exist, I used the framework's physics model (PINN) as a referee to reject them.",
          "The CTGAN collapsed at 500 training samples and stayed noisy at 2,500, so I grew the dataset tenfold to 5,000 samples, where it converged across 3 oxide materials (Al2O3, HfO2 and TiO2). Along the way, the best design's endurance rose from 2.79×10⁸ cycles at 500 samples to 4.84×10⁹ at 5,000."
        ]},
        { heading: "Result", body: [
          "The best Al2O3 design reached 4.84×10⁹ cycles against the published 3.85×10⁹ (25% higher endurance) and 310.7pJ against 350.6pJ (11% lower switching energy), in exchange for slightly slower switching (6.57ns vs 4.07ns). This showed that the adversarial approach works once it has enough data."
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
        { heading: "Goal", body: [
          "The synthesizer has to play notes and chords from a MIDI keyboard across 8 octaves, using hardware written in SystemVerilog on an FPGA."
        ]},
        { heading: "How It Works", body: [
          "Calculating the frequency of every note by division required over 250% of the FPGA's space. Since each octave is exactly double the frequency of the one below it and dividing by 2 is equivalent to shifting the bits one place, I calculated one octave by hand and derived the other seven with bit shifts, which brought the design within the chip's capacity.",
          "Testing with a tuner showed every note playing an octave too low, meaning the clock ran at twice the rate the code assumed, so I rebuilt the 12-note scale for the real clock. The lowest note the design could reach was F#2 (about 92Hz), and widening the counter that holds each note's period extended the range down to 16Hz, completing all 8 octaves.",
          "Chords of more than 2 notes (or any chord in a low octave) turned into static. Plotting C and E summed in octave 3 and octave 7 in Desmos showed the output was not following the summed wave, so I mixed the notes with PWM instead. More PWM bits made chords clearer but quieter, and a 3-bit bus gave the best balance."
        ]},
        { heading: "Result", body: [
          "The keyboard plays a full 12-note scale across 8 octaves (16Hz to 8kHz), with chords of 5 to 6 notes in the lowest octave and every note at once in the highest."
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
        { heading: "Goal", body: [
          "The traffic light has to react to the traffic it sees, so more cars shorten the red light and lengthen the green, and fewer cars do the opposite. A light on a fixed timer makes drivers wait just as long on an empty road as on a busy one."
        ]},
        { heading: "How It Works", body: [
          "Each car is an object passing between a light and a photodiode. Since the photodiode's signal is noisy, an op-amp compares it with a clean, stable reference voltage and turns each car into one clear digital pulse.",
          "An Arduino counts those pulses during each green light and uses a timer to set the length of the next red light, while MOSFETs act as switches so the Arduino can drive all six LEDs."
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
