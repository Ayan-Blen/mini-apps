/* Pass Line — lessons, exits 01 to 04.
   Written from the RTA Light Motor Vehicle Handbook (10th edition). Page numbers refer to that handbook.
   Block types: p, list, steps, law, trap, know, num, fig, table, signs. */
(function () {
  var PL = window.PL = window.PL || {};
  PL.lessons = PL.lessons || [];

  PL.lessons.push({
    id: 'e01', no: '01', title: 'Licence & learning to drive', pages: '7–41',
    blurb: 'The steps to a licence, the five training stages, defensive driving and blind spots.',
    parts: [
      { title: 'The road to your licence', pages: '2, 9–10', blocks: [
        ['p', 'Getting a Dubai licence follows a fixed order. You cannot skip ahead: each step unlocks the next.'],
        ['steps', [
          ['Open a traffic file', 'You get a learner permit with an 8-digit traffic file number. The same number goes on your licence. Say now if you need a translator for the theory exam.'],
          ['Book the theory test', 'Book through your driving institute. Change or cancel at least 48 hours before, or you lose the fee.'],
          ['Pass the theory test', 'You need it before practical training starts. Arrive 30 minutes early. No personal belongings in the test room.'],
          ['Train with your instructor', 'Practical training runs in stages, with assessments along the way.'],
          ['Book the road test', 'Only after you pass the theory test, complete the minimum lessons and pass your driving assessment.'],
          ['Freeway lessons', 'After the on-road assessment: at least 4 lessons (2 hours) of freeway driving.'],
          ['Pass the road test', 'The examiner may check your identity, training record and theory test certificate.'],
          ['Keep learning', 'Real learning starts once you drive alone.']
        ]],
        ['law', 'Handbook p.9', 'While you are learning you <strong>must</strong> have a driving instructor beside you, not be under the influence of alcohol, wear a seat belt and carry your learning permit.'],
        ['know', 'rta.ae', 'The RTA Knowledge Test has <strong>40 questions</strong>. You need <strong>30 correct</strong> to pass. Light-vehicle learners must complete 8 hours of theory lectures first.'],
        ['trap', '"You can start practical lessons and take the theory test later." Wrong. The theory test comes first; passing it is what lets you start practical training.']
      ]},
      { title: 'Five training stages', pages: '15–17', blocks: [
        ['list', [
          '<strong>Stage 1 · Basic car controls</strong> in a yard or approved area.',
          '<strong>Stage 2 · Two-way streets</strong> at 40–60 km/h with light to medium traffic.',
          '<strong>Stage 3 · Multi-lane roads</strong> at 60–80 km/h with medium to heavy traffic and major intersections.',
          '<strong>Stage 4 · Special manoeuvres</strong> on the yard, driving solo.',
          '<strong>Stage 5 · Yard test, on-road assessment</strong>, then at least 4 lessons (2 hours) of freeway driving.'
        ]],
        ['num', '40', 'hours', 'Driving practice to aim for before the road test', 'p.17'],
        ['know', 'p.15', 'Drivers with <strong>less than 2 years</strong> of experience are involved in about <strong>one third</strong> of all crashes in Dubai. The first few months after the test are the most dangerous (p.7).'],
        ['know', 'p.17', 'Plenty of supervised hours before the licence can cut the crash risk in the first two years by as much as 40%.'],
        ['trap', 'Offering money, a gift or a favour to an instructor, assessor or examiner is <strong>bribery</strong>. The case goes to the Police (p.8).']
      ]},
      { title: 'Defensive driving', pages: '36–39', blocks: [
        ['p', 'Defensive driving is low-risk driving. You spot danger early enough to avoid it, even when conditions are bad or other people make mistakes. It assumes others will not always do what you expect.'],
        ['table', [['Concentration', 'Focus on driving 100% of the time.'], ['Observation', 'Scan in front, beside and behind you.'], ['Anticipation', 'Spot hazards early.'], ['Communication', 'Show your intentions: indicators, horn, brake lights, headlights, hazard lights, lane position.']]],
        ['num', '15–20', 'cars', 'How far ahead to look, so you have time to react', 'p.37'],
        ['know', 'p.38', 'A <strong>hazard</strong> is anything, moving or not, that can make you change direction, position or speed.'],
        ['list', ['<strong>See far and wide:</strong> keep filtering the scene for hazards.', '<strong>Anticipate:</strong> read other road users’ speed, direction and distance.', '<strong>Control your speed:</strong> slow down and cover the brake.', '<strong>Know your condition:</strong> if you are ill or sleepy your reactions slow.', '<strong>Stay calm</strong> so you can adjust to changes.']],
        ['know', 'p.41', 'Five skills make a safe driver: car control, visual scanning, thinking and responding, weighing up risks, and making decisions.']
      ]},
      { title: 'Blind spots and head checks', pages: '23, 40', blocks: [
        ['fig', 'blindspots'],
        ['p', 'Mirrors do not show everything. A <strong>head check</strong> is a quick look over your shoulder through the side windows to see what the mirrors miss.'],
        ['list', ['Move your head, not your shoulders, and do not swerve.', 'Take your eyes off the road ahead for <strong>no more than a second</strong>.', 'Do not head-check when the vehicles ahead are braking: keep watching them.', 'Head-check when reversing, changing lanes, merging and pulling out to overtake.']],
        ['know', 'p.23', 'The safety routine: check mirrors, head check, signal at least <strong>3 seconds</strong> before you move, and move only when it is safe.'],
        ['trap', '"Mirrors are enough before a lane change." Wrong. Mirrors leave blind spots; add a head check.']
      ]},
      { title: 'Visitors and licence rules', pages: '11–14', blocks: [
        ['p', 'To drive in Dubai on a visit you must be at least 18, hold a valid visit visa and a valid international driving licence accepted by the RTA. Some rental companies do not accept international licences.'],
        ['know', 'p.11', 'You <strong>cannot</strong> drive on an international driving licence if you are on a residence visa.'],
        ['know', 'p.12', 'Licences from a list of recognised countries (GCC, many European countries, the USA, Canada and others) can be exchanged for a UAE licence without training or a test. Others need lessons.'],
        ['know', 'p.13–14', 'A permanent licence on a residence visa lasts up to 10 years if you are 21 or older, and one year if younger. Renewing late costs AED 10 a month, up to AED 500. Expired for more than 10 years means a road test.']
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e02', no: '02', title: 'Speed, distance & seat belts', pages: '43–45, 67–68, 133',
    blurb: 'Speed and crash risk, Dubai speed limits, the two-second rule, seat belts and child seats.',
    parts: [
      { title: 'Speed and crash risk', pages: '43–44', blocks: [
        ['law', 'Art. 10.10 · Federal Traffic Law 21/1995', 'You <strong>must not</strong> exceed the maximum speed on a sign, and you must take the road, weather and vehicle conditions into account.'],
        ['p', 'Small speed increases matter. At <strong>65 km/h in a 60 zone</strong> you are twice as likely to have a serious crash. At <strong>70 km/h</strong> you are more than four times as likely.'],
        ['fig', 'stopping'],
        ['p', 'The faster you go, the longer it takes to stop. In good conditions an average car needs about <strong>33 m at 60 km/h</strong>, <strong>87 m at 100 km/h</strong> and <strong>130 m at 120 km/h</strong>. A larger vehicle needs even more.'],
        ['know', 'p.44', 'Modern cars hide the feeling of speed. Keep checking the speedometer.'],
        ['trap', '"The speed limit is the speed to drive at." Wrong. Drive at a speed that lets you slow down or stop easily and safely, which may be well below the limit.']
      ]},
      { title: 'Speed limits in Dubai', pages: '115, 133, 148, 155', blocks: [
        ['p', 'Unless a sign says otherwise, these limits apply in good conditions:'],
        ['table', [['Parking area or service road', '25 km/h'], ['Urban single carriageway', '40 km/h'], ['Urban dual carriageway', '60 or 80 km/h, as signed'], ['Rural roads', '100 km/h'], ['Freeways', '120 km/h for light vehicles, 80 km/h for heavy vehicles'], ['Freeway minimum, where signed', '60 km/h']]],
        ['signs', ['speed-80', 'min-60']],
        ['law', 'Art. 38 · Executive By-Law', 'You <strong>must not</strong> drive faster than the speed on the sign, in any situation, and you must be able to slow down and stop safely.'],
        ['law', 'Art. 40 · Executive By-Law', 'You <strong>must not</strong> drive below a set minimum speed, or so slowly that you block normal traffic.'],
        ['know', 'p.133, 155', 'A speed shown on a <strong>Variable Message Sign (VMS)</strong> overrules the posted limit on that road at that time.'],
        ['num', '30', 'km/h', 'On a freeway, never drive more than 30 km/h below the posted limit (except in an emergency)', 'p.115']
      ]},
      { title: 'Following distance', pages: '48, 67–68, 72', blocks: [
        ['law', 'Art. 50 · Executive By-Law', 'You <strong>must</strong> leave enough distance to the vehicle in front to stop if it suddenly slows down.'],
        ['fig', 'twosec'],
        ['steps', [['Pick a marker', 'A signpost or tree ahead.'], ['Start counting', 'When the vehicle in front passes it, count the seconds until you pass it too.'], ['Check', 'If you reach the marker before you finish two seconds, you are too close.']]],
        ['num', '2', 'sec', 'Minimum gap in good road and weather conditions', 'p.67'],
        ['list', ['Leave <strong>more than 2 seconds</strong> when visibility is poor (at night), when the road is wet or slippery, when you carry a heavy load, and on unmade roads or at road works.', 'In rain, stay at least <strong>4 seconds</strong> behind (p.48).', 'Role-model drivers keep at least <strong>4 seconds</strong> in normal traffic (p.72).']],
        ['know', 'p.68', '<strong>Tailgating</strong> (driving too close) is extremely dangerous and makes the driver in front nervous. They may brake or swerve without warning.'],
        ['trap', '"Two seconds is always enough." Wrong. Two seconds is the minimum in good conditions.']
      ]},
      { title: 'Seat belts and child seats', pages: '44–45, 171', blocks: [
        ['law', 'Art. 33 · Executive By-Law', 'The driver and the person next to the driver <strong>must</strong> wear a seat belt.'],
        ['list', ['The belt sits on bone: across the pelvis, chest and shoulders. The sash must not touch your neck; the lap part goes across the hips.', 'It must be firmly adjusted, not twisted, and hold only one person.', 'Put it on as soon as you sit down, even for a short trip. Pregnant women wear one too.']],
        ['know', 'p.45', 'Airbags do <strong>not</strong> replace seat belts. With only an airbag you can still be thrown out of the car.'],
        ['list', ['Babies ride in a <strong>rear-facing</strong> seat: it spreads crash forces across the back, neck and head.', 'When a toddler outgrows it, switch to a <strong>forward-facing</strong> seat with a harness, then a <strong>booster</strong> seat.', 'All children ride in the <strong>back seat until 10 years old</strong>.']],
        ['table', [['Driver without a seat belt', 'AED 400 · 4 black points'], ['Child under 10 in a front seat', 'AED 400'], ['No child seat for a child under 4', 'AED 400']]]
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e03', no: '03', title: 'Driver condition & behaviour', pages: '46, 54–55, 69–72',
    blurb: 'Alcohol and medicine, tiredness, anger and attitude, phones and distractions.',
    parts: [
      { title: 'Alcohol, drugs and medicine', pages: '46, 71, 167', blocks: [
        ['law', 'Art. 10.6 · Federal Traffic Law 21/1995', 'Drivers <strong>must not</strong> be under the effect of alcohol or drugs.'],
        ['p', 'Alcohol and drugs make it harder to judge risk, distance and speed. Some medicines from a doctor or pharmacy can stop you driving safely too: ask whether yours is safe for driving.'],
        ['know', 'p.71', 'Dubai has <strong>zero tolerance</strong> for drink driving. You risk a fine, jail, losing your licence and having your vehicle impounded.'],
        ['table', [['Driving under the influence of alcohol', 'Fine decided by court · 23 black points · 60 days confiscation'], ['Driving under the influence of narcotics', 'Fine decided by court · 24 black points · 60 days confiscation']]],
        ['p', 'Plan ahead: get a lift from someone who has not been drinking, or take a taxi.']
      ]},
      { title: 'Tiredness', pages: '54', blocks: [
        ['law', 'Art. 10.7 · Federal Traffic Law 21/1995', 'You <strong>must not</strong> drive when tired, as you may lose control of the car.'],
        ['p', 'Stop and sleep if you notice any of these:'],
        ['list', ['Constant yawning.', 'Drifting across the lane.', 'Eyes closing or vision going fuzzy.', 'Trouble keeping your head up.', 'Speed creeping up and down without meaning to.', 'Not remembering the last few kilometres.', 'Day-dreaming.']],
        ['list', ['Sleep well before a long trip and share the driving.', 'Plan to rest overnight and take regular breaks.', 'Do not start a trip after a long day’s work.']]
      ]},
      { title: 'Anger and attitude', pages: '55, 70–72', blocks: [
        ['p', 'Most dangerous violations, like jumping red lights, tailgating, speeding and weaving without signalling, come from <strong>attitude</strong>, not lack of skill.'],
        ['list', ['Driving too fast for the situation.', 'Tailgating.', 'Flashing lights or honking to intimidate.', 'Cutting in or jumping the queue.', 'Changing lanes without signalling.', '<strong>Driving slowly in the fast lane</strong>: as dangerous as speeding. Use the slow lane; use the fast lane only to overtake.', 'Ignoring give way and stop signs, or pedestrians.', 'Blocking drivers who are signalling to change lanes.']],
        ['list', ['If you make a mistake, show that you know it.', 'Keep calm and keep your distance.', 'Drive cooperatively; treat others as you want to be treated.', 'If others make mistakes, do not retaliate. Sometimes give way even when you have priority, to avoid conflict.']],
        ['trap', '"Driving slowly in the fast lane is the safe choice." Wrong. The handbook calls it as dangerous as over-speeding (p.71).']
      ]},
      { title: 'Phones and distractions', pages: '69, 169', blocks: [
        ['num', '4×', 'risk', 'Drivers using mobile phones are four times more likely to crash. Hands-free kits do not make drivers safer.', 'p.69'],
        ['list', ['Straddling lanes or veering across the road.', 'Speeding up and slowing down for no reason.', 'Not keeping a safe distance.', 'Misjudging gaps in traffic.']],
        ['p', 'Use the phone only when parked. Let a passenger answer, or let calls go to voicemail. Set the navigation, radio and air-conditioning before you leave, and avoid complex or emotional conversations.'],
        ['table', [['Handheld phone while driving', 'AED 800 · 4 black points']]]
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e04', no: '04', title: 'Weather, night & floods', pages: '47–57',
    blurb: 'Sun glare and rain, aquaplaning, fog, night driving and bends, floods and sand.',
    parts: [
      { title: 'Sun glare and rain', pages: '47', blocks: [
        ['p', 'Driving into the sun at sunrise or sunset makes the road hard to see. Slow down, wear sunglasses and use the sun visor.'],
        ['p', 'The <strong>first rain after a dry spell</strong> is the most slippery: oil and dirt come to the surface until more rain washes them away. Slow down, especially in the first minutes, and keep your distance.'],
        ['law', 'Art. 63 · Federal Traffic Law 21/1995', 'You <strong>must</strong> use your lights during the day when visibility is poor. In heavy rain, turn on your headlights.'],
        ['p', 'If the rain is very heavy, pull off the road and wait for it to stop.']
      ]},
      { title: 'Aquaplaning', pages: '48', blocks: [
        ['know', 'p.48', '<strong>Aquaplaning</strong>: too much water or too much speed, and the tyres ride on top of the water like water skis. Steering stops responding. It depends on speed, tyre pressure, tyre condition and water depth.'],
        ['num', '80', 'km/h', 'Keep below this in heavy rain to avoid aquaplaning', 'p.48'],
        ['list', ['Drive in the tracks of the car in front, at least 4 seconds back.', 'Use the middle lanes if you can: water gathers in the outside lanes first.']],
        ['steps', [['Mirrors', 'Check what is behind you.'], ['Hazard lights', 'Warn the drivers around you.'], ['Hold steady', 'Grip the wheel firmly. Do not brake or accelerate.'], ['Ease off', 'Release the accelerator gradually.'], ['Back in control', 'Then brake or accelerate gently, and check your mirrors.']]],
        ['know', 'p.48', 'Tyre grooves channel water away; bald tyres cannot. Roads stay slippery after the rain stops.']
      ]},
      { title: 'Fog', pages: '49–50', blocks: [
        ['p', 'Fog is a cloud at ground level, often patchy. In the UAE it usually comes in the early morning when the season changes, at the start or end of summer.'],
        ['list', ['Drive slower than usual with your full lighting system on.', 'Use <strong>low beam</strong>, plus fog lights if you have them.', 'Do not pass, change lanes or cross traffic unless you must.', 'Follow the <strong>right edge</strong> of the road, not the centre line.', 'Increase your following distance.', 'Cut distractions; watch for electronic warning signs.', 'Keep windows and mirrors clean; use the defroster and wipers.', 'If it is too dense, pull completely off the road, away from traffic, with hazard lights on.']],
        ['trap', '"Use high beam to see further in fog." Wrong. High beam reflects off the water droplets and makes it harder to see.'],
        ['list', ['<strong>Don’t</strong> stop in the middle of the road: you could start a chain collision.', '<strong>Don’t</strong> make sudden stops.', '<strong>Don’t</strong> speed up when the fog seems to clear; it may come back.', '<strong>Don’t</strong> speed up to pass a slow car or to escape a tailgater.']]
      ]},
      { title: 'Night driving and bends', pages: '51–53', blocks: [
        ['law', 'Art. 63 · Executive By-Law', 'You <strong>must</strong> use your lights, front and rear, from sunset to sunrise, and during the day when the view is unclear.'],
        ['p', 'Crash risk is higher at night. People in dark clothing, cyclists and motorcyclists are hard to see. Keep your speed so you can stop within the distance you can see.'],
        ['law', 'Art. 65 · Executive By-Law', 'High beam <strong>only</strong> on highways without overhead lighting, when needed to see ahead. Never when a vehicle is coming the other way.'],
        ['list', ['Dip to low beam when another vehicle comes into sight, and when you come up behind one.', 'If a car with high beam comes towards you, look to the right side of the road and keep to the right of your lane.', 'If you are dazzled, slow down and pull over until you can see.']],
        ['steps', [['Before the bend', 'Reduce speed. Hard braking in the bend can lock the wheels.'], ['In the bend', 'Hold a safe, steady speed.'], ['Leaving', 'Accelerate only once the wheels are straight and the road ahead is clear.']]]
      ]},
      { title: 'Floods and sand', pages: '56–57', blocks: [
        ['p', 'Avoid driving through floods if you can: you cannot see how deep the water is, or what is under it.'],
        ['num', '50%', 'tyre', 'In a saloon car, do not drive through water deeper than half the height of the tyre', 'p.56'],
        ['list', ['Never drive through fast-moving water, even if it is shallow: it can sweep the car away.', 'Use a low gear, drive slowly with smooth acceleration, and keep the engine revving so water stays out of the exhaust.', 'Do not splash other drivers or pedestrians.']],
        ['p', 'Sand on the road cuts grip and hides the road edge. Dust from oncoming cars can hide hazards. Slow down and keep a safe distance.'],
        ['know', 'p.57', 'In congested traffic, choose your lane early, check blind spots and let merging drivers in one vehicle at a time.']
      ]}
    ]
  });
})();
