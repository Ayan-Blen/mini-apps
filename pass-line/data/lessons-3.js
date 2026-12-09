/* Pass Line — lessons, exits 09 to 12. Source: RTA Light Motor Vehicle Handbook, 10th edition. */
(function () {
  var PL = window.PL = window.PL || {};
  PL.lessons = PL.lessons || [];

  PL.lessons.push({
    id: 'e09', no: '09', title: 'Markings & traffic lights', pages: '103–109, 126–134',
    blurb: 'Lines on the road, stop and give way lines, box junctions, traffic lights, signals and the horn.',
    parts: [
      { title: 'Lines you must not cross', pages: '126, 130', blocks: [
        ['p', 'Markings are white or yellow, and come in three kinds: <strong>regulatory</strong> (must be obeyed), <strong>warning</strong> and <strong>guidance</strong>.'],
        ['law', 'Art. 58 · Executive By-Law', 'You <strong>must not</strong> cross a single solid line that divides traffic, to overtake or to turn, except in an emergency.'],
        ['signs', ['m-solid', 'm-double-yellow', 'm-solid-broken']],
        ['list', ['Always keep to the right of solid lines.', '<strong>Double solid yellow</strong>: never cross. Used where it is especially dangerous, such as blind bends.', '<strong>Solid on one side, broken on the other</strong>: you may cross to overtake or to enter or leave the road only if the <strong>broken line is on your side</strong>.']]
      ]},
      { title: 'Broken lines and lane arrows', pages: '129–130', blocks: [
        ['signs', ['m-broken-yellow', 'm-broken-white', 'm-arrows']],
        ['list', ['<strong>Broken yellow</strong> down the middle: an undivided two-way road. Keep right; cross only when the road ahead is clear and safe.', 'Some UAE two-way roads use <strong>broken white</strong> centre lines. Treat them exactly like broken yellow.', '<strong>Broken white</strong> between lanes: traffic going the same way. Stay inside one lane.', '<strong>Longer broken white lines</strong> mark places where changing lanes is not permitted, such as before an intersection or pedestrian crossing.', '<strong>Lane arrows</strong>: traffic in that lane must go in the direction shown.']]
      ]},
      { title: 'Stop lines, give way lines, crossings and boxes', pages: '103–104, 127–128', blocks: [
        ['signs', ['m-stop-line', 'm-giveway-line', 'm-zebra', 'm-box']],
        ['list', ['<strong>Stop line</strong> with a stop sign: come to a complete stop before it. With traffic signals: do not cross it unless the light is green.', '<strong>Give way line</strong> (broken, across your lane): give way to vehicles and pedestrians crossing your path; stop only if needed.', '<strong>Pedestrian crossing</strong>: give way to people on it.', '<strong>Box junction</strong> (yellow criss-cross): do not block it. Do not enter unless your exit is clear.']],
        ['law', 'Art. 35 · Executive By-Law', 'At a crossing with signals or a police officer, stop before it if you are not allowed to pass, and when you may go, wait until it is clear. Where there are no signals or police, you <strong>must</strong> slow down and give way to pedestrians.'],
        ['signs', ['m-rumble', 'm-hump']],
        ['know', 'p.128', '<strong>Rumble strips</strong> warn of a hazard ahead, such as a roundabout or crossing: you see, hear and feel them. <strong>Speed hump</strong> markings are broken yellow lines or triangles across the road; pedestrians may cross there.'],
        ['table', [['Stopping on a yellow box', 'AED 500'], ['Stopping on a pedestrian crossing', 'AED 500']]]
      ]},
      { title: 'Traffic lights', pages: '130–134, 169', blocks: [
        ['p', 'A <strong>red</strong> light means stop: do not enter the intersection.'],
        ['know', 'p.131', 'In Dubai, a <strong>green light blinks a few times</strong> before it turns yellow, then red. A blinking green does not oblige you to stop: depending on your speed and distance, decide whether to stop or go. If you stop, avoid stopping suddenly; if you go, do not cross on red or block the junction.'],
        ['list', ['When your light turns green, check that traffic from other directions has stopped. Someone may run the red.', 'A <strong>red arrow</strong> in your direction: stop. A <strong>green arrow</strong>: go if it is safe and there is space on the other side.', 'Some large roundabouts have <strong>flashing yellow</strong> signals: danger, take particular care.', 'A <strong>flashing yellow</strong> at a pedestrian crossing: proceed with caution and watch for pedestrians.']],
        ['law', 'Art. 6 · Federal Traffic Law 21/1995', 'If there is no police officer or sign, vehicles on the <strong>main road</strong> have priority. At a roundabout, priority goes to whoever comes from the <strong>left</strong>.'],
        ['table', [['Jumping a red light (light vehicle)', 'AED 1,000 · 12 black points · 30 days confiscation']]]
      ]},
      { title: 'Signals, brake lights and the horn', pages: '106–109, 171', blocks: [
        ['law', 'Art. 59 · Executive By-Law', 'You <strong>must</strong> clearly show you are changing direction with your indicators: leaving or entering traffic, changing lanes, turning, making a U-turn or reversing.'],
        ['list', ['Check that it is safe first, then indicate at the right time and place.', 'Turn the indicator off after the turn: it may not cancel itself.', 'Indicate even when you think no one is around.', 'Brake early and gradually so the driver behind has plenty of warning.']],
        ['know', 'p.109', 'Use the horn only to warn others of your approach or position. Not near hospitals, schools or places of worship, and not in a local area between <strong>12 am and 6 am</strong>.'],
        ['table', [['Not using indicators when changing direction', 'AED 400']]]
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e10', no: '10', title: 'Priority, turns & roundabouts', pages: '130–142',
    blurb: 'Who goes first, pedestrians at turns, left and right turns, open and closed U-turns, roundabouts.',
    parts: [
      { title: 'Who goes first', pages: '130–139', blocks: [
        ['law', 'Art. 36 · Executive By-Law', 'Where no signs or police control traffic, give way to the vehicle coming from your <strong>left</strong> if the roads are equal, and to vehicles on the <strong>main road</strong> when you are coming from a minor one.'],
        ['list', ['At a <strong>T-intersection</strong> with no signals, the road that ends gives way to traffic on the road that continues.', 'Pulling out from parking or through a gap in the central divider: give way to all vehicles on the road you are joining. Join only if no one has to slow down for you.', 'When changing lanes, give way to vehicles already in that lane.']],
        ['trap', 'Never force your way in. <strong>Safety is more important than priority</strong> (p.132).']
      ]},
      { title: 'Pedestrians when you turn', pages: '133–134', blocks: [
        ['law', 'Art. 36 · Executive By-Law', 'When you turn left or right at an intersection, you <strong>must</strong> give way to pedestrians crossing the road you are turning into. Also give way to pedestrians on a footpath you turn across, and on a crossing in a slip lane.'],
        ['know', 'p.133', 'Some pedestrians in Dubai look the wrong way before crossing, because traffic in their home country comes from the other side.'],
        ['fig', 'q3ped'],
        ['know', 'p.165', 'In the handbook’s sample question, vehicle A turning left should enter the intersection slowly and give way to the pedestrian.']
      ]},
      { title: 'Left and right turns', pages: '135–137', blocks: [
        ['p', 'Decide early which lane you need, confirm it is safe all round and indicate. Look for a safe gap; do not force your way in.'],
        ['list', ['<strong>Left turn, single-lane road, no lights:</strong> approach close to the centre of the road. Turn just left of the centre of the intersection when it is clear.', 'With a stop or give way sign, give way to vehicles in, entering or coming towards you, except a vehicle turning right through a slip lane, or an oncoming vehicle turning left that faces a stop or give way sign too.', 'Oncoming cars turning left can hide traffic behind them: make sure the road is clear.']],
        ['table', [['Turning soon right after the turn', 'Use the right-hand turning lane, into the right lane'], ['Turning soon left after the turn', 'Use the left-hand turning lane, into the left lane'], ['Going straight on after the turn', 'Either turning lane, into the matching lane']]],
        ['list', ['<strong>Right turn:</strong> keep to the right of your lane and watch for cyclists on your right going straight. Use the slip lane where there is one.', 'Turning <strong>from</strong> a one-way road: start from the side you are turning to. Turning <strong>into</strong> a one-way road: turn into the nearest lane.', 'If road arrows show how to turn, you must follow them.']]
      ]},
      { title: 'U-turns', pages: '138–139', blocks: [
        ['p', 'At a U-turn you face either traffic signals or a stop sign with a solid line. At a stop sign, stop and give way to vehicles and pedestrians already on the road you are turning into.'],
        ['list', ['Signal for a reasonable time and move into the turning lane early.', 'Stop before the stop line with a clear view both ways.', 'With no central divider, make the U-turn from the right side of the road and watch for traffic behind you.']],
        ['table', [['Open U-turn', 'Opposite another road. Usually three lanes. Turn from the left lane next to the divider into the right-hand lane. Right-turning traffic from the road opposite should give way to you.'], ['Closed U-turn', 'No road opposite. Usually two lanes. Turn from the right side of the turning lane into the right lane, so a vehicle on your left can use the centre or left lane.']]],
        ['trap', 'You <strong>must not</strong> U-turn over solid lines, at a No U-turn sign, or at a No Left Turn sign unless a U-turn Permitted sign is shown.'],
        ['signs', ['no-uturn', 'w-uturn']]
      ]},
      { title: 'Two-lane roundabouts', pages: '130, 140–141', blocks: [
        ['p', 'Pick your lane <mark>before</mark> you enter, then stay in it all the way round. Traffic travels anticlockwise, always to the right of the central island as you enter.'],
        ['fig', 'roundabout2'],
        ['law', 'Art. 6 · Federal Traffic Law 21/1995', 'At a roundabout, priority goes to vehicles coming from your <strong>left</strong>. Give way to all vehicles already in it, and enter only when it is safe.'],
        ['steps', [['Turning right', 'Right lane in, right lane out. Signal right on the approach and keep it on until you leave.'], ['Going straight', 'Choose the lane for your next move: right lane if you turn right soon after, otherwise either lane. Signal right after you pass the first exit.'], ['Turning left or U-turn', 'Left lane in (or as the road arrows show), keep to it, and signal right after you pass the second exit. Check your right as you leave.']]],
        ['trap', '"Signal left to turn left at a roundabout." Wrong. You signal <strong>right</strong> to leave, once you pass the exit before yours.']
      ]},
      { title: 'Three-lane roundabouts', pages: '142', blocks: [
        ['steps', [['Turning right', 'Exactly as on a two-lane roundabout: right lane in and out, signal right from the approach.'], ['Going straight', 'Right lane or centre lane, never the left lane. Signal right after passing the first exit.'], ['Turning left', 'Left lane, as the signs and markings direct. Signal right after passing the second exit. You may cross two lanes as you leave: check for vehicles on your right.']]],
        ['know', 'p.82', 'If an emergency vehicle approaches and you are inside a roundabout, keep moving, exit and move right. If you are outside, do not enter.']
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e11', no: '11', title: 'Lanes, overtaking & freeways', pages: '73–74, 106–107, 143–150',
    blurb: 'Planning, changing lanes, overtaking rules, merging and slip roads, freeways and interchanges.',
    parts: [
      { title: 'Planning and changing lanes', pages: '106–107, 143–144', blocks: [
        ['p', 'Know your route before you set off. Watch for direction signs early, move into the right lane as soon as you can, and choose positions that need the fewest lane changes.'],
        ['steps', [['Mirrors', 'Check the vehicles ahead, behind and beside you.'], ['Signal', 'Early enough to warn others.'], ['Mirrors again', 'Then a head check over your shoulder, taking your eyes off the road for no more than a second.'], ['Move', 'Control your speed and steer smoothly and gradually.'], ['Finish', 'Check your mirrors again and cancel the indicator.']]],
        ['list', ['If the driver in front signals to change lanes at the same time, wait until they finish.', 'Whenever you change lanes, you <strong>must</strong> give way to vehicles already in that lane.', 'In slow, heavy traffic, signal only once you are sure there is space.']]
      ]},
      { title: 'Overtaking', pages: '143–147', blocks: [
        ['law', 'Art. 10.5 · Federal Traffic Law 21/1995', 'Overtake vehicles going your way <strong>only on the left</strong>.'],
        ['law', 'Art. 10.2 · Federal Traffic Law 21/1995', 'Before overtaking, make sure you can see enough clear road ahead, and use your indicators.'],
        ['law', 'Art. 54 · Executive By-Law', 'When someone overtakes you, you <strong>must</strong> slow down and keep to the right.'],
        ['law', 'Art. 55 · Executive By-Law', 'No overtaking: where the road is not clearly visible; when oncoming traffic makes it unsafe; at intersections and roundabouts; when vehicles have stopped for an obstruction or a stop sign; on curves, hill crests and slippery roads; next to pedestrian crossings; at solid lines; where signs forbid it.'],
        ['list', ['Ask first: do I need to? Is it legal? Will it make others change speed or position?', 'Stay at least 2 seconds behind the vehicle before pulling out, then use your left indicator.', 'Move back only when you can see <strong>both headlights</strong> of the overtaken vehicle in your mirror, with a 2 to 4 second gap; signal right.', 'If the vehicle ahead is in the left lane, wait for it to move back right, then overtake on the left.']],
        ['table', [['Overtaking from the hard shoulder', 'AED 1,000 · 6 black points'], ['Overtaking in a prohibited place', 'AED 600'], ['Overtaking the wrong way', 'AED 600']]]
      ]},
      { title: 'Merging and slip roads', pages: '73–74', blocks: [
        ['list', ['<strong>Joining:</strong> signal, use the length of the slip road to build up to the speed of the main road, check mirrors and blind spot, then merge smoothly.', 'Do not drive to the end of the slip road and then merge from a crawl. If it is not safe, stop at the <strong>start</strong> of the slip road.', '<strong>Leaving:</strong> signal, enter the slip road at its beginning and slow down inside it, not on the main road.', 'Never cut in at the end of the slip road or drive over the chevron markings.']],
        ['signs', ['m-chevrons']],
        ['trap', 'Missed your exit? <strong>Never reverse</strong>. Carry on to the next exit.']
      ]},
      { title: 'Freeways', pages: '115, 148–150', blocks: [
        ['list', ['In light traffic, drive in the <strong>far right lane</strong> unless overtaking. In heavier traffic you may use the centre lane.', 'Use the <strong>left lane only to overtake</strong>, then return to the centre lane.', 'You must not overtake on the hard shoulder.', 'Some drivers go far above the limit: check your mirrors constantly.']],
        ['list', ['<strong>Entering:</strong> signal early, match the freeway speed and time your merge so no one has to change path or speed.', '<strong>Leaving:</strong> be in the right lane well before the exit, signal, then slow down on the ramp to the limit of the road you are joining.', 'Exit numbers on Emirates routes roughly match the kilometres from the start of the route.']],
        ['know', 'p.148', 'Except in an emergency, on a freeway you should not stop or reverse, walk, use a non-motorised vehicle, or stop or drive on the shoulder. If you must stop, move to the edge and put hazard lights on.'],
        ['p', 'At <strong>interchanges</strong>, plan with a map, follow the overhead signs, signal early and watch for vehicles crossing your path to enter or exit.']
      ]}
    ]
  });

  PL.lessons.push({
    id: 'e12', no: '12', title: 'Crashes, parking, Salik & fines', pages: '151–173',
    blurb: 'What to do after a collision, where you may park, paid parking, Salik tolls and the black point system.',
    parts: [
      { title: 'After a collision', pages: '151–152, 170', blocks: [
        ['law', 'Traffic Law 21/1995', 'If you are in a collision, whatever its size or whose fault, you <strong>must</strong> stop and notify the Police <strong>within six hours</strong>, and help the victims.'],
        ['steps', [
          ['Make the scene safe', 'Stop in the safest place. If the car can still be driven, move it off the live lanes: in Dubai you can be fined for not moving it. Turn on hazard lights.'],
          ['Get out carefully', 'Use the doors away from traffic and wear a high-visibility jacket if you have one. Stand behind a barrier if possible, never in front of or right behind your car.'],
          ['Check for injuries', 'Give first aid only if you are qualified. Do not move injured people and never remove a motorcyclist’s helmet. Keep people in shock warm and talk to them; no food, drink or smoking.'],
          ['Call 999', 'Ask for the Police, and an ambulance if anyone is hurt. Give LINE: Location, Incident, Number injured, Extent of injuries.'],
          ['Wait calmly', 'Have your licence, registration and Emirates ID or passport ready. Do not argue or blame.']
        ]],
        ['list', ['In a minor accident with no injuries, the Police may tell you to report it at a station or through the Dubai Police app.', 'Photograph the damage, not the people. Share images only with the Police, never on social media.', 'If the other driver leaves, note the plate number for the Police.']],
        ['table', [['Pink report', 'Driver at fault'], ['Green report', 'Driver not at fault'], ['White report', 'Neither party accused, or the other party unknown']]],
        ['know', 'p.152', 'No repairs may be done without the Police report.'],
        ['table', [['Stopping to look at an accident (rubbernecking)', 'AED 1,000 · 30 days confiscation'], ['Not stopping after a minor accident (light vehicle)', 'AED 500 · 8 black points · 7 days']]]
      ]},
      { title: 'Where you may not park', pages: '156–157', blocks: [
        ['law', 'Art. 49 · Executive By-Law', 'You <strong>must not</strong> park: where parking is not permitted; at pedestrian crossings, on footpaths, bridges, viaducts or in tunnels; near curves, hill crests or solid centre lines; where you hide signals, signs or markings; in front of entrances to houses, car parks, petrol stations, hospitals, emergency, fire and police stations, military areas and schools; where you block parked vehicles; within <strong>15 m of an intersection</strong> or in front of public transport stations.'],
        ['law', 'Art. 9 · Executive By-Law', 'You <strong>must not</strong> cause a hazard by opening a door, or by leaving one open.'],
        ['num', '15', 'm', 'No parking within this distance of an intersection', 'p.156'],
        ['table', [['Parking in a space for People of Determination, or in front of a fire hydrant', 'AED 1,000 · 6 black points'], ['Parking on the pavement', 'AED 400'], ['Parking behind cars and blocking them', 'AED 500']]]
      ]},
      { title: 'How to park', pages: '157', blocks: [
        ['list', ['<strong>Parallel parking</strong> is the default: inside the bay, close to the kerb, facing the direction of travel.', 'In an unmarked space, look for at least <strong>one and a half times</strong> your car’s length, and leave about 1 m in front and behind.', '<strong>90° bays:</strong> drive in or reverse in. Reversing in gives a better view when you leave.', '<strong>60° bays:</strong> drive in forwards and reverse out.', 'Give way to pedestrians and vehicles, and head-check both sides when reversing out.']],
        ['know', 'p.158–161', 'Paid parking zones are signed at the entrance with the hours payment applies. You can pay by SMS, Nol card (not the red Nol card at meters), seasonal card or the RTA parking app. Orange machines print a ticket to display; blue machines do not.']
      ]},
      { title: 'Salik tolls', pages: '153–155', blocks: [
        ['p', 'Salik is Dubai’s electronic toll. There are no booths: a tag on your windscreen is read as you pass a toll gate, and the toll comes out of your prepaid account.'],
        ['list', ['A new account costs AED 100 per vehicle: AED 50 for the tag and AED 50 of credit.', 'A tag belongs to one vehicle. Never move it to another car; remove and deactivate it when you sell.', 'Keeping the account topped up is your responsibility.']],
        ['table', [['Insufficient balance', 'AED 50'], ['Unregistered vehicle, first trip', 'AED 100'], ['Second trip', 'AED 200'], ['Third and later trips', 'AED 400'], ['Yearly maximum', 'AED 10,000. Disputes within 120 days.']]],
        ['know', 'p.153', 'Figures as printed in the handbook. Salik gates and charges change over time.']
      ]},
      { title: 'Fines and black points', pages: '167–173', blocks: [
        ['p', 'Every violation brings a penalty: a fine, black points, and sometimes vehicle confiscation or licence suspension. For some serious violations, the court decides.'],
        ['table', [
          ['Driving that endangers lives', 'AED 2,000 · 23 points · 60 days'],
          ['Exceeding the limit by more than 80 km/h', 'AED 3,000 · 23 points · 60 days'],
          ['by more than 60 km/h', 'AED 2,000 · 12 points · 30 days'],
          ['by up to 60 km/h', 'AED 1,500 · 6 points · 15 days'],
          ['by up to 50 / 40 / 30 / 20 km/h', 'AED 1,000 / 700 / 600 / 300'],
          ['Jumping a red light', 'AED 1,000 · 12 points · 30 days'],
          ['Not giving way to emergency vehicles', 'AED 3,000 · 6 points'],
          ['Driving against traffic', 'AED 600 · 4 points · 7 days'],
          ['Handheld phone', 'AED 800 · 4 points'],
          ['Not leaving a safe distance', 'AED 400 · 4 points'],
          ['Sudden swerving', 'AED 1,000 · 4 points'],
          ['Littering from a vehicle', 'AED 1,000 · 6 points'],
          ['Not giving way to pedestrians on a crossing', 'AED 500 · 6 points'],
          ['Driving below the minimum speed', 'AED 400'],
          ['Driving at night or in fog without lights', 'AED 500 · 4 points']
        ]],
        ['know', 'p.173', 'If you reach the maximum black points, your licence is suspended for one year. Failing to hand it over is fined AED 1,000, 2,000 and 3,000 for the first, second and third time.'],
        ['know', 'p.167', 'Figures as printed in the handbook (10th edition). Check rta.ae for current fines before relying on them.']
      ]}
    ]
  });
})();
