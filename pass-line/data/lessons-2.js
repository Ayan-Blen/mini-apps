/* Pass Line — lessons, exits 05 to 08. Source: RTA Light Motor Vehicle Handbook, 10th edition. */
(function () {
  var PL = window.PL = window.PL || {};
  PL.lessons = PL.lessons || [];

  PL.lessons.push({
    id: 'e05', no: '05', title: 'Your vehicle', pages: '58–66, 109, 163–164',
    blurb: 'Weekly checks, breakdowns, driver assistance systems, electric vehicles and eco driving.',
    parts: [
      { title: 'Weekly checks', pages: '58, 171', blocks: [
        ['law', 'Art. 34 · Federal Traffic Law 21/1995', 'Your vehicle <strong>must not</strong> be driven unless it is in good mechanical condition.'],
        ['p', 'Do a simple check every week. It can save your life and your money.'],
        ['table', [['Tyres', 'Pressure and tread. At least 1.5 mm of tread. Check them cold.'], ['Lights', 'High and low beam, tail, brake, reverse and parking lights, indicators, hazard lights.'], ['Fluids', 'Engine oil, coolant, brake fluid, transmission fluid: just below the maximum mark.'], ['Glass and mirrors', 'Clean, no cracks or scratches that block your view.'], ['Wipers and horn', 'In good condition and working.'], ['Seat belts', 'Not worn or twisted; clips work.'], ['Emergency kit', 'Spare wheel and tools for changing a wheel.']]],
        ['num', '1.5', 'mm', 'Minimum safe tyre tread depth', 'p.58'],
        ['table', [['Expired tyres', 'AED 500 · 4 black points · 7 days confiscation'], ['Poor condition of car lights', 'AED 400 · 6 black points']]],
        ['know', 'p.175', 'A vehicle more than 3 years old needs a vehicle test before its registration can be renewed.']
      ]},
      { title: 'Breaking down', pages: '109, 148–149', blocks: [
        ['steps', [
          ['Get off the road', 'If you can, pull right out of the traffic. If not, stop where people can see you, not just over a hill or around a curve.'],
          ['Warn others', 'Turn on hazard lights. Lift the bonnet or boot lid to show you are in trouble.'],
          ['Get out and away', 'You and your passengers stand well away from traffic, even when it is hot. Never stand in front of the vehicle.'],
          ['Place the triangle', 'Put a reflective warning triangle <strong>50 m</strong> behind the vehicle, towards approaching traffic.']
        ]],
        ['law', 'Art. 64 · Executive By-Law', 'When parked at night on a road without street lights, or when visibility is poor, you <strong>must</strong> use spot lights or a three-dimensional warning triangle.'],
        ['num', '50', 'm', 'Distance of the warning triangle behind your car', 'p.109'],
        ['know', 'p.149', 'To rejoin a freeway from the shoulder: wait for a large gap, build up speed on the shoulder, check mirrors, signal and head-check, then move into the nearest lane.'],
        ['table', [['No road safety measures during a breakdown', 'AED 500 · 7 days confiscation']]]
      ]},
      { title: 'Driver assistance systems', pages: '59–64', blocks: [
        ['p', 'These systems reduce your workload but <strong>you stay fully responsible</strong>. Keep your hands on the wheel, read the vehicle manual, and keep the sensors clean.'],
        ['table', [
          ['Cruise control', 'Holds a set speed. For long, quiet roads. Not for dense traffic or bad weather. Braking puts it on standby.'],
          ['Adaptive cruise control', 'Keeps a speed and a gap to the car ahead. It is not a collision avoidance system and may miss people, animals, bikes and stationary objects.'],
          ['Intelligent speed assistance', 'Reads speed signs or uses GPS, warns you, and can limit your speed.'],
          ['Lane support', 'Warns or steers when you drift. Usually works above 50 km/h and fails without clear lane markings.'],
          ['Blind spot monitoring', 'Warns of vehicles in your blind spot.'],
          ['Forward collision warning', 'Warns of a crash ahead but does <strong>not</strong> brake.'],
          ['Autonomous emergency braking', 'Brakes if you do not react to the warning.'],
          ['ABS', 'Stops the wheels locking so you can still steer when braking hard. Braking distance can be longer on loose gravel.'],
          ['ESP', 'Reduces skids by braking individual wheels. It does not add grip, so it does not let you corner faster.']
        ]],
        ['trap', '"Adaptive cruise control will always stop for a stopped car." Wrong. It may not react to slow, parked or stationary objects. Stay ready to brake.']
      ]},
      { title: 'Electric vehicles', pages: '65–66', blocks: [
        ['list', ['<strong>Battery electric</strong>: runs on a battery pack.', '<strong>Plug-in hybrid</strong>: petrol or diesel engine plus an electric motor and rechargeable battery.', '<strong>Fuel cell</strong>: makes electricity from hydrogen.']],
        ['p', 'EVs have a smaller carbon footprint, cost about a third as much to run, use regenerative braking, need less maintenance (no engine oil) and are very quiet.'],
        ['know', 'p.66', 'The handbook lists incentives that may change over time: DEWA charging stations, free green parking at set locations, a free Salik tag and free registration.']
      ]},
      { title: 'Eco-friendly driving', pages: '163–164', blocks: [
        ['p', 'Driving gently saves fuel and is safer. Harsh acceleration and braking can use up to <strong>30% more fuel</strong>.'],
        ['list', ['Accelerate gradually: a smooth style saves up to 10%.', 'Look ahead and brake early and smoothly.', 'Change up a gear earlier (manual cars).', 'Emissions are lowest at 80–100 km/h; above 110 km/h they rise fast. 100 km/h can cost up to 25% more fuel than 80 km/h.', 'Do not race the lights.', 'Avoid rush hour where you can.', 'Keep tyres at the right pressure and the engine tuned; use the recommended fuel.']]
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e06', no: '06', title: 'Sharing the road', pages: '70–98',
    blurb: 'Pedestrians and children, cyclists and scooters, trucks and buses, motorcycles, loads and trailers.',
    parts: [
      { title: 'Pedestrians, children, People of Determination', pages: '70, 74–77', blocks: [
        ['law', 'Art. 10.9 · Federal Traffic Law 21/1995', 'You <strong>must not</strong> expose pedestrians to any danger, and you must stop whenever needed to avoid danger to any road user.'],
        ['table', [['Space', 'At least 1.5 m when passing.'], ['Speed', 'Slow down so you can give way or stop in good time.'], ['Sound', 'A light tap on the horn, only if they might come into your path.']]],
        ['p', 'These are the <strong>3 S’s</strong> for vulnerable road users. Pedestrians have priority and no protection. They may cross anywhere, be hard to see at night, be new to the area, or expect traffic from the other side.'],
        ['list', ['Look carefully when passing a stopped vehicle: it may be giving way to someone crossing.', 'Never assume a pedestrian has seen you; do not blast the horn or rev the engine.', 'Children cannot judge speed and may move without warning, especially around school buses.', 'People of Determination may move slowly or be startled. Take extra care when reversing in car parks.']],
        ['know', 'p.70', 'Of 2,023 injuries on Dubai roads in 2019, 19% (397) were pedestrians.']
      ]},
      { title: 'Cyclists and e-scooters', pages: '77–78, 87–94', blocks: [
        ['p', 'A car weighs about 2 tonnes; a bike about 15 kg. In any collision, the cyclist loses. Cyclists are entitled to share the road with you.'],
        ['num', '1.5', 'm', 'Clearance when passing a cyclist. Pass slowly and smoothly.', 'p.91'],
        ['list', ['Cyclists may reach 20–30 km/h and e-scooters up to 40 km/h: do not misjudge their speed when turning.', 'They swerve around sand, potholes and puddles. A cyclist turning his head left a few times may be about to move left.', 'Do not pass a group with oncoming traffic, on a blind bend or before a hill crest.', 'Use the horn only in an emergency: it can startle the rider.', 'Stay out of bike lanes and use your indicators in good time.', 'Before opening your door, check the side mirror for cyclists.']],
        ['table', [['Right arm out', 'Turning right'], ['Left arm out', 'Turning left'], ['Hand raised, arm square', 'Stopping']]],
        ['know', 'p.89', 'Cyclists already in a roundabout have priority, like any other vehicle.'],
        ['know', 'p.94', 'Cyclist rules include: no pedal cycles or e-bikes on roads with a limit over 60 km/h; no passengers on e-scooters; dismount on pedestrian crossings; under-12s must ride with someone aged 18 or over.']
      ]},
      { title: 'Trucks and buses', pages: '79–81, 95–97, 147', blocks: [
        ['fig', 'truckblind'],
        ['p', 'Trucks and buses accelerate slowly, need more room to stop and to turn, and have big blind spots: beside the driver’s left door, directly behind for some distance, and right in front. <strong>If you cannot see the driver in their mirror, they cannot see you.</strong>'],
        ['list', ['Keep a longer following distance and be patient.', 'Before a turn, a long vehicle may first move towards the opposite side. Do not overtake it on the inside when it signals to turn right.', 'When passing on a highway, hold the wheel firmly against the turbulence and, if possible, leave an extra lane between you.', 'Do not cut back in until you see the whole truck in your mirror. Overtaking a large truck takes about 25 seconds.']],
        ['law', 'Art. 66 · Executive By-Law', 'You <strong>must</strong> slow down or stop to let school buses and public buses stop for passengers. You must not block them or drive between them and the footpath.'],
        ['know', 'p.80', '45% of public bus accidents in Dubai happen as buses pull out of a lay-by or bus stop. Slow down and give way to them.'],
        ['p', 'When a school bus stops with its flashers and stop arm working, come to a full stop behind it, and in front of it on a two-way single carriageway. Never pass it.'],
        ['table', [['Not stopping for a school bus stop sign', 'AED 1,000 · 10 black points']]]
      ]},
      { title: 'Motorcycles', pages: '82–83', blocks: [
        ['p', 'Motorcycles are small, so their speed and distance are easy to misjudge, or to miss completely. Most crashes with motorcycles happen at <strong>intersections</strong>.'],
        ['list', ['A motorcycle is entitled to the whole lane. Never share a lane with one.', 'It can be hidden behind a taller vehicle when you turn at a T-junction or change lanes.', 'It may stop faster than a car: keep a bigger gap.', 'Do not pass too close: your turbulence can unsettle it. Never tailgate a motorcycle.']]
      ]},
      { title: 'Loads and trailers', pages: '97–98', blocks: [
        ['p', 'Never overload. The load includes passengers, cargo and equipment. Spread it evenly and tie it down; a cover or net keeps it secure.'],
        ['list', ['Avoid the fast lanes when towing and fit working brake lights on the trailer.', 'Leave more distance in front and allow extra room to overtake.', 'Use a lower gear on long downhill grades.', 'If the trailer sways, <strong>do not brake</strong> (except as a last resort): hold a steady speed or accelerate slightly until it settles.']],
        ['know', 'p.98', 'Raised suspension and oversize tyres make vehicles unstable, harder to brake and prone to rolling over.']
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e07', no: '07', title: 'Emergency vehicles, bus lanes & tram', pages: '81–86, 95, 99–105',
    blurb: 'How to give way to emergency vehicles, Dubai bus and taxi lanes, and tram rules.',
    parts: [
      { title: 'Giving way to emergency vehicles', pages: '81–86', blocks: [
        ['law', 'Art. 4 · Executive By-Law', 'You <strong>must</strong> immediately give way to emergency vehicles with a siren or flashing red and blue lights: keep to the right, slow down and stop if necessary. Military convoys also have priority.'],
        ['table', [['Highways', 'They use the left lane: move to the right. In congestion they may use the shoulder.'], ['Internal roads and intersections', 'They go between vehicles: move left or right.'], ['At a red light', 'They may cross after a brief stop. Move aside without crossing the red. Traffic on green must stop completely and wait.'], ['Roundabouts', 'Outside: do not enter. Inside: keep moving, exit, and move to the right lane as soon as you can.']]],
        ['list', ['<strong>Don’t</strong> use the road shoulder.', '<strong>Don’t</strong> follow emergency vehicles.', '<strong>Don’t</strong> cross a red signal to make way.', '<strong>Don’t</strong> use the pedestrian crossing area.']],
        ['table', [['Not giving way to emergency or convoy vehicles', 'AED 3,000 · 6 black points · 30 days confiscation']]]
      ]},
      { title: 'Bus and taxi lanes', pages: '95, 172', blocks: [
        ['p', 'Some Dubai roads have lanes only for Dubai-registered public buses and taxis. Police, ambulances and other emergency vehicles may use them too.'],
        ['signs', ['m-bus-lane']],
        ['p', 'They are on the far right, marked with <strong>solid yellow lines</strong> on both sides and "ONLY BUS TAXI" in Arabic and English. Blue signs mark where they begin and end.'],
        ['know', 'p.95', 'The eight areas: Al Khaleej Road, Khalid Bin Waleed Road, Al Ghubaiba Road, Al Mina Road, Naif Road, Mamzar Interchange (Al Ittihad Road), Mankhool Road and Jumeirah Lake Towers.'],
        ['table', [['Driving in a bus and taxi lane', 'AED 400']]]
      ]},
      { title: 'Dubai Tram and Metro', pages: '99–105', blocks: [
        ['law', 'Art. 13 · Tram regulation', 'All road users <strong>must</strong> give priority to the tram in the tram right of way. Only emergency vehicles, official escorts and army convoys are exempt. No one may obstruct a tram.'],
        ['signs', ['tram-only', 'w-tram']],
        ['list', ['Pedestrians may cross the tram line only at marked crossing points or designated areas.', '<strong>Tram box junction</strong>: a red surface across the road. Do not enter unless your exit is clear.', '<strong>Zig-zag lines</strong>: do not stop, park or change lanes there, except to give way at a crossing.', 'Trams have their own signals: take extra care where they cross the road.']],
        ['know', 'p.100', 'After an accident with a tram, stay at the scene. In a minor case, police will direct you to the tram depot for the initial report.'],
        ['table', [['Causing a death', 'Up to AED 30,000 and licence withdrawn for up to 1 year'], ['Causing injury', 'Up to AED 15,000 and licence suspended for up to 6 months'], ['Running a red (tram) light without an accident', 'Up to AED 5,000 and licence suspended for up to 3 months']]],
        ['know', 'p.105', 'Parking under the Metro viaducts is illegal and your vehicle may be towed.']
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e08', no: '08', title: 'Road signs', pages: '110–125',
    blurb: 'How signs are grouped, what the shapes mean, and the signs most likely to appear in the test.',
    parts: [
      { title: 'How signs work', pages: '110–111', blocks: [
        ['p', 'Signs give information in three ways: as a <strong>regulation</strong> you must obey, as a <strong>warning</strong>, or as a <strong>guide</strong>.'],
        ['law', 'Art. 1 · Executive By-Law', 'Every road user <strong>must</strong> respect the traffic rules, follow signs, signals and police instructions, and behave so as not to harm, endanger or block others.'],
        ['know', 'p.111', 'A <strong>police officer directing traffic</strong> must be obeyed, even over a sign or signal.'],
        ['table', [['Red ring', 'You must not (prohibitory)'], ['Blue disc', 'You must (mandatory)'], ['Red triangle', 'Warning: a hazard ahead'], ['Upside-down triangle', 'Give way'], ['Octagon', 'Stop'], ['Rectangle', 'Information or direction']]],
        ['signs', ['no-left', 'ahead-only', 'w-roundabout', 'giveway', 'stop', 'guide-green']]
      ]},
      { title: 'Regulatory signs', pages: '111–115', blocks: [
        ['p', 'Five groups: <strong>control</strong> (priority and direction), <strong>mandatory</strong>, <strong>prohibitory</strong>, <strong>parking control</strong> and <strong>freeway control</strong>. Breaking them is an offence.'],
        ['signs', ['stop', 'giveway', 'no-entry', 'speed-80', 'min-60', 'no-stopping', 'no-waiting']],
        ['trap', 'Speed signs: a <strong>red ring</strong> shows the maximum; a <strong>blue disc</strong> shows the minimum.'],
        ['trap', 'Parking: a blue disc with a <strong>red X</strong> means no stopping at all; a <strong>single red slash</strong> means no waiting or parking.'],
        ['list', ['Freeway rules (from the start sign): no non-motorised vehicles and no pedestrians on or near it.', 'No stopping or reversing on the roadway; no stopping, parking or driving on the shoulder, median or roadside.', 'No driving more than 30 km/h below the posted limit.', 'The end-of-freeway sign lifts these rules.']],
        ['know', 'p.114', 'Parking for People of Determination needs a permit on display. Without one you must not park there, even briefly.']
      ]},
      { title: 'Warning signs', pages: '116–121', blocks: [
        ['p', 'Warning signs alert you to hazards, some of them hidden. There are three groups: <strong>advance warning</strong> triangles, <strong>hazard markers</strong> (chevrons) and <strong>diagrammatic</strong> signs that show the lane layout ahead on high-speed roads.'],
        ['signs', ['w-signals', 'w-merge', 'w-dual-ends', 'w-narrows-left', 'w-children', 'w-animals']],
        ['law', 'Art. 39 · Executive By-Law', 'You <strong>must</strong> slow down when passing schools.'],
        ['know', 'p.120', 'Where animals may cross, slow down, leave space and never use your horn: it may frighten them into your path.']
      ]},
      { title: 'Guide and information signs', pages: '122–125, 155', blocks: [
        ['table', [['Blue', 'National routes, with the Emirates route emblem'], ['Green', 'Local Dubai routes, with the Dubai route emblem'], ['White', 'Local points, roads or destinations'], ['Brown', 'Tourist destinations, often with a symbol']]],
        ['signs', ['guide-blue', 'guide-green', 'guide-brown', 'trail-airport']],
        ['list', ['<strong>Trailblazing signs</strong> repeat a symbol, such as an aeroplane for the airport, along a route to reassure you.', 'A <strong>white exit panel</strong> on a direction sign means that lane is dropped and leaves the main carriageway.', '<strong>Count-down markers</strong> (three stripes, two, one) show 300, 200 and 100 m to the exit.', 'Lane signals: a green arrow means the lane is open; a red X means it is closed.']],
        ['p', 'Ready to drill them? Open the Signs tab: every sign has a flashcard.']
      ]}
    ]
  });
})();
