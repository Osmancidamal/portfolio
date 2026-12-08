/*
  Sitenin bütün yazıları burada (İngilizce). Sadece tırnak içindeki metinleri değiştir.
  "TODO" ile başlayan satırlar sitede sarı görünür: doldurunca TODO'yu sil.
  Ondalık sayılarda nokta kullan (İngilizce): 2.03, 13.59
*/

window.SITE = {
  name: 'Osman Can Çıdamal',
  school: 'İSTMTAL · 12th grade',
  email: 'osmancidamal5@gmail.com',            // örnek: 'name.surname@example.com'
  year: '2026',
  notes: [
    'TODO Introduce yourself in 1-2 sentences: what do you build, and why?',
    'TODO Your team and your role: what do you do in the flyIST rocket team?',
    'TODO The engineering problem that excites you most.',
    'TODO What you want to study at university, and why.'
  ],

  // Paftanın sağındaki ACHIEVEMENTS sütunu. Her satır: 'Etkinlik — Sonuç'.
  // " — " işaretinden önceki kısım beyaz, sonraki kısım altında sarı yazılır.
  // Sonuçta "1st", "Champion" veya "Excellence" geçiyorsa zaman çizgisindeki nokta dolu çizilir.
  achievements: {
    competitions: [
      // month: etkinliğin yapıldığı ay (İngilizce, 3 harf). Ay varsa yıl, grubun başında başlık olur.
      { year: '2026', month: 'Sep', title: 'SUAS Student UAS, Tulsa — Finalist · 4th in high school · captain' },
      { year: '2026', month: 'Apr', title: 'AMC Orlando — Erasmus+ selection · electronics events' },
      { year: '2026', month: 'Feb', title: 'MIT Zero Robotics — World finalist · only team from Türkiye' },
      { year: '2025', month: 'Oct', title: 'NASA Space Apps, Kocaeli — Hackathon · 1st place · global nominee' },
      { year: '2025', month: 'Sep', title: 'TEKNOFEST Rocket Competition — Finalist · 7th in high school · altitude-accuracy record' },
      { year: '2025', month: 'Sep', title: 'TEKNOFEST Fixed-Wing UAV — Finalist · speed record, ~150 km/h' },
      { year: '2024', month: 'Apr', title: 'VEX World Championship — Dallas, Texas · competed' },
      { year: '2024', month: 'Mar', title: 'VEX Türkiye National Final — Tournament Champions · team 34100A' },
      { year: '2024', month: 'Feb', title: 'VEX İstanbul Tournament — Robot Skills Champion · 291 pts' },
      { year: '2023', month: 'Nov', title: 'VEX İstanbul Tournament — Excellence Award · Skills 2nd place' },
      { year: '2023', month: 'Oct', title: 'VEX İstanbul Tournament — Excellence Award · Skills Champion · 194 pts' }
    ],
    // Stajlar: paftada ayrı INTERNSHIPS kutusunda. 'Şirket — Görev · Şehir, Ülke'. url: şirketin sitesi (başlığa tıklayınca açılır).
    internships: [
      { year: '2026', month: 'Aug–Sep', title: 'Vantaa Vocational College Varia — Maintenance intern · Erasmus+ · Vantaa, Finland', url: 'https://varia.vantaa.fi' },
      { year: '2026', month: 'Jul–Aug', title: 'TUSAŞ · Turkish Aerospace — UAV electronics intern · Ankara, Türkiye', url: 'https://www.tusas.com' },
      { year: '2025', month: 'Aug', title: 'Turkish Technic · THY Teknik — Maintenance intern · İstanbul, Türkiye', url: 'https://www.turkishtechnic.com' },
      { year: '2024', month: 'Jul–Aug', title: 'Genel Havacılık A.Ş. · Sabiha Gökçen — Maintenance intern, private jets · İstanbul, Türkiye', url: 'https://www.genelhavacilik.com.tr/' }
    ],
    roles: [
      { year: '2023–26', title: 'Greylag UAV Team — Captain · design lead · pilot' },
      { year: '2022–25', title: 'flyIST Rocket Team — Founder and captain · avionics lead' },
      { year: '2022–24', title: 'robotIST · VEX 34100A — Autonomous software lead' }
    ],
    certificates: [
      { year: '', title: 'T3 Foundation — FPV instructor program · 2026' },
      { year: '', title: 'Roketsan Academy — Rocket training program · 2024' }
    ]
  }
};

window.PROJECTS = {
  // Hakkımda sayfası: paftada isme tıklayınca açılır (DRAWING 00). Quick view'da ilk kart.
  about: {
    kicker: 'DRAWING 00 · AUTHOR',
    title: 'Osman Can Çıdamal',
    tagline: 'Rocketry · UAV · robotics · avionics',
    summary: 'I study aircraft electronics in İstanbul and build rockets, UAVs and their flight electronics. I like taking a system from a drawing or a circuit board to a real test, then improving it from what the data shows. I started the flyIST rocket team and led our drone team, Greylag, to the SUAS 2026 final in Tulsa.',
    heroH: 0.28,   // isim için daha kısa üst alan (ekran yüksekliğinin oranı)
    cover: { src: 'assets/about/launch-pad.webp', alt: 'Osman Can Çıdamal beside the L1256 rocket on its launch rail', pos: 'center 55%' },
    links: [
      { label: 'E-mail', url: 'mailto:osmancidamal5@gmail.com' },
      { label: 'CV (PDF)', url: 'assets/about/osman-can-cidamal-cv.pdf' },      // CV dosyası: örnek 'assets/about/cv.pdf'
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/osmancancidamal' }
    ],
    video: null,
    photos: [
      { src: 'assets/about/launch-pad.webp', alt: 'Osman Can Çıdamal in a blue lab coat and safety glasses beside the L1256 rocket on its launch rail', caption: 'At the launch rail with our L1256 rocket, TEKNOFEST 2025' }
    ],
    stats: [
      { label: 'SCHOOL', value: 'İstanbul Airport Vocational and Technical Anatolian High School · Aircraft Electronics · graduating June 2027' },
      { label: 'AVERAGE', value: '86 / 100' },
      { label: 'COURSEWORK', value: 'Aircraft materials · equipment workshop' },
      { label: 'BASED IN', value: 'İstanbul, Türkiye' },
      { label: 'TEAMS', value: 'flyIST (founder) · Greylag UAV · robotIST' },
      { label: 'ROLES', value: 'Captain · aerodynamic and structural design · avionics · autonomous software' },
      { label: 'INTERNSHIPS', value: '4 · summers of 2024, 2025 and 2026' },
      { label: 'TEACHING', value: 'FPV drone instructor, T3 Foundation, since Oct 2026 · volunteer VEX referee and TEKNOFEST 2025 volunteer' },
      { label: 'WORK', value: 'FPV drone builds and radio firmware for customers' },
      { label: 'TRAINING', value: 'T3 Foundation FPV Drone Instructor Program, 2026 · Roketsan Academy Rocket Competition Program, 2024' },
      { label: 'PROGRAMMING', value: 'C++ · Python' },
      { label: 'EMBEDDED AND UAV', value: 'Arduino · ArduPilot · Pixhawk · NVIDIA Jetson · YOLO' },
      { label: 'ELECTRONICS AND CAD', value: 'KiCad · EasyEDA · CATIA V5 · Fusion 360 · AutoCAD · XFLR5' },
      { label: 'WANT TO STUDY', value: 'Electrical and electronics · mechatronics · aerospace' },
      { label: 'LANGUAGES', value: 'Turkish (native) · English (B2+)' }
    ],
    statsNote: '',
    role: [],
    log: []
  },

  roket: {
    kicker: 'DRAWING 01 · flyIST ROCKET TEAM',
    title: 'TULPAR · L1256 Rocket',
    tagline: '1890 mm · Ø94 · 2594 m apogee',
    // Takımın kanalları: proje sayfasının başında bağlantı olarak görünür
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/@flyISTRocketTeam/videos' },
      { label: 'Instagram', url: 'https://www.instagram.com/flyistmtal/' }
    ],
    summary: 'Our first rocket, flown at TEKNOFEST 2025. It reached 2594 m, 2 m from the simulated altitude, and set the competition record for altitude accuracy. We finished as finalists, 7th among high-school teams.',

    video: {
      youtube: '',      // YouTube linkindeki kimlik, örnek: 'dQw4w9WgXcQ'
      src: '',          // ya da kendi dosyan: 'assets/roket/launch.mp4'
      caption: ''
    },
    photos: [],
    // CAD kesit görünüşü: çizimle aynı yönde (burun solda), sayfada tam genişlikte
    cutaway: { src: 'assets/roket/render-cutaway.webp', alt: 'CAD cutaway render of the rocket, nose on the left: parachutes, payload, avionics bay and motor', caption: 'CAD cutaway, nose on the left as in DRAWING 01: nose cone, parachutes, payload, avionics bay, motor and fins.' },

    // Proje sayfasında çizimin altından açılan gerçek fotoğraf.
    // match: fotoğraftaki iki nokta (piksel) ile çizimdeki aynı iki nokta (çizim birimi, mm).
    // Burada: burun ucu ve kuyruk. Çizim bu iki noktaya oturacak şekilde döner ve büyür.
    reveal: {
      src: 'assets/roket/real-photo.webp', w: 2000, h: 1333, noun: 'rocket',
      alt: 'The L1256 rocket on its display stands at TEKNOFEST 2025',
      match: [
        { photo: [8, 783], drawing: [0, 0] },
        { photo: [1637, 656], drawing: [1890, 0] }
      ],
      title: 'AS BUILT',
      rows: [
        ['EVENT', 'TEKNOFEST 2025 · Rocket Competition'],
        ['DATE', '05.09.2025'],
        ['NOTE', 'Photo mirrored to match the drawing']
      ]
    },

    // Hızlı görünümdeki (quick view) kart fotoğrafı
    cover: { src: 'assets/roket/flight-3.webp', alt: 'The L1256 rocket climbing after lift-off', pos: 'center 22%' },

    // Kalkış: aynı sabit kadrajdan çekilmiş kareler. Kaydırdıkça sırayla birbirine geçer.
    flight: {
      title: 'FLIGHT',
      sub: 'TEKNOFEST 2025 · 06.09.2025',
      // CAM 1: sabit kamera, rampanın yanında (saat). CAM 2: izleyici hattından seri çekim
      // (ilk kareden itibaren geçen süre). text'i olmayan kare cetvelde satır açmaz.
      frames: [
        { src: 'assets/roket/flight-1.webp', frame: 'CAM 1 · 0269', time: '11:37:59', text: 'Ignition: the rocket moves up the rail' },
        { src: 'assets/roket/flight-2.webp', frame: 'CAM 1 · 0270', time: '11:37:59', text: 'Leaving the rail' },
        { src: 'assets/roket/flight-3.webp', frame: 'CAM 1 · 0273', time: '11:38:00', text: 'Climbing under thrust' },
        { src: 'assets/roket/flight-4.webp', frame: 'CAM 2 · 7840', time: '+0.00 s', text: 'From the spectator line' },
        { src: 'assets/roket/flight-5.webp' },
        { src: 'assets/roket/flight-6.webp', frame: 'CAM 2 · 7844', time: '+1.44 s', text: 'High above the range' },
        { src: 'assets/roket/flight-7.webp', frame: 'CAM 2 · 7847', time: '+2.43 s', text: 'A dot at the tip of the trail' }
      ],
      alt: 'Launch of the L1256 rocket: three frames from a camera at the pad, then four frames from the spectator line as it climbs',
      readoutsTitle: 'FLIGHT TELEMETRY',
      readouts: [
        ['MAX. ACCELERATION', '103 m/s²'],
        ['MAX. VELOCITY', '256 m/s · M0.77'],
        ['APOGEE', '2594 m']
      ]
    },

    // Ayrıntı görünüşleri (pafta gibi DETAIL A, B…). wide: iki sütun genişliğinde.
    details: [
      { src: 'assets/roket/detail-rail.webp', wide: true, caption: 'On the launch rail before the flight', alt: 'The rocket on the tilted launch rail, TEKNOFEST banner behind it' },
      { src: 'assets/roket/detail-closeup.webp', caption: 'Signed airframe and remove-before-flight tag', alt: 'Close-up of the rocket on the rail, covered in signatures, with a remove-before-flight tag' },
      { src: 'assets/roket/detail-integration.webp', wide: true, caption: 'Integration check on the horizontal rail', alt: 'Team members checking the rocket on the horizontal launch rail' },
      { src: 'assets/roket/detail-recovery.webp', pos: 'center 72%', caption: 'Recovered after the flight, with the parachute behind', alt: 'Team members pointing at the recovered rocket on the ground, parachute nearby' },
      { src: 'assets/roket/detail-ground.webp', wide: true, caption: 'Tracking the telemetry with Yagi antennas', alt: 'Team members seen from behind, holding Yagi antennas toward the launch range' },
      { src: 'assets/roket/detail-bay.webp', caption: 'Avionics bay, with my flight computer (DRAWING 06) next to an RRC3 altimeter', alt: 'The avionics bay: a custom flight computer board and an RRC3 altimeter on a cylindrical sled' }
    ],

    team: { src: 'assets/roket/team.webp', caption: 'flyIST Rocket Team at TEKNOFEST 2025', alt: 'The flyIST rocket team, nine members in blue lab coats, in front of the launch rail' },

    stats: [
      { label: 'LENGTH', value: '1890 mm' },
      { label: 'MAX. DIAMETER', value: '94 mm' },
      { label: 'MOTOR', value: 'L1256' },
      { label: 'MASS (NO MOTOR)', value: '9.83 kg' },
      { label: 'MASS (WITH MOTOR)', value: '13.59 kg' },
      { label: 'STABILITY', value: '2.03 cal' },
      { label: 'CG / CP', value: '1135 / 1326 mm' },
      { label: 'APOGEE', value: '2594 m' },
      { label: 'MAX. VELOCITY', value: '256 m/s · M0.77' },
      { label: 'MAX. ACCELERATION', value: '103 m/s²' }
    ],
    // Çizimdeki 1–8 numaralı balonlarla aynı sırada
    parts: [
      'Nose cone',
      'Parachute + shock cord (fwd)',
      'Parachute + shock cord (aft)',
      'Payload',
      'Avionics bay',
      'Rail buttons (2)',
      'Motor (L1256)',
      'Fins'
    ],
    statsNote: 'Length, mass, stability and CG / CP from the OpenRocket design. Apogee, velocity and acceleration from the flight telemetry.',

    role: [
      "Founded my school's first rocket team, led it as captain and found its sponsors",
      'Designed the rocket in OpenRocket: layout, mass and stability',
      'Designed the flight computer and wrote the code that opens the parachutes',
      'Tested that code in Python on recorded flight data, with sensor errors added on purpose'
    ],

    log: [
      {
        date: 'TODO Date',
        title: 'TODO First entry — e.g. Why we changed the fin size',
        todo: true,
        problem: 'TODO What problem did you run into?',
        tried: 'TODO What did you try?',
        result: 'TODO What happened? Use numbers (e.g. stability 1.4 → 2.03 cal).',
        learned: 'TODO What did you learn from it?'
      },
      {
        date: 'TODO Date',
        title: 'TODO Second entry — e.g. Parachute deployment test',
        todo: true,
        problem: 'TODO',
        tried: 'TODO',
        result: 'TODO',
        learned: 'TODO'
      }
    ]
  },

  // İHA'lar: çizimler LAG-3 / LAG-4 / LAG-X PDF'lerinin izometrik görünüşünden alındı.
  iha1: {
    kicker: 'DRAWING 02 · FIXED-WING UAV',
    title: 'LAG-3 Fixed-Wing UAV',
    tagline: '1600 mm wingspan · 1000 mm long',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/@Greylag%C4%B0HA/videos' },
      { label: 'Instagram', url: 'https://www.instagram.com/greylag.iha/' }
    ],
    summary: 'A fixed-wing drone that sends live video to the ground and drops two half-kilogram payloads. It took us to the TEKNOFEST 2025 fixed-wing UAV final, where it set the competition speed record at about 150 km/h.',
    video: null,
    photos: [
      { src: 'assets/iha1/pilot.webp', alt: 'A pilot with FPV goggles and a transmitter behind LAG-3, in front of the TEKNOFEST UAV competition banner', caption: 'LAG-3 and its pilot at the TEKNOFEST 2025 UAV competition' }
    ],
    cover: { src: 'assets/iha1/flight.webp', alt: 'LAG-3 in flight above the trees', pos: '20% center' },
    // Açılış fotoğrafı (fotolar/IMG_1954-1). match: kanat uçları.
    // Çizimin fotoğrafın kamerasına göre döndürülmüş hali js/reveal-lines.js içinde.
    reveal: {
      src: 'assets/iha1/real-photo.webp', w: 2400, h: 895, noun: 'aircraft',
      alt: 'LAG-3 on the workshop floor, its goggles and transmitter behind it',
      match: [{photo:[62,450],drawing:[0,198.6]}, {photo:[2367,210],drawing:[370,35]}],
      title: 'AS BUILT',
      rows: [
        ['BUILT FOR', 'TEKNOFEST 2025'],
        ['RESULT', 'Finalist'],
        ['NOTE', 'Photo mirrored to match the drawing']
      ]
    },
    details: [
      { src: 'assets/iha1/runway.webp', wide: true, pos: '30% 75%', caption: 'On the runway at TEKNOFEST 2025', alt: 'LAG-3 rolling on the runway' },
      { src: 'assets/iha1/flight.webp', pos: '10% center', caption: 'In flight', alt: 'LAG-3 in flight above the trees' }
    ],
    highlight: { title: "MINISTER'S VISIT", src: 'assets/iha1/minister.webp', caption: 'Yusuf Tekin, Minister of National Education of Türkiye, with our UAV', alt: 'Yusuf Tekin, Minister of National Education of Türkiye, leaning over the UAV on a table with team members around' },
    team: { src: 'assets/iha1/team.webp', caption: 'With the team at the TEKNOFEST 2025 UAV competition, Cengiz Topel Airport', alt: 'Nine people with LAG-3 in front of the TEKNOFEST UAV competition banner' },
    stats: [
      { label: 'WINGSPAN', value: '1600 mm' },
      { label: 'LENGTH', value: '1000 mm' },
      { label: 'HEIGHT', value: '400 mm' },
      { label: 'FUSELAGE', value: '3D print + fibreglass' },
      { label: 'WINGS', value: 'Foam + fibreglass' },
      { label: 'PAYLOAD', value: '2 × 0.5 kg' },
      { label: 'RELEASE', value: 'Own mechanism' },
      { label: 'VIDEO', value: 'Live link · DJI unit' },
      { label: 'GROUND STATION', value: 'Mission Planner' },
      { label: 'TEKNOFEST 2025', value: 'Finalist' }
    ],
    statsNote: 'Dimensions from the technical drawing (mm). TODO: add weight, motor, battery and flight time.',
    role: ['Team captain', 'Aerodynamic and structural design lead: CAD, checked in XFLR5', 'Electronics and flight controller set-up', 'Pilot'],
    log: [
      { date: 'TODO Date', title: 'TODO First entry — e.g. First flight test', todo: true,
        problem: 'TODO', tried: 'TODO', result: 'TODO', learned: 'TODO' }
    ]
  },
  iha2: {
    kicker: 'DRAWING 03 · FIXED-WING UAV',
    title: 'LAG-4 Fixed-Wing UAV',
    tagline: '1700 mm wingspan · 1200 mm long',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/@Greylag%C4%B0HA/videos' },
      { label: 'Instagram', url: 'https://www.instagram.com/greylag.iha/' }
    ],
    summary: 'The aircraft we built after LAG-3: bigger, with a carbon-fibre fuselage we laid up ourselves. It still comes apart for transport.',
    video: null,
    cover: { src: 'assets/iha2/lag4-ground.webp', alt: 'LAG-4 fixed-wing UAV on the ground with its radio transmitter', pos: 'center 70%' },
    photos: [
      { src: 'assets/iha2/lag4-ground.webp', alt: 'LAG-4 fixed-wing UAV on the ground with its radio transmitter in front', caption: 'LAG-4 on the ground before a flight test' }
    ],
    reveal: {
      src: 'assets/iha2/real-photo.webp', w: 2400, h: 1350, noun: 'aircraft',
      alt: 'LAG-4 on the ground, its radio transmitter in front',
      match: [{photo:[205,874],drawing:[59.5,238]}, {photo:[1733,664],drawing:[394,45]}],
      title: 'AS BUILT',
      rows: [['AIRCRAFT', 'LAG-4']]
    },
    // Uçuş → kompozit üretim. Izgara 3 sütun: üç dik kare, sonra geniş + dik
    details: [
      { src: 'assets/iha2/flight-1.webp', ratio: '9 / 16', caption: 'LAG-4 in flight, climbing out', alt: 'LAG-4 flying against a pale sky above dry fields and hills' },
      { src: 'assets/iha2/flight-2.webp', ratio: '9 / 16', caption: 'Low pass over the field', alt: 'LAG-4 flying low over a dry field with hills and a lake behind' },
      { src: 'assets/iha2/part-cured-1.webp', ratio: '9 / 16', caption: 'Carbon-fibre part after curing', alt: 'A cured carbon-fibre part held up in a classroom' },
      { src: 'assets/iha2/layup-vacuum.webp', wide: true, caption: 'Vacuum bagging the carbon-fibre parts, with the resin trap and gauge on the left', alt: 'Carbon-fibre parts sealed in a vacuum bag on a table, connected by tubes to a resin trap with a pressure gauge' },
      { src: 'assets/iha2/part-cured-2.webp', pos: 'center 40%', caption: 'Cured part on the workshop bench', alt: 'A cured carbon-fibre part held in a hand above a workshop bench' }
    ],
    stats: [
      { label: 'WINGSPAN', value: '1700 mm' },
      { label: 'LENGTH', value: '1200 mm' },
      { label: 'HEIGHT', value: '500 mm' },
      { label: 'FUSELAGE', value: 'Carbon fibre' },
      { label: 'WINGS', value: 'Foam + fibreglass' },
      { label: 'VIDEO', value: 'DJI unit' }
    ],
    statsNote: 'Dimensions from the technical drawing (mm). TODO: add weight, motor, battery and flight time.',
    role: ['Team captain', 'Aerodynamic and structural design lead: CAD, checked in XFLR5', 'Led the carbon-fibre composite manufacture', 'Pilot'],
    log: [
      { date: 'TODO Date', title: 'TODO First entry — e.g. First flight test', todo: true,
        problem: 'TODO', tried: 'TODO', result: 'TODO', learned: 'TODO' }
    ]
  },
  iha3: {
    kicker: 'DRAWING 04 · QUADCOPTER',
    title: 'LAG-X Quadcopter',
    tagline: '1200 mm wide · 330 mm tall',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/@Greylag%C4%B0HA/videos' },
      { label: 'Instagram', url: 'https://www.instagram.com/greylag.iha/' }
    ],
    summary: 'A four-rotor drone that flies a search-and-delivery mission by itself: it maps an area, finds a mannequin and a tent, and lowers a package to each. We took it to the SUAS 2026 final in Tulsa and placed 4th among high-school teams.',
    video: null,
    photos: [
      { src: 'assets/iha3/hover.webp', alt: 'LAG-X hovering with a water bottle and a second payload hanging under it, its pilot beside it', caption: 'Hovering with both payloads during a test flight' }
    ],
    cover: { src: 'assets/iha3/hover.webp', alt: 'LAG-X hovering with its payloads', pos: 'center 45%' },
    // Açılış fotoğrafı fotolar/IMG_2631. match: sol ve sağ motor. Döndürülmüş çizim js/reveal-lines.js içinde.
    reveal: {
      src: 'assets/iha3/real-photo.webp', w: 2400, h: 1600, noun: 'aircraft',
      focusY: 1050,   // fotoğrafta aracın orta yüksekliği (piksel): ekranın ortasına gelir
      alt: 'LAG-X on the ground with its two payloads, a blue case and a water bottle',
      match: [{photo:[469,773],drawing:[15,119.7]}, {photo:[1955,746],drawing:[399,119.7]}],
      title: 'AS BUILT',
      rows: [
        ['BUILT FOR', 'SUAS 2026'],
        ['RESULT', 'Finalist']
      ]
    },
    // Izgara 3 sütun: üç dik kare, sonra iki kez geniş + dik
    details: [
      { src: 'assets/iha3/flight-1.webp', ratio: '4 / 5', pos: '52% center', caption: 'Test flight with payloads', alt: 'LAG-X flying with two payloads above a dry field' },
      { src: 'assets/iha3/flight-2.webp', ratio: '4 / 5', pos: '54% center', caption: 'Seen from below', alt: 'LAG-X from below against a clear sky' },
      { src: 'assets/iha3/field.webp', ratio: '4 / 5', pos: '50% center', caption: 'On the test field', alt: 'LAG-X standing on a dry field' },
      { src: 'assets/iha3/suas-station.webp', wide: true, pos: '60% center', caption: 'Our ground station at SUAS 2026', alt: 'Team members at a table under a tent with LAG-X and the ground station' },
      { src: 'assets/iha3/suas-check.webp', pos: '20% center', caption: 'Getting ready for the flight', alt: 'A team member working on LAG-X under the tent' },
      { src: 'assets/iha3/preparing.webp', wide: true, pos: '60% center', caption: 'Preparing a test flight', alt: 'Team members kneeling beside LAG-X on the field' },
      { src: 'assets/iha3/flight-3.webp', pos: '54% center', caption: 'Over the test field', alt: 'LAG-X flying with a water bottle hanging below' }
    ],
    team: { src: 'assets/iha3/team.webp', caption: 'With the team at SUAS 2026', alt: 'The team on a trailer with LAG-X, holding the flag of Türkiye' },
    stats: [
      { label: 'WIDTH', value: '1200 mm' },
      { label: 'HEIGHT', value: '330 mm' },
      { label: 'BODY', value: '250 mm' },
      { label: 'FLIGHT TIME', value: '≈ 40 min' },
      { label: 'RANGE', value: '≈ 30 km' },
      { label: 'POWER', value: '6S · own PDB' },
      { label: 'AUTOPILOT', value: 'Cube Orange' },
      { label: 'COMPUTER', value: 'NVIDIA Jetson Orin' },
      { label: 'CAMERA', value: 'SIYI A8 gimbal' },
      { label: 'DELIVERY', value: 'Own winch mechanisms' }
    ],
    statsNote: 'Dimensions from the technical drawing (mm). TODO: add weight, motor, battery and flight time.',
    role: ['Team captain', 'Co-developed the object detection: YOLO on an NVIDIA Jetson', 'Assembled the drone on site in Tulsa and restored its lost telemetry link'],
    log: [
      { date: 'TODO Date', title: 'TODO First entry — e.g. First flight test', todo: true,
        problem: 'TODO', tried: 'TODO', result: 'TODO', learned: 'TODO' }
    ]
  },

  /*
    Aşağıdakiler henüz taslak (draft: true): Quick view'da görünmezler.
    Çizimi hazır olunca: draft'ı false yap, alanları doldur, index.html'deki
    DRAWING 05/06 kutusuna çizimi koy ve grubuna
    class="vehicle draw" data-project="robot" (aviyonik) data-vb="x y w h" ekle.
  */
  // Robot: VEX takımı 34100A. Çizim fotoğraflardan yan görünüş olarak çizildi (ölçekli değil).
  robot: {
    kicker: 'DRAWING 05 · robotIST · VEX TEAM 34100A',
    title: 'VEX Robot 34100A',
    tagline: 'VEX V5 competition robot · robotIST team',
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/robot.ist/' }
    ],
    summary: 'The VEX robot that won the 2024 Türkiye National Final and took us to the World Championship in Dallas. I led its autonomous software.',
    video: { youtube: '', src: '', caption: '' },
    photos: [
      { src: 'assets/robot/robot-34.webp', alt: 'Robot 34100A seen from the front corner', caption: 'Arm folded down, with the rubber-band intake roller at the front.' },
      { src: 'assets/robot/robot.webp', alt: 'Robot with the top arm raised and side flaps open', caption: 'Arm raised and flaps open.' },
      { src: 'assets/robot/robot-detail.webp', alt: 'Close-up of the gear train and V5 brain', caption: 'Gear train, pneumatics and the V5 brain.' }
    ],
    stats: [
      { label: 'TEAM', value: 'VEX 34100A' },
      { label: 'CONTROLLER', value: 'VEX V5 Brain' },
      { label: 'FRAME', value: 'Aluminium C-channel' },
      { label: 'ACTUATION', value: 'Motors + pneumatics' },
      { label: 'DRIVE', value: 'TODO e.g. 6 omni wheels, geared' },
      { label: 'SEASON / GAME', value: 'VRC Over Under · 2023–24' }
    ],

    // Takım sayfası linki: url'yi doldurunca sayfada buton olarak çıkar.
    teamLink: { url: '', label: 'Team 34100A on RobotEvents' },

    // Ödüller (VRC Over Under). "headline" en üstte büyük gösterilir.
    awards: {
      season: 'VRC OVER UNDER · 2023–24',
      rowSeason: '2023–24',   // tablodaki DATE sütunu; satırda season: 'Oct 2023' varsa o yazılır
      headline: { big: 'Türkiye National Champions', title: 'Tournament Champions', event: 'VEX Türkiye National Final', badge: 'NATIONAL TITLE · 2024', qualification: true },
      list: [
        { title: 'Excellence Award', event: 'VEX İstanbul Tournament', season: 'Oct 2023', qualification: true },
        { title: 'Robot Skills Champion · 194 pts', event: 'VEX İstanbul Tournament', season: 'Oct 2023', qualification: true },
        { title: 'Excellence Award', event: 'VEX İstanbul Tournament', season: 'Nov 2023', qualification: true },
        { title: 'Robot Skills 2nd Place', event: 'VEX İstanbul Tournament', season: 'Nov 2023', qualification: false },
        { title: 'Robot Skills Champion · 291 pts', event: 'VEX İstanbul Tournament', season: 'Feb 2024', qualification: true },
        { title: 'Robot Skills Champion', event: 'VEX Robotics Türkiye VRC Open', qualification: true }
      ]
    },
    // Çizimdeki 1–7 numaralı balonlarla aynı sırada
    parts: [
      'Hinged top arm',
      'Gear train (arm drive)',
      'Rear flaps',
      'Rubber-band intake roller',
      'Drive wheels',
      'Pneumatic air tank',
      'V5 Brain'
    ],
    statsNote: 'Side view traced from photos, so it is not to scale. TODO: add real dimensions and motor count.',
    role: ['Autonomous software lead: wrote the autonomous routines in C++'],
    log: [
      { date: 'TODO Date', title: 'TODO First entry — e.g. Why we added the hinged arm', todo: true,
        problem: 'TODO', tried: 'TODO', result: 'TODO', learned: 'TODO' }
    ]
  },
  aviyonik: {
    draft: false,
    kicker: 'DRAWING 06 · flyIST ROCKET TEAM',
    title: 'Flight Computers',
    tagline: 'Custom PCB · IMU, barometer, GPS, LoRa telemetry',
    links: [
      { label: 'YouTube', url: 'https://www.youtube.com/@flyISTRocketTeam/videos' },
      { label: 'Instagram', url: 'https://www.instagram.com/flyistmtal/' }
    ],
    summary: 'The board I designed to fly in TULPAR. It reads the sensors, opens the parachute at the top of the flight, records everything and sends it to the ground by radio.',

    video: null,      // video yoksa null bırak (sayfada boş kutu çıkmaz)
    photos: [
      { src: 'assets/aviyonik/payload.webp', alt: 'The payload board on a desk, with a GPS patch antenna, a LoRa antenna and micro-SD cards', caption: 'The payload board with its GPS patch antenna and LoRa antenna.' }
    ],

    // Çizimin altından açılan fotoğraf. match: karttaki iki montaj deliği (çizimde PCB pikseli).
    reveal: {
      src: 'assets/aviyonik/real-photo.webp', w: 1350, h: 2400, zoom: 0.55, noun: 'board',
      alt: 'The flight computer mounted in the avionics bay, the ground station software on a laptop behind it',
      match: [
        { photo: [547, 916], drawing: [18, 18] },
        { photo: [543, 1593], drawing: [18, 700] }
      ],
      title: 'AS BUILT',
      rows: [
        ['WHERE', 'Avionics bay, on the bench'],
        ['DATE', '31.07.2025'],
        ['BEHIND', 'Ground station software, live altitude plot']
      ]
    },

    stats: [
      { label: 'MICROCONTROLLER', value: 'ATmega2560 (Mega 2560 module)' },
      { label: 'IMU', value: 'BNO055 · 9-axis' },
      { label: 'BAROMETER', value: 'BMP280' },
      { label: 'GPS', value: 'GY-NEO8M module' },
      { label: 'RADIO', value: 'EBYTE E22-900T22D LoRa' },
      { label: 'LOGGING', value: 'Micro-SD card' },
      { label: 'POWER', value: 'MP1584 DC-DC converter' },
      { label: 'SERIAL', value: 'MAX3232 · RS-232' }
    ],
    statsNote: 'Parts read from the PCB layout and photos of the first version (V1).',
    // Çizimdeki 1–9 numaralı balonlarla aynı sırada
    parts: [
      'Microcontroller module (ATmega2560)',
      'IMU (BNO055)',
      'Barometer (BMP280)',
      'GPS module',
      'Micro-SD card logger',
      'LoRa radio (E22-900T22D)',
      'Status buzzers (3)',
      'DC-DC converter (MP1584)',
      'RS-232 level shifter (MAX3232)'
    ],
    role: [
      'Designed the board',
      'Wrote the code that finds the top of the flight and opens the parachute',
      'Tested it in Python on recorded flight data before it flew'
    ],
    details: [
      { src: 'assets/aviyonik/pcb-main.webp', ratio: '9 / 16', fit: 'contain', caption: 'Flight computer PCB layout', alt: 'PCB layout of the flight computer board, red copper on a dark background' },
      { src: 'assets/aviyonik/pcb-payload.webp', ratio: '9 / 16', fit: 'contain', caption: 'Payload board PCB layout', alt: 'PCB layout of the smaller payload board' },
      { src: 'assets/aviyonik/bay.webp', ratio: '9 / 16', caption: 'Assembled avionics bay', alt: 'The assembled avionics bay with the flight computer and an RRC3 altimeter' }
    ],
    // Yeni sürüm: SMD, üç yuvarlak kart (B1–B3)
    next: {
      title: 'NEXT REVISION',
      sub: 'SMD · three stacked round boards',
      text: 'The second version keeps the same sensors but uses surface-mount (SMD) parts on three round boards, stacked on a shared 20-pin header. B2 has the microcontroller, the micro-SD slot and USB. B3 has the radio and its antenna connector, and B1 the connectors and power.',
      note: 'TODO: what changed and why (size, weight, reliability), and how far it is (designed, ordered, tested). Check the B1–B3 roles.',
      boards: [
        { src: 'assets/aviyonik/ukb2-b1.webp', label: 'B1', caption: 'Connectors and power', alt: 'PCB layout of round board B1' },
        { src: 'assets/aviyonik/ukb2-b2.webp', label: 'B2', caption: 'Microcontroller, micro-SD, USB', alt: 'PCB layout of round board B2 with the microcontroller' },
        { src: 'assets/aviyonik/ukb2-b3.webp', label: 'B3', caption: 'Radio module and antenna connector', alt: 'PCB layout of round board B3 with the radio module' }
      ]
    },

    log: [
      { date: 'TODO', title: 'TODO A design problem you solved on this board', todo: true,
        problem: 'TODO', tried: 'TODO', result: 'TODO', learned: 'TODO' }
    ]
  }
};
