/*
  Proje sayfalarının en altındaki blog yazıları (İngilizce). Sadece tırnak içindeki metinleri değiştir.
  Anlatım: bizim ağzımızdan, aracı nasıl tasarladığımız. Yarışma kuralı yalnızca bir kararın sebebiyse geçer.
  Her yazı: title, lead, blocks, sources (isteğe bağlı). Blok türleri:
    { h: 'Ara başlık' }   { p: 'Paragraf' }   { ul: ['madde', 'madde'] }
    { table: { head: ['', 'A', 'B'], rows: [['...', '...', '...']] } }
*/
window.ARTICLES = {
  about: {
    title: 'Notes from the hangar',
    lead: '',
    blocks: [
      { p: 'I study aircraft maintenance at İstanbul Airport Vocational and Technical High School, which I got into with a high entrance score. Our lessons include aircraft materials and work in the equipment workshop, so I had handled real aircraft parts before I wrote my first line of flight code. My average is 86 out of 100, and in eleventh grade it was 88.7.' },
      { p: 'Since I was sixteen I have spent my summers in hangars, usually about ten hours a day. The first was Genel Havacılık at Sabiha Gökçen, where I worked on private jets. After that came Turkish Technic in İstanbul, the avionics department at TUSAŞ in Ankara, and a maintenance hangar run by Varia in Vantaa, Finland. Most of those hours went into aircraft electronics.' },
      { p: 'In 2023 I started flyIST, a rocket team, and I have captained it since. I designed our rocket, TULPAR, and its flight computers. The part I spent longest on was the code that opens the parachute at apogee. Before I trusted it with a real rocket, I replayed real flight data through it in Python and added sensor errors on purpose, to see whether a bad reading could fool it. TULPAR reached 2594 m at TEKNOFEST 2025, 2 m from the altitude we had simulated.' },
      { p: 'For SUAS 2026 I captained Greylag UAV. Our multirotor had to map an area, find a mannequin and a tent, and deliver an object to each. I set up the Jetson Orin NX on board, trained a YOLO model on mannequin and tent images, and exported it with TensorRT so it would run fast enough in flight. Its weak spot was seeing mannequins in the background where there were none, and I kept working on that. We went to Tulsa as finalists and completed our competition flight.' },
      { p: 'Writing code came before all of this. From 2022 to 2024 I led the autonomous code of robotIST in VEX, in C++. We won the national final in 2024 and went to the World Championship in Dallas.' },
      { p: 'For Zero Robotics I wrote the code for robots on the International Space Station, and we reached the final at MIT after finding a sponsor for the trip. At NASA Space Apps 2025 our team built a web application that estimates the effects of a meteor impact. It won the Kocaeli event and was chosen as a global nominee.' },
      { p: 'I also teach. The T3 Foundation first had me as a volunteer at TEKNOFEST events, and in October 2026 it took me on as a paid FPV and drone instructor. The other instructors have told me what works in our courses and what does not. I am turning their feedback into a report for the CEO on how the FPV programme could be better. Earlier, I mentored the newer members of our VEX team and refereed VEX events in 2024 and 2025.' },
      { p: 'On the side I build FPV drones for customers and update the firmware on their radios. Two designs of my own are on the bench now: a 4-in-1 ESC for the drones in our courses, and a radio controller that runs EdgeTX.' },
      { p: 'After school I hope to study electrical and electronics engineering, mechatronics or aerospace engineering, somewhere with strong student project teams. Later I want to start a company that builds rockets, UAVs and FPV drones.' }
    ]
  },

  roket: {
    title: 'How we designed TULPAR',
    lead: 'TULPAR is the rocket we built as the flyIST team for TEKNOFEST 2025, on an Aerotech L1256 motor. I founded the team in 2023 and have captained it since; on TULPAR I was responsible for the design and the avionics.',
    blocks: [
      { h: 'Learning first' },
      { p: 'In September 2024 I took the rocket training programme at Roketsan Academy, and the team was mentored through the junior programme of the Yıldız Rocket Team.' },
      { h: 'Starting from the motor and the payload' },
      { p: 'Two things were fixed before we drew the first line: the motor, an Aerotech L1256, and a payload of at least 4 kg. Everything else was ours to decide. The whole rocket was modelled in OpenRocket, and we kept changing it there until the mass, the stability and the altitude worked together.' },
      { p: 'We ended up with a body 1890 mm long and 94 mm at its widest. It weighs 9.83 kg without the motor and 13.59 kg on the rail.' },
      { h: 'Laying out the inside' },
      { p: 'From the nose back, we placed the nose cone, the two parachutes with their shock cords, the payload, the avionics bay, and the motor in the tail with the fins around it. The CAD cutaway on this page shows the arrangement.' },
      { p: 'The order matters for balance as well as for recovery. With the payload and the parachutes ahead of the motor, our centre of gravity sits at 1135 mm from the nose and the centre of pressure at 1326 mm. That gives 2.03 calibres of stability, close to the middle of the 1.5–2.5 range we were designing for.' },
      { h: 'Bringing it home' },
      { p: 'TULPAR flies with two parachutes, because the rocket and the payload have to come down separately. The flight computer I designed decides when to open them, and a commercial RRC3 altimeter sits beside it in the same bay as a second opinion. All the way down the rocket sends its position, and we follow it from the ground with Yagi antennas. The flight computer has its own page, DRAWING 06.' },
      { h: 'Flight day' },
      { p: 'We launched on 6 September 2025. Our telemetry recorded 103 m/s² of acceleration, 256 m/s at Mach 0.77, and an apogee of 2594 m. That was only 2 m away from the altitude we had calculated and simulated, a precision record. We found the rocket on the ground with its parachute beside it, and finished the competition as finalists, in 7th place in the high-school category.' }
    ],
    sources: [['TEKNOFEST 2025 Rocket Competition rulebook (PDF, Turkish)', 'https://cdn.teknofest.org/media/upload/userFormUpload/TEKNOFEST-2025_Roket_Yar%C4%B1%C5%9Fmas%C4%B1_%C5%9Eartnamesi_PfkB5.pdf']]
  },

  iha1: {
    title: 'How we built LAG-3',
    lead: 'We wanted an aircraft we could build quickly and cheaply, carry in a small box, and fly on its own. We took it to the TEKNOFEST 2025 finals.',
    blocks: [
      { h: 'A printed body under fibreglass' },
      { p: 'For the fuselage we printed a thin shell on a 3D printer and covered it with fibreglass. The print gives us the shape without a mould, and the fibreglass gives it strength. It is fast to make and cheap. The whole aircraft weighs about 2.5 kg.' },
      { h: 'Foam wings with a carbon rod' },
      { p: 'The wings are foam covered with fibreglass. A carbon rod runs inside to keep them rigid. They come off the body, and when we put them back on we fix them with screws from the inside. I shaped the wing and the tail in CAD and checked them in XFLR5 before we cut any foam.' },
      { h: 'An aircraft that comes apart' },
      { p: 'On all our fixed-wing aircraft the tail boom comes off, and so do the horizontal and the vertical tail. On LAG-3 everything comes off and goes into a small cylindrical box, so it is easy to carry to the runway and quick to put together there.' },
      { h: 'Flying on its own' },
      { p: 'LAG-3 runs ArduPlane on a Pixhawk 2.4.8. It sits on tricycle landing gear and takes off from a runway. There is no pitot tube on it, so the autopilot works from a synthetic airspeed estimate, and a TF-Mini Plus rangefinder measures the height above the ground.' },
      { p: 'I tuned the TECS speed and height controller and the TKOFF and LAND settings until it could take off and land by itself. The stall speed is around 9.6–10.2 m/s and it cruises at about 12 m/s, so there is not much room between the two. I also set up ground steering, the flight-termination failsafe, and the TBS Crossfire radio link.' },
      { h: 'Our own ground station' },
      { p: 'A DJI video unit sends the live picture down, and from the computer we pass it on to our ground station, Lagger GCS, which we built on Mission Planner. I wrote its technical documentation: three modules, MAVLink telemetry, the FPV system, and an emergency management system. With the picture and the flight data in one place, image processing can let the aircraft act on what the camera sees.' },
      { h: 'Dropping the payload' },
      { p: 'LAG-3 carries two payloads of half a kilogram each, released by a mechanism we designed ourselves.' },
      { h: 'What I did' },
      { p: 'I was the captain of the Greylag team. I did the aerodynamic and structural design, set up the flight controller and the electronics, and flew the aircraft.' }
    ]
  },

  iha2: {
    title: 'What we changed for LAG-4',
    lead: 'After LAG-3 we knew what we wanted to keep, an aircraft that comes apart completely, and what we wanted to change: the body.',
    blocks: [
      { h: 'A carbon-fibre fuselage' },
      { p: 'We made the whole body of LAG-4 from carbon fibre and supported it with 3D-printed parts. The carbon was laid up by us under a vacuum bag. The laminate is sealed under film and a pump pulls the air out, while a resin trap stops the excess resin before it reaches the pump. The pictures above show the set-up and the parts that came out of it.' },
      { h: 'Wings we already trusted' },
      { p: 'The wings are built the same way as on LAG-3, foam inside and fibreglass outside, with a carbon rod one metre long running through them. The aircraft grew by 100 mm in span and 200 mm in length.' },
      { table: { head: ['', 'LAG-3', 'LAG-4'], rows: [
        ['Wingspan', '1600 mm', '1700 mm'],
        ['Length', '1000 mm', '1200 mm'],
        ['Fuselage', '3D print + fibreglass', 'Carbon fibre + 3D-printed parts'],
        ['Wings', 'Foam + fibreglass', 'Foam + fibreglass'],
        ['Inside the wing', 'Carbon rod', '1 m carbon rod']
      ] } },
      { h: 'Still easy to carry' },
      { p: 'Everything on LAG-4 comes off too: the wings, the tail boom, the horizontal and the vertical tail.' },
      { h: 'The same eyes, the same ground station' },
      { p: 'LAG-4 keeps the DJI video unit and our own ground station on Mission Planner. The picture comes down to the computer, we send it to the ground station, and image processing lets the aircraft act on its own.' },
      { h: 'What I did' },
      { p: 'As on LAG-3, I was the captain, did the aerodynamic and structural design, worked on the electronics, and flew it.' }
    ]
  },

  iha3: {
    title: 'How we designed LAG-X for SUAS',
    lead: 'LAG-X is the multirotor we built for SUAS 2026, whose theme was storm response. We went to Tulsa as finalists and completed our competition flight. I was the captain.',
    blocks: [
      { h: 'What we had to do' },
      { p: 'In SUAS the aircraft flies waypoint laps on its own, maps an area from the air, finds a mannequin and a tent in it, and delivers an object to each. Before choosing anything we did the drag and thrust sums for an 8 kg aircraft flying forward at 50 km/h, and looked into ways to sense the wind.' },
      { h: 'Motors and power' },
      { p: 'We compared two motors at KV320, the T-Motor MN605-S and the 6007II-X. The 6007II-X was more efficient at low and middle throttle, while the MN605-S gave more peak thrust. LAG-X runs on 6S, flies for about 40 minutes and has a range of about 30 km. Power goes through a distribution board we designed ourselves, and a CubePilot Power Brick Mini measures the battery, which I calibrated.' },
      { h: 'Wiring the autopilot' },
      { p: 'The flight controller is a Cube Orange on an ADS-B carrier board, running ArduPilot. Each serial port has its own job:' },
      { ul: [
        'TELEM1: RFD900x telemetry radio',
        'TELEM2: TF03 LiDAR, on its own 12 V supply',
        'SERIAL3: TBS Crossfire receiver',
        'SERIAL4: the Jetson, over MAVLink2 at 115200 baud',
        'SERIAL5: the built-in ADS-B receiver, receive only'
      ] },
      { p: 'A Here4 GPS on the CAN bus gives RTK positions after a survey-in from Mission Planner. Missions were tested in SITL before they were flown.' },
      { h: 'Teaching it to see' },
      { p: 'The computer on board is a Jetson Orin NX with 16 GB. I first tried JetPack 7.2 and went back to 6.2.2, because the libraries we needed were more mature there. Keeping OpenCV built with CUDA working took care: I installed Ultralytics YOLO without its dependencies so that it would not replace our OpenCV.' },
      { p: 'I trained a YOLO11m model on mannequin and tent images in Google Colab. The best checkpoint, around epoch 97, reached a mAP50-95 of about 0.66. Its main weakness was seeing mannequins in the background where there were none, so I moved on to training a larger YOLO26l model locally. Exporting to TensorRT at FP16 was the change that sped it up most.' },
      { p: 'The camera is a SIYI A8 Mini gimbal, controlled over Ethernet with the SIYI SDK. We take its picture through HDMI capture instead of RTSP, because the stream added too much delay. The gimbal link only worked reliably once I gave the Jetson a static IP and fixed the port at 10 Mbps full duplex.' },
      { h: 'Delivering with a winch' },
      { p: 'The objects have to reach the ground undamaged, and free fall scores nothing. So instead of a drop hatch we designed our own release mechanisms as winches, which lower the payload.' },
      { h: 'How a mission goes' },
      { ul: [
        'We fly the waypoint laps.',
        'We enter the search area and collect the pictures for the map.',
        'The Jetson finds the mannequin and the tent.',
        'We lower each object with a winch.',
        'We land and hand in the map.'
      ] },
      { h: 'What I did' },
      { p: 'I was the captain. I set up the autopilot and its wiring, built the vision system on the Jetson, and also designed the Greylag UAV logo.' }
    ],
    sources: [['SUAS 2026 Team Handbook', 'https://robonation.gitbook.io/suas-resources/2026-team-handbook/section-3-mission-demonstration']]
  },

  robot: {
    title: 'Our seasons with 34100A',
    lead: 'I spent 2022 to 2024 with robotIST in VEX V5, leading our autonomous code. With this robot we won the 2024 Türkiye National Final in Over Under and went to the World Championship in Dallas.',
    blocks: [
      { h: 'The game we built for' },
      { p: 'In Over Under we play in alliances of two teams on a 12 ft square field. We score by getting Triballs into the goal, and every match starts with 15 seconds in which the robot has to play on its own. Those 15 seconds were my part.' },
      { h: 'The robot' },
      { p: 'The robot is built on an aluminium C-channel frame with a VEX V5 Brain. A rubber-band roller at the front takes in the Triballs. Above it is a hinged arm, driven through a gear train, that folds down and swings up, and flaps open at the sides. Pneumatics work together with the motors.' },
      { h: 'Writing the autonomous code' },
      { p: 'I wrote the autonomous routines in C++. In the Skills rounds, where the robot plays alone, our winning score went from 194 in October 2023 to 291 in February 2024.' },
      { h: 'How the season went' },
      { ul: [
        'October 2023, Istanbul: we won the Excellence Award and the Robot Skills title with 194 points.',
        'November 2023, Istanbul: we won the Excellence Award again and came second in Robot Skills.',
        'February 2024, Istanbul: we won Robot Skills with 291 points.',
        'March 2024: we became tournament champions at the Türkiye National Final.',
        'April 2024: we competed at the World Championship in Dallas, Texas.'
      ] },
      { h: 'After the season' },
      { p: 'Through 2024 and 2025 I mentored new members of the team, and refereed VEX events as a volunteer.' }
    ]
  },

  aviyonik: {
    title: 'How I designed the flight computer',
    lead: 'I wanted one board that measures, decides, records and talks to the ground. Two of my boards have now flown in a real rocket.',
    blocks: [
      { h: 'Measuring' },
      { p: 'I built the board around an ATmega2560. A BNO055 measures the angle of the rocket the whole time, a BMP280 measures the pressure and with it the altitude, and a GY-NEO8M GPS module gives the position. Two 3500 mAh Li-ion cells power it, behind a key switch.' },
      { h: 'Trusting the measurements' },
      { p: 'Raw sensor data jumps around, and on a rocket a single wrong reading could open the parachute at the wrong moment. So we run the data through a Kalman filter before the algorithm sees it.' },
      { h: 'Opening the parachute' },
      { p: 'I wrote the algorithm that opens the parachute at apogee. It follows the angle and the altitude through the flight to decide when the rocket has passed its highest point. Before trusting it in the air, I ran it in Python simulations on real flight data, with sensor errors added on purpose, to see whether a bad reading could fool it.' },
      { p: 'The signal to fire goes through an EL814 optocoupler to an IRF4905 P-channel MOSFET, which switches the current to the recovery charge. The optocoupler keeps the microcontroller side electrically apart from the high-current side.' },
      { h: 'Recording and sending' },
      { p: 'The computer writes its data to a micro-SD card and sends it to our ground station at the same time, over an E22-900T22D LoRa radio. While the rocket is in the air we watch the data live, and when it comes down we use the GPS position to find it.' },
      { h: 'Connecting to Roketsan’s software' },
      { p: 'A MAX3232 gives the board an RS-232 test interface, and we communicate with Roketsan’s own software through it.' },
      { h: 'Not relying on one board' },
      { p: 'Next to my computer in the bay we fly a commercial RRC3 altimeter. I also made a second, smaller board that carries the payload electronics.' },
      { h: 'The next version' },
      { p: 'The first board carries ready-made modules on one long PCB. For the new one I am keeping the same sensors but moving everything to surface-mount parts, split across three round boards that stack on top of each other. B2 carries the microcontroller, B3 the radio, and B1 the connectors and power. Where I can, I choose parts that are in stock in Türkiye.' }
    ]
  }
};
