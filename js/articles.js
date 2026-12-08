/*
  Proje sayfalarının en altındaki blog yazıları (İngilizce). Sadece tırnak içindeki metinleri değiştir.
  Anlatım: bizim ağzımızdan, aracı nasıl tasarladığımız. Önce aracın görevi, sonra verdiğimiz kararlar ve sonuç.
  Teknik tablo zaten sayfada var; yazıda parça numarası ve ayar listesi sıralama.
  Her yazı: title, lead, blocks, sources (isteğe bağlı). Blok türleri:
    { h: 'Ara başlık' }   { p: 'Paragraf' }   { ul: ['madde', 'madde'] }
    { table: { head: ['', 'A', 'B'], rows: [['...', '...', '...']] } }
  Kesme işareti (') içeren metinleri çift tırnakla yaz: "Roketsan's".
*/
window.ARTICLES = {
  about: {
    title: 'Notes from the hangar',
    lead: '',
    blocks: [
      { p: 'I am in the aircraft electronics programme at İstanbul Airport Vocational and Technical Anatolian High School, which I got into through a competitive entrance exam, and I graduate in June 2027. Lessons cover aircraft materials and hands-on work in the equipment workshop. My average is 86 out of 100.' },
      { p: 'Since I was sixteen, I have spent my summers working in aircraft hangars. In 2024 I arranged a volunteer internship at Genel Havacılık at Sabiha Gökçen and learned private jet maintenance in a working hangar. In 2025 I trained in commercial aircraft maintenance at Turkish Technic, the Turkish Airlines maintenance centre. In 2026 I worked on UAV electronics at TUSAŞ in Ankara, carrying out system updates and helping test new developments. After that, Erasmus took me to Finland, where I trained in a certified maintenance hangar at Vantaa Vocational College Varia.' },
      { p: "In 2022 I founded flyIST, my school's first rocket team, and found the sponsors to make it possible. I led it until 2025 and designed our first rocket, TULPAR, and its flight computers; two of them have flown." },
      { p: ' The part I spent longest on was the code that opens the parachute at the top of the flight. Before I put it in a real rocket, I replayed real flight data through it in Python and added sensor errors on purpose, to see whether a bad reading could fool it. At TEKNOFEST 2025 TULPAR reached 2594 m, 2 m from the altitude we had simulated, which set the competition record for altitude accuracy.' },
      { p: 'I have captained our drone team, Greylag, since 2023. We are more than 15 students, and I lead the aerodynamic and structural design and fly our aircraft. Our fixed-wing LAG-3 reached the TEKNOFEST 2025 final and set the competition speed record at about 150 km/h. To build our aircraft I found about $20,000 in industry sponsorship.' },
      { p: 'In 2026 we took LAG-X to the SUAS final in Tulsa. The drone had to map an area by itself, find a mannequin and a tent in it, and deliver a package to each. I co-developed its object detection on a Jetson computer; the model kept seeing mannequins that were not there, and we were still working on that in Tulsa. There I assembled the drone on site and restored the telemetry link it had lost, which made our competition flight possible. We placed 4th among high-school teams.' },
      { p: 'I was writing code before any of this. From 2022 to 2024 I led the autonomous software of our VEX robotics team, robotIST, writing it in C++. We won the national final in 2024 and went to the World Championship in Dallas.' },
      { p: 'In MIT Zero Robotics I wrote our team\'s control algorithms for robots on the International Space Station. We were the only team from Türkiye in the 2026 world final, at MIT. In the same year I was selected through Erasmus+ for the Aerospace Maintenance Competition in Orlando, where I competed in the electronics events. At NASA Space Apps 2025 our team built a web app that estimates what a meteor impact would do. Our project won the Kocaeli event and was selected as a global nominee.' },
      { p: 'I teach as well. The T3 Foundation first had me as a volunteer at TEKNOFEST events. After its instructor training programme, it hired me in October 2026 to teach university students to design, build and fly FPV drones. I am collecting what the other instructors say works in our courses and what does not, and writing it up as a report for the CEO on how to improve the FPV programme. Before that I mentored newer members of our VEX team and refereed VEX events as a volunteer in 2024 and 2025.' },
      { p: 'On the side I build FPV drones for customers and update the firmware on their radios. I am also designing two things of my own: a motor controller (a 4-in-1 ESC) for the drones we use in our courses, and a radio controller that runs EdgeTX.' },
      { p: 'After school I want to study electrical and electronics engineering, mechatronics or aerospace engineering, at a university with strong student project teams. Later I want to start a company that builds rockets, UAVs and FPV drones.' }
    ]
  },

  roket: {
    title: 'Designing TULPAR',
    lead: "In 2022 I founded flyIST, my school's first rocket team. TULPAR is our first rocket, flown at TEKNOFEST 2025. I designed it and its flight computers, and handled every stage of the flight from telemetry to recovery.",
    blocks: [
      { p: "To prepare, I did Roketsan Academy's rocket competition training programme in August and September 2024, and the Yıldız Rocket Team mentored us through its junior programme." },
      { h: 'Design' },
      { p: 'We started from two fixed requirements: an Aerotech L1256 motor and a payload of at least 4 kg. Everything else we worked out in OpenRocket, changing the model until the mass, the stability and the altitude all fitted together.' },
      { p: 'Stability decided the layout. A rocket only flies straight if its centre of pressure is behind its centre of gravity, and if the gap is too big it turns into the wind. We aimed for 1.5 to 2.5 calibres. Putting the payload and both parachutes in front of the avionics bay, with the motor and fins at the back, gave us 2.03. The finished rocket is 1890 mm long and weighs 13.59 kg on the launch rail.' },
      { p: 'The rocket and the payload come down on separate parachutes. My flight computer decides when to open them, and a commercial RRC3 altimeter sits next to it in case mine fails. On the way down the rocket sends its GPS position, and we followed it with Yagi antennas. The flight computer has its own page, DRAWING 06.' },
      { h: 'The flight' },
      { p: 'We launched on 6 September 2025. TULPAR reached 2594 m, only 2 m from the altitude we had simulated, which set the competition record for altitude accuracy. Its top speed was 256 m/s, Mach 0.77. We found it on the ground with its parachute next to it, and finished the competition as finalists, 7th among high-school teams.' }
    ],
    sources: [['TEKNOFEST 2025 Rocket Competition rulebook (PDF, Turkish)', 'https://cdn.teknofest.org/media/upload/userFormUpload/TEKNOFEST-2025_Roket_Yar%C4%B1%C5%9Fmas%C4%B1_%C5%9Eartnamesi_PfkB5.pdf']]
  },

  iha1: {
    title: 'Building LAG-3',
    lead: 'LAG-3 was our fixed-wing drone for the TEKNOFEST 2025 UAV competition. We reached the final and set the competition speed record at about 150 km/h. I was the team captain and the pilot, led the aerodynamic and structural design and set up its electronics.',
    blocks: [
      { p: 'LAG-3 sends live video to the ground and drops two half-kilogram payloads with a release mechanism we designed. We also wanted it cheap and quick to build, small enough to pack in a box, and able to take off and land by itself.' },
      { h: 'Airframe' },
      { p: 'To keep it cheap and quick, we 3D printed a thin fuselage shell and covered it in fibreglass. That gave us the shape without having to make a mould. The wings are foam with a fibreglass skin and a carbon rod inside. I shaped the wing and the tail in CAD and checked them in XFLR5 before we cut any foam.' },
      { p: 'The wings, the tail boom and the tail all come off and pack into a small cylindrical box, so the aircraft is easy to carry to the runway and quick to put together there. Ready to fly, it weighs about 2.5 kg.' },
      { h: 'Flying by itself' },
      { p: 'LAG-3 runs the ArduPlane autopilot. I tuned its speed, height, take-off and landing settings until it could take off and land on its own. The margin is small: it stalls at around 10 m/s and cruises at about 12 m/s. There is no airspeed sensor on board, so the autopilot estimates its airspeed, and a laser rangefinder measures the height above the ground for landing.' },
      { p: 'The video comes down through a DJI unit to Lagger GCS, a ground station program we built on top of Mission Planner. I wrote its technical documentation.' }
    ]
  },

  iha2: {
    title: 'LAG-4',
    lead: 'After LAG-3 we built a bigger aircraft, LAG-4. I was again the captain and the pilot, led its aerodynamic and structural design, and led the composite manufacture.',
    blocks: [
      { p: 'We kept what had worked on LAG-3: an aircraft that comes apart completely, and foam wings with a fibreglass skin. What we changed was the fuselage, which is now carbon fibre.' },
      { p: 'We laid up the carbon ourselves with vacuum bagging. The wet laminate is sealed under plastic film and a pump pulls the air out, so the layers press tightly together. A resin trap between the bag and the pump catches the extra resin. The photos above show the set-up and the parts that came out of it.' },
      { p: 'The wings have a 1 m carbon rod running through them. LAG-4 is 100 mm wider and 200 mm longer than LAG-3, and it still packs down for transport.' },
      { table: { head: ['', 'LAG-3', 'LAG-4'], rows: [
        ['Wingspan', '1600 mm', '1700 mm'],
        ['Length', '1000 mm', '1200 mm'],
        ['Fuselage', '3D print + fibreglass', 'Carbon fibre + 3D-printed parts'],
        ['Wings', 'Foam + fibreglass', 'Foam + fibreglass'],
        ['Inside the wing', 'Carbon rod', '1 m carbon rod']
      ] } }
    ]
  },

  iha3: {
    title: 'Designing LAG-X for SUAS',
    lead: 'SUAS is a student drone competition held in the United States. In 2026 its theme was storm response, and our team, Greylag, went to the final in Tulsa with LAG-X, a four-rotor drone. I was the captain, and we placed 4th among high-school teams.',
    blocks: [
      { h: 'The mission' },
      { p: 'The drone has to fly the whole mission by itself. First it flies a set route through a series of waypoints. Then it photographs a search area so that we can build a map of it. Somewhere in that area are a mannequin and a tent, and the drone has to find both and deliver a package to each. A package that is simply dropped scores nothing, so it has to be lowered to the ground. At the end the drone lands and we hand in the map.' },
      { h: 'Design' },
      { p: 'Before choosing any parts, we worked out how much drag and thrust an 8 kg drone has when it flies forward at 50 km/h. We compared two motors with those numbers: one was more efficient at low and middle throttle, the other gave more thrust at full power. LAG-X flies for about 40 minutes and has a range of about 30 km, with power going through a distribution board we designed.' },
      { p: 'For the delivery we built our own winches. Each one lowers its package on a line instead of letting it fall.' },
      { h: 'Finding the targets' },
      { p: 'I co-developed this part. A Jetson computer on board reads the camera and looks for the mannequin and the tent with a YOLO object-detection model, which we trained on pictures of mannequins and tents. Its main problem was false alarms: it kept finding mannequins in the background where there were none, so we started training a larger model. To make it fast enough to run in flight, we converted it with TensorRT, which gave the biggest speed-up.' },
      { p: 'The camera sits on a gimbal that the Jetson controls. We take its picture through an HDMI cable instead of streaming it over the network, because the stream added too much delay.' },
      { h: 'In Tulsa' },
      { p: 'I assembled the drone on site. Before our competition flight it lost its telemetry link to the ground station; I restored the link, and we flew the mission.' }
    ],
    sources: [['SUAS 2026 Team Handbook', 'https://robonation.gitbook.io/suas-resources/2026-team-handbook/section-3-mission-demonstration']]
  },

  robot: {
    title: 'Robot 34100A',
    lead: 'In VEX, school teams build a robot for a new game every season. From 2022 to 2024 I was on robotIST, team 34100A, and led our autonomous software. With this robot we won the 2024 Türkiye National Final and went to the World Championship in Dallas.',
    blocks: [
      { p: 'The 2023–24 game was Over Under. Two alliances, each made of two robots, score by getting balls called Triballs into goals on a 12 ft square field.' },
      { p: 'Every match starts with 15 seconds in which the robots move on their own, with no driver. That part was mine: I wrote the autonomous routines in C++. In the Skills rounds a robot plays alone for points, and there our best score went from 194 in October 2023 to 291 in February 2024.' },
      { p: 'At the front of the robot, a roller with rubber bands pulls the Triballs in. Above it is a hinged arm driven through gears, and flaps open at the sides. The robot uses pneumatic cylinders alongside its motors.' },
      { h: 'The season' },
      { ul: [
        'October 2023, İstanbul: Excellence Award, and Robot Skills champion with 194 points.',
        'November 2023, İstanbul: Excellence Award again, and second in Robot Skills.',
        'February 2024, İstanbul: Robot Skills champion with 291 points.',
        'March 2024: tournament champions at the Türkiye National Final.',
        'April 2024: World Championship in Dallas, Texas.'
      ] },
      { p: 'In 2024 and 2025 I mentored new members of the team and refereed VEX events as a volunteer.' }
    ]
  },

  aviyonik: {
    title: 'Designing the flight computer',
    lead: "A rocket's flight computer measures the flight, decides when to open the parachute, records the data and sends it to the ground. I designed ours for TULPAR, and two of my boards have flown.",
    blocks: [
      { p: "The board reads three sensors: a motion sensor for the rocket's orientation, a pressure sensor for its altitude, and GPS for its position. A microcontroller runs the code, and two Li-ion cells behind a key switch power it." },
      { h: 'Opening the parachute' },
      { p: 'Its most important job is to open the parachute at apogee, the top of the flight. Sensor readings are noisy, and one bad reading could open it too early. So the data first goes through a Kalman filter, which smooths it, and then my algorithm watches the altitude and the orientation to tell when the rocket has stopped climbing.' },
      { p: 'Before I trusted it in a real rocket, I tested it in Python on recorded flight data, adding sensor errors on purpose to see whether a bad reading could fool it.' },
      { p: 'The signal that fires the parachute charge passes through an optocoupler. It keeps the microcontroller electrically separate from the high-current circuit that sets off the charge.' },
      { h: 'Logging and tracking' },
      { p: "Everything is saved to a micro-SD card and sent to our ground station by LoRa radio at the same time. That way we can watch the flight live and find the rocket from its GPS position after it lands. The board also has an RS-232 port for connecting to Roketsan's test software. A commercial RRC3 altimeter flies next to it as a backup, and a second, smaller board of mine carries the payload electronics." },
      { h: 'Version 2' },
      { p: 'The first version uses ready-made modules on one long board. I am now designing a second version with the same sensors, built from surface-mount parts on three round boards that stack on top of each other. Where I can, I use parts that are in stock in Türkiye.' }
    ]
  }
};
