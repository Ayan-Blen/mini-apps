/* Pass Line — road signs and markings.
   Every sign is drawn here from the standard UAE shapes (no images copied from the handbook).
   Meanings and page numbers follow the RTA Light Motor Vehicle Handbook, 10th edition. */
(function () {
  var PL = window.PL = window.PL || {};
  var R = '#C4122F', B = '#0A4FA3', G = '#00704A', K = '#1B1C19', W = '#FFFFFF', Y = '#F2B500', BR = '#6B3E1B';

  function svg(body, vb) { return '<svg viewBox="' + (vb || '0 0 100 100') + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + body + '</svg>'; }
  function g(tr, inner) { return '<g transform="' + tr + '">' + inner + '</g>'; }
  function txt(x, y, s, size, fill, fam, w) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + (fam || "'Barlow Condensed',Arial Narrow,sans-serif") + '" font-weight="' + (w || 700) + '" font-size="' + size + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  var AR = 'Tahoma,Arial,sans-serif';

  /* ---------- sign bodies ---------- */
  function ring(inner, slash) { return '<circle cx="50" cy="50" r="44" fill="' + W + '" stroke="' + R + '" stroke-width="10"/>' + (inner || '') + (slash ? '<line x1="21" y1="21" x2="79" y2="79" stroke="' + R + '" stroke-width="9"/>' : ''); }
  function disc(inner) { return '<circle cx="50" cy="50" r="47" fill="' + B + '" stroke="' + W + '" stroke-width="3"/>' + (inner || ''); }
  function tri(inner, fill) { return '<polygon points="50,7 95,87 5,87" fill="' + (fill || W) + '" stroke="' + R + '" stroke-width="9" stroke-linejoin="round"/>' + (inner || ''); }
  function plate(color, inner, x, y, w, h) {
    x = x == null ? 8 : x; y = y == null ? 8 : y; w = w || 84; h = h || 84;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + color + '"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="4" fill="none" stroke="' + W + '" stroke-width="2.5"/>' + (inner || '');
  }
  function road(inner) { return '<rect x="2" y="2" width="96" height="96" rx="6" fill="#2A2B27"/>' + (inner || ''); }

  /* ---------- pictograms (drawn in a local box, placed with g()) ---------- */
  function car(c, bg) { c = c || K; bg = bg || W; return '<path d="M3 13C3 11 4 10 6 9.5L10 4.5C11 3.4 12.5 3 14 3H28C30 3 31.5 3.6 32.6 4.8L36.5 9C39.5 9.5 42 10.5 42 13V16H3Z" fill="' + c + '"/><path d="M12.4 5.2H20V9H8.8Z M22 5.2H28C29 5.2 29.8 5.6 30.4 6.3L33 9H22Z" fill="' + bg + '"/><circle cx="12" cy="16" r="4.2" fill="' + c + '" stroke="' + bg + '" stroke-width="1.6"/><circle cx="33" cy="16" r="4.2" fill="' + c + '" stroke="' + bg + '" stroke-width="1.6"/>'; }
  function carRear(c, bg) { c = c || K; bg = bg || W; return '<path d="M4 12L7 4C7.5 2.8 8.5 2 10 2H20C21.5 2 22.5 2.8 23 4L26 12C28 12.5 29 13.5 29 15V21H1V15C1 13.5 2 12.5 4 12Z" fill="' + c + '"/><path d="M8.5 5H21.5L23.5 11H6.5Z" fill="' + bg + '"/><rect x="3" y="21" width="5" height="4" fill="' + c + '"/><rect x="22" y="21" width="5" height="4" fill="' + c + '"/>'; }
  function truck(c, bg) { c = c || K; bg = bg || W; return '<rect x="0" y="0" width="30" height="15" fill="' + c + '"/><path d="M32 4H40L45 10V16H32Z" fill="' + c + '"/><path d="M34 6H39.5L43 10H34Z" fill="' + bg + '"/><rect x="0" y="15" width="45" height="2" fill="' + c + '"/><circle cx="8" cy="18" r="4" fill="' + c + '" stroke="' + bg + '" stroke-width="1.5"/><circle cx="38" cy="18" r="4" fill="' + c + '" stroke="' + bg + '" stroke-width="1.5"/>'; }
  function bus(c, bg) { c = c || K; bg = bg || W; var win = ''; for (var i = 0; i < 6; i++) win += '<rect x="' + (4 + i * 7) + '" y="3" width="5" height="5" fill="' + bg + '"/>'; return '<rect x="0" y="0" width="48" height="16" rx="3" fill="' + c + '"/>' + win + '<circle cx="10" cy="16" r="3.8" fill="' + c + '" stroke="' + bg + '" stroke-width="1.5"/><circle cx="39" cy="16" r="3.8" fill="' + c + '" stroke="' + bg + '" stroke-width="1.5"/>'; }
  function ped(c, sw) { c = c || K; sw = sw || 5.5; return '<circle cx="17" cy="6" r="5" fill="' + c + '"/><path d="M16 13L14 30M16 15L8 25M16 15L24 23M14 30L7 46M14 30L22 46" fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function bike(c, sw) { c = c || K; sw = sw || 3.5; return '<g fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="20" r="8.5"/><circle cx="40" cy="20" r="8.5"/><path d="M10 20L24 20L19 8L10 20M19 8H34M24 20L34 8L40 20M34 8L32 3.5M16 7H22"/></g>'; }
  function moto(c) { c = c || K; return '<g fill="none" stroke="' + c + '" stroke-width="4"><circle cx="9" cy="21" r="7.5"/><circle cx="41" cy="21" r="7.5"/></g><path d="M12 19L19 10H31L39 15L33 20H17Z" fill="' + c + '"/><path d="M35 6L41 21" stroke="' + c + '" stroke-width="3.5"/><path d="M19 10L23 6H29" stroke="' + c + '" stroke-width="3.5" fill="none"/>'; }
  function camel() { return '<path d="M8 24C9 16 15 11 21 14C25 7 32 7 36 14C40 15 43 17 45 17L49 7C50 4.5 53 3.5 55 5.5L58 8.5L54.5 9.5L51.5 20C50.5 25.5 47.5 28 43.5 28H13C9 28 7.5 27 8 24Z" fill="' + K + '"/><path d="M14 27L12 42M19 27L20 42M40 27L38 42M45 27L47 42M8.5 22L4 30" stroke="' + K + '" stroke-width="3.6" stroke-linecap="round" fill="none"/>'; }
  function plane(c) { c = c || K; return '<path d="M20 2C22 2 23 4 23 7V15L38 23V26L23 21V32L28 36V38L20 36L12 38V36L17 32V21L2 26V23L17 15V7C17 4 18 2 20 2Z" fill="' + c + '"/>'; }
  function tram(c, bg) { c = c || K; bg = bg || W; return '<path d="M15 12L24 3L33 12" stroke="' + c + '" stroke-width="2.5" fill="none"/><rect x="14" y="0" width="20" height="2.5" fill="' + c + '"/><path d="M2 16Q2 12 6 12H42Q46 12 46 16V34H2Z" fill="' + c + '"/><rect x="5" y="16" width="38" height="8" rx="1" fill="' + bg + '"/><path d="M17 16V24M31 16V24" stroke="' + c + '" stroke-width="2"/><circle cx="10" cy="35" r="3" fill="' + c + '"/><circle cx="38" cy="35" r="3" fill="' + c + '"/><rect x="0" y="39" width="48" height="2.5" fill="' + c + '"/>'; }
  function wheelchair(c) { c = c || W; return '<circle cx="20" cy="7" r="5" fill="' + c + '"/><path d="M19 14V30H33L37 42" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 21H30" stroke="' + c + '" stroke-width="4.5" stroke-linecap="round"/><path d="M13 22A12 12 0 1 0 30 37" fill="none" stroke="' + c + '" stroke-width="4.5"/>'; }
  function arrow(d, c, sw) { return '<path d="' + d + '" fill="none" stroke="' + (c || W) + '" stroke-width="' + (sw || 10) + '" stroke-linejoin="round"/>'; }
  function head(pts, c) { return '<polygon points="' + pts + '" fill="' + (c || W) + '"/>'; }
  function stripes(x, y, w, h, n, c) { var s = ''; for (var i = 0; i < n; i++) s += '<rect x="' + (x + i * (w / n)) + '" y="' + y + '" width="' + (w / n * 0.55) + '" height="' + h + '" fill="' + (c || K) + '"/>'; return s; }

  function roundaboutArrows(cx, cy, r, sw, c, h) {
    var a0 = -78 * Math.PI / 180, a1 = -160 * Math.PI / 180;
    var p0x = cx + r * Math.cos(a0), p0y = cy + r * Math.sin(a0), p1x = cx + r * Math.cos(a1), p1y = cy + r * Math.sin(a1);
    var tx = Math.sin(a1), ty = -Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1);
    var one = '<path d="M' + p0x.toFixed(2) + ' ' + p0y.toFixed(2) + 'A' + r + ' ' + r + ' 0 0 0 ' + p1x.toFixed(2) + ' ' + p1y.toFixed(2) + '" fill="none" stroke="' + c + '" stroke-width="' + sw + '"/>' +
      '<polygon points="' + (p1x + tx * h).toFixed(2) + ',' + (p1y + ty * h).toFixed(2) + ' ' + (p1x - tx * h * .2 + nx * h * .75).toFixed(2) + ',' + (p1y - ty * h * .2 + ny * h * .75).toFixed(2) + ' ' + (p1x - tx * h * .2 - nx * h * .75).toFixed(2) + ',' + (p1y - ty * h * .2 - ny * h * .75).toFixed(2) + '" fill="' + c + '"/>';
    return g('rotate(0 ' + cx + ' ' + cy + ')', one) + g('rotate(120 ' + cx + ' ' + cy + ')', one) + g('rotate(240 ' + cx + ' ' + cy + ')', one);
  }
  function uturn(c, sw) { return '<path d="M38 76V46a12 12 0 0 1 24 0V60" fill="none" stroke="' + c + '" stroke-width="' + sw + '"/><polygon points="51,58 73,58 62,73" fill="' + c + '"/>'; }

  /* ---------- the deck ---------- */
  var S = [];
  function add(id, fam, name, mean, hook, p, draw, conf) { S.push({ id: id, fam: fam, name: name, mean: mean, hook: hook, p: p, conf: conf || null, svg: svg(draw) }); }

  /* Priority and control */
  add('stop', 'control', 'Stop', 'Come to a complete stop at the stop line, then give way before moving on.', 'The only eight-sided sign. Stop means wheels fully stopped, not a rolling slow-down.', 111,
    '<polygon points="29.3,2 70.7,2 98,29.3 98,70.7 70.7,98 29.3,98 2,70.7 2,29.3" fill="' + R + '"/><polygon points="31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31" fill="none" stroke="' + W + '" stroke-width="3"/>' + txt(50, 45, 'قف', 20, W, AR) + txt(50, 71, 'STOP', 25, W), 'giveway');
  add('giveway', 'control', 'Give way', 'Slow down and stop if needed to let traffic and pedestrians on the main road go first.', 'The only upside-down triangle. You do not have to stop if the road is clear.', 111,
    '<polygon points="6,12 94,12 50,90" fill="' + W + '" stroke="' + R + '" stroke-width="10" stroke-linejoin="round"/>', 'stop');
  add('giveway-ped', 'control', 'Give way to pedestrians', 'Give way to people crossing ahead.', 'Give-way triangle plus a walking figure on the plate below.', 111,
    '<polygon points="16,6 84,6 50,64" fill="' + W + '" stroke="' + R + '" stroke-width="8" stroke-linejoin="round"/><rect x="34" y="68" width="32" height="30" rx="3" fill="' + W + '" stroke="' + R + '" stroke-width="3"/>' + g('translate(41 71) scale(.5)', ped(K, 6)));
  add('giveway-cyc', 'control', 'Give way to cyclists', 'Give way to cyclists crossing or on the cycle path.', 'Give-way triangle plus a bicycle on the plate below.', 111,
    '<polygon points="16,6 84,6 50,64" fill="' + W + '" stroke="' + R + '" stroke-width="8" stroke-linejoin="round"/><rect x="30" y="70" width="40" height="27" rx="3" fill="' + R + '"/>' + g('translate(35 76) scale(.6)', bike(W, 4.5)));
  add('no-entry', 'control', 'No entry', 'You must not enter this road.', 'A red disc with a white bar: a closed gate across the road.', 111,
    '<circle cx="50" cy="50" r="47" fill="' + R + '" stroke="' + W + '" stroke-width="3"/><rect x="18" y="41" width="64" height="18" fill="' + W + '"/>', 'no-waiting');
  add('one-way', 'control', 'You must go this way', 'You must go in the direction of the arrow.', 'A blue rectangle, not a disc, with one long arrow.', 111,
    plate(B, arrow('M50 82V30') + head('34,36 66,36 50,16'), 22, 6, 56, 88), 'ahead-only');
  add('priority', 'control', 'Priority over oncoming traffic', 'You have priority over vehicles coming from the opposite direction through the narrow section.', 'Your arrow is big and white; theirs is small and red.', 124,
    plate(B, arrow('M62 84V32', W, 9) + head('50,36 74,36 62,18') + arrow('M36 16V62', R, 7) + head('27,58 45,58 36,74', R)));

  /* Mandatory */
  add('ahead-only', 'mandatory', 'Ahead only', 'You must go straight ahead.', 'Blue disc = you must. The arrow shows the only direction allowed.', 112,
    disc(arrow('M50 80V36') + head('33,42 67,42 50,20')), 'one-way');
  add('turn-right-only', 'mandatory', 'Turn right only', 'You must turn right.', 'Blue disc tells you what you must do.', 112,
    disc(arrow('M22 50H64') + head('58,32 58,68 80,50')), 'no-left');
  add('pass-either', 'mandatory', 'Pass either side', 'You may pass the obstruction on either side.', 'Two arrows pointing down-left and down-right around an island.', 112,
    disc(arrow('M50 26L33 60', W, 8) + head('24,56 40,64 28,76') + arrow('M50 26L67 60', W, 8) + head('76,56 60,64 72,76')));
  add('keep-right', 'mandatory', 'Keep right', 'Pass to the right of the island or obstruction.', 'The arrow points down to the side you must use.', 112,
    disc(arrow('M30 30L62 62') + head('72,72 48,70 70,48')), 'keep-left');
  add('keep-left', 'mandatory', 'Keep left', 'Pass to the left of the island or obstruction.', 'Mirror of keep right: the arrow points down-left.', 112,
    disc(arrow('M70 30L38 62') + head('28,72 52,70 30,48')), 'keep-right');
  add('min-60', 'mandatory', 'Minimum speed 60 km/h', 'On this freeway you must drive at 60 km/h or faster when conditions allow.', 'Blue disc = must. A red ring with a number is the maximum; a blue disc is the minimum.', 112,
    disc(txt(50, 40, '٦٠', 17, W, AR) + txt(50, 72, '60', 34, W)), 'speed-80');
  add('roundabout', 'mandatory', 'Roundabout', 'You are at a roundabout: travel anticlockwise, in the direction of the arrows.', 'Blue disc = you are at it and must follow the arrows. Compare the warning triangle, which means one is ahead.', 112,
    disc(roundaboutArrows(50, 50, 24, 8, W, 9)), 'w-roundabout');
  add('buses-only', 'mandatory', 'Road for buses only', 'Only buses may use this road or lane.', 'Blue disc with a bus: must = only this vehicle.', 112,
    disc(g('translate(22 40) scale(1.17)', bus(W, B))), 'no-buses');
  add('taxis-only', 'mandatory', 'Taxis only', 'Only taxis may use this road or area.', 'Blue disc with a taxi: only taxis.', 112,
    disc(g('translate(21 37) scale(1.3)', car(W, B)) + '<rect x="43" y="35" width="12" height="6" rx="1" fill="' + W + '"/>'), 'no-taxis');
  add('goods-only', 'mandatory', 'Goods vehicles only', 'Only goods vehicles (trucks) may use this road or lane.', 'Blue disc with a truck: trucks only. Red ring with a truck: no trucks.', 112,
    disc(g('translate(23 38) scale(1.2)', truck(W, B))), 'no-goods');
  add('lights-on', 'mandatory', 'Switch headlamps on', 'You must switch your headlights on.', 'A lamp with beams: lights must be on.', 112,
    disc('<path d="M44 34C30 34 28 66 44 66Z" fill="' + W + '"/><path d="M50 36H74M50 44H76M50 52H76M50 60H74" stroke="' + W + '" stroke-width="4.5"/>'));
  add('cars-only', 'mandatory', 'Cars only', 'Only cars (light vehicles) may use this road.', 'Blue disc with a car.', 112,
    disc(g('translate(21 37) scale(1.3)', car(W, B))));
  add('peds-only', 'mandatory', 'Pedestrians only', 'Path for people on foot only. No vehicles.', 'Blue disc with a walking figure.', 112,
    disc(g('translate(34 26)', ped(W))), 'no-peds');
  add('cycles-only', 'mandatory', 'Cyclists only', 'Path for bicycles only.', 'Blue disc with a bicycle: a cycle track.', 112,
    disc(g('translate(25 38)', bike(W))), 'no-cycles');
  add('shared-ped-cyc', 'mandatory', 'Pedestrians and cyclists', 'Shared path for people on foot and on bicycles.', 'Both symbols in one blue disc: they share the space.', 112,
    disc(g('translate(17 40) scale(.62)', bike(W, 5)) + g('translate(58 28) scale(.8)', ped(W, 6))));
  add('shared-road-cyc', 'mandatory', 'Road shared with cyclists', 'Cars and bicycles share this road. Expect cyclists in your lane.', 'A car and a bicycle in the same disc.', 112,
    disc(g('translate(33 24) scale(.68)', bike(W, 5)) + g('translate(29 54) scale(.95)', car(W, B))));

  /* Prohibitory */
  add('no-left', 'prohibitory', 'No left turn', 'You must not turn left.', 'Red ring = you must not. The slash crosses out the turn drawn inside.', 113,
    ring(arrow('M60 80V46H34', K, 9) + head('38,34 38,58 22,46', K), true), 'turn-right-only');
  add('no-right', 'prohibitory', 'No right turn', 'You must not turn right.', 'Red ring and slash over a right turn.', 113,
    ring(arrow('M40 80V46H66', K, 9) + head('62,34 62,58 78,46', K), true));
  add('no-uturn', 'prohibitory', 'No U-turn', 'You must not make a U-turn.', 'Red ring = must not. The slash crosses out the U-turn arrow.', 113,
    ring(uturn(K, 8), true), 'w-uturn');
  add('speed-80', 'prohibitory', 'Maximum speed 80 km/h', 'You must not drive faster than 80 km/h. UAE signs show the number in Arabic-Indic and Western digits.', 'Red ring with a number = maximum. Blue disc with a number = minimum.', 113,
    ring(txt(50, 40, '٨٠', 17, K, AR) + txt(50, 72, '80', 34, K)), 'min-60');
  add('no-overtaking', 'prohibitory', 'No overtaking', 'You must not overtake other vehicles.', 'The red car is the one overtaking, and it is crossed out by the ring.', 113,
    ring(g('translate(22 34) scale(.95)', carRear(R)) + g('translate(51 34) scale(.95)', carRear(K))));
  add('no-goods', 'prohibitory', 'No goods vehicles', 'Trucks and other goods vehicles must not enter.', 'Red ring + slash over a truck.', 113,
    ring(g('translate(24 39) scale(1.15)', truck(K)), true), 'goods-only');
  add('no-hazmat', 'prohibitory', 'No hazardous materials', 'Vehicles carrying dangerous goods must not enter.', 'The orange diamond is the hazardous-load plate.', 113,
    ring(g('translate(27 46)', truck(K)) + '<rect x="40" y="28" width="16" height="16" transform="rotate(45 48 36)" fill="#F08A1C" stroke="' + K + '" stroke-width="2"/>', true));
  add('no-peds', 'prohibitory', 'No pedestrians', 'People on foot must not use this road.', 'Red ring + slash over a walking figure.', 113,
    ring(g('translate(34 26)', ped(K)), true), 'peds-only');
  add('no-cycles', 'prohibitory', 'No cyclists', 'Bicycles must not use this road.', 'Red ring + slash over a bicycle.', 113,
    ring(g('translate(25 38)', bike(K)), true), 'cycles-only');
  add('no-motorcycles', 'prohibitory', 'No motorcycles', 'Motorcycles must not use this road.', 'Red ring + slash over a motorcycle.', 113,
    ring(g('translate(25 36)', moto(K)), true));
  add('no-buses', 'prohibitory', 'No entry for buses', 'Buses must not enter.', 'Red ring + slash over a bus.', 113,
    ring(g('translate(23 41) scale(1.12)', bus(K)), true), 'buses-only');
  add('no-taxis', 'prohibitory', 'No taxis', 'Taxis are not allowed.', 'Red ring + slash over a taxi.', 113,
    ring(g('translate(23 38) scale(1.22)', car(K)) + '<rect x="44" y="36" width="11" height="5" rx="1" fill="' + K + '"/>', true), 'taxis-only');
  add('no-horn', 'prohibitory', 'No horn', 'You must not use your horn here, for example near hospitals.', 'A crossed-out horn with sound waves.', 113,
    ring('<path d="M28 44h10l16-10v32l-16-10h-10z" fill="' + K + '"/><path d="M60 40q6 10 0 20M66 34q10 16 0 32" fill="none" stroke="' + K + '" stroke-width="3.5"/>', true));
  add('max-weight', 'prohibitory', 'Maximum weight 5.5 tonnes', 'Vehicles heavier than the weight shown must not enter.', 'A number with "t" in a red ring = weight limit.', 113,
    ring(txt(50, 62, '5.5t', 30, K)));
  add('max-height', 'prohibitory', 'Maximum height 4.2 m', 'Vehicles taller than the height shown must not enter.', 'Arrows above and below the number = height.', 113,
    ring(head('41,20 59,20 50,32', K) + head('41,80 59,80 50,68', K) + txt(50, 59, '4.2', 24, K)));

  /* Parking and stopping */
  add('parking', 'parking', 'Parking', 'Parking is allowed here.', 'A blue square with a white P.', 124,
    plate(B, txt(50, 74, 'P', 64, W)), 'no-waiting');
  add('parking-pod', 'parking', 'Parking for People of Determination', 'Only for drivers with a People of Determination permit on display.', 'P plus the wheelchair symbol. No permit, no parking.', 114,
    plate(B, txt(50, 46, 'P', 40, W) + g('translate(33 50) scale(.75)', wheelchair(W)), 18, 4, 64, 92));
  add('no-stopping', 'parking', 'No stopping', 'You must not stop at the kerb here for any reason, even with someone in the car.', 'Red X on blue = no stopping at all.', 115,
    '<circle cx="50" cy="50" r="44" fill="' + B + '" stroke="' + R + '" stroke-width="10"/><path d="M22 22L78 78M78 22L22 78" stroke="' + R + '" stroke-width="9"/>', 'no-waiting');
  add('no-waiting', 'parking', 'No waiting or parking', 'You must not wait or park here (in the direction of the arrows and times shown).', 'One red slash on blue = no waiting or parking. Two (an X) = no stopping.', 115,
    '<circle cx="50" cy="50" r="44" fill="' + B + '" stroke="' + R + '" stroke-width="10"/><path d="M22 22L78 78" stroke="' + R + '" stroke-width="9"/>', 'no-stopping');

  /* Freeway */
  add('freeway', 'freeway', 'Freeway begins', 'Freeway rules apply: no pedestrians or non-motorised vehicles, no stopping or reversing, no driving on the shoulder.', 'A road running away from you under a bridge, on blue.', 115,
    plate(B, '<path d="M30 92L44 34H56L70 92Z" fill="' + W + '"/><rect x="18" y="26" width="64" height="9" fill="' + W + '"/><path d="M49 44V54M49 64V78" stroke="' + B + '" stroke-width="3"/>'), 'freeway-end');
  add('freeway-end', 'freeway', 'Freeway ends', 'Freeway restrictions no longer apply.', 'The freeway sign with a red slash.', 115,
    plate(B, '<path d="M30 92L44 34H56L70 92Z" fill="' + W + '"/><rect x="18" y="26" width="64" height="9" fill="' + W + '"/><path d="M14 86L86 14" stroke="' + R + '" stroke-width="8"/>'), 'freeway');

  /* Warning */
  add('w-signals', 'warning', 'Traffic signals ahead', 'Traffic lights ahead. Be ready to stop.', 'Red triangle = warning. Three lights inside.', 116,
    tri('<rect x="40" y="34" width="20" height="46" rx="4" fill="' + K + '"/><circle cx="50" cy="43" r="5.5" fill="#E2332F"/><circle cx="50" cy="57" r="5.5" fill="' + Y + '"/><circle cx="50" cy="71" r="5.5" fill="#2DA44E"/>'));
  add('w-giveway', 'warning', 'Give way sign ahead', 'A give way sign is coming up.', 'A small give-way triangle inside a warning triangle.', 116,
    tri('<polygon points="34,48 66,48 50,76" fill="' + W + '" stroke="' + R + '" stroke-width="5" stroke-linejoin="round"/>'));
  add('w-stop', 'warning', 'Stop sign ahead', 'A stop sign is coming up. Prepare to stop.', 'A small STOP octagon inside a warning triangle.', 116,
    tri('<polygon points="42,44 58,44 68,54 68,70 58,80 42,80 32,70 32,54" fill="' + R + '"/>' + txt(50, 67, 'STOP', 12, W)));
  add('w-merge', 'warning', 'Junction ahead: traffic merging', 'A road joins from the side. Traffic will merge with yours.', 'The branch line shows where traffic joins.', 116,
    tri('<path d="M55 82V36" stroke="' + K + '" stroke-width="8"/><path d="M36 76L55 56" stroke="' + K + '" stroke-width="6"/>'));
  add('w-roundabout', 'warning', 'Roundabout ahead', 'A roundabout is coming up. Slow down and choose your lane early.', 'Red triangle = danger ahead. Blue disc = you are at the roundabout.', 116,
    tri(roundaboutArrows(50, 62, 14, 4.5, K, 5.5)), 'roundabout');
  add('w-cycles', 'warning', 'Bicycles crossing ahead', 'Cyclists may cross or join the road ahead.', 'Often on a fluorescent yellow-green triangle.', 116,
    tri(g('translate(28 50) scale(.88)', bike(K)), '#C9E265'));
  add('w-t', 'warning', 'T-intersection ahead', 'Your road ends at a T-junction ahead. You will need to stop.', 'The T shows your road ending at a crossing road.', 116,
    tri('<rect x="45.5" y="46" width="9" height="32" fill="' + K + '"/><rect x="27" y="40" width="46" height="9" fill="' + K + '"/>'), 'no-through');
  add('w-crossroads', 'warning', 'Intersection ahead', 'Crossroads ahead. Slow down and prepare to stop.', 'A plus sign: roads cross.', 116,
    tri('<rect x="45.5" y="34" width="9" height="46" fill="' + K + '"/><rect x="30" y="52" width="40" height="9" fill="' + K + '"/>'));
  add('w-ped', 'warning', 'Pedestrian crossing ahead', 'A pedestrian crossing is coming up. Be ready to give way.', 'A walking figure inside a red triangle.', 116,
    tri(g('translate(38 34) scale(.95)', ped(K, 6))), 'peds-only');
  add('w-twoway', 'warning', 'Two-way traffic', 'Traffic ahead runs in both directions. Keep right.', 'Arrows up and down: oncoming traffic.', 116,
    tri('<path d="M40 78V46" stroke="' + K + '" stroke-width="6"/><polygon points="31,50 49,50 40,36" fill="' + K + '"/><path d="M60 38V70" stroke="' + K + '" stroke-width="6"/><polygon points="51,66 69,66 60,80" fill="' + K + '"/>'));
  add('w-headroom', 'warning', 'Maximum headroom ahead', 'Low clearance ahead, such as a bridge. Tall vehicles may not fit.', 'Arrows top and bottom with a height.', 116,
    tri(head('42,34 58,34 50,44', K) + head('42,82 58,82 50,72', K) + txt(50, 67, '4.2m', 15, K)), 'max-height');
  add('w-dual-ends', 'warning', 'Dual carriageway ends', 'The divided road ends. Expect oncoming traffic on the same road.', 'Two roads join into one; the central island ends.', 117,
    tri('<path d="M38 82V60L50 46V32M62 82V60L50 46" fill="none" stroke="' + K + '" stroke-width="6"/>'));
  add('w-curve-left', 'warning', 'Curve to the left', 'The road bends left ahead. Slow down before the bend.', 'The arrow bends the way the road goes.', 117,
    tri(arrow('M56 82V58C56 50 50 46 42 44', K, 6) + head('46,36 34,44 46,52', K)), 'w-curve-right');
  add('w-curve-right', 'warning', 'Curve to the right', 'The road bends right ahead. Slow down before the bend.', 'The arrow bends the way the road goes.', 117,
    tri(arrow('M44 82V58C44 50 50 46 58 44', K, 6) + head('54,36 66,44 54,52', K)), 'w-curve-left');
  add('w-double-bend', 'warning', 'Double bend', 'Curves or bends in the road ahead. Drive carefully.', 'An S-shaped arrow.', 117,
    tri(arrow('M44 82C44 70 58 70 58 60C58 52 46 52 46 44', K, 5.5) + head('38,46 46,32 54,46', K)));
  add('w-aircraft', 'warning', 'Low-flying aircraft', 'Planes fly low here. Do not be distracted by them.', 'A plane in a warning triangle: near airports.', 117,
    tri(g('translate(30 40) rotate(-35 20 20)', plane(K))));
  add('w-uturn', 'warning', 'U-turn ahead', 'A U-turn point is coming up. Watch for vehicles slowing to turn.', 'Triangle = warning; a U-turn arrow inside. Compare the red-ring No U-turn.', 117,
    tri(g('translate(14 20) scale(.72)', uturn(K, 9))), 'no-uturn');
  add('w-roadworks', 'warning', 'Road works ahead', 'Workers or road works ahead. Slow down and follow any temporary signs.', 'A worker with a shovel.', 117,
    tri('<circle cx="46" cy="42" r="5" fill="' + K + '"/><path d="M45 49L40 64L34 78M40 64L48 78M44 53L56 60" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/><path d="M56 54L62 74" stroke="' + K + '" stroke-width="3"/><path d="M58 76L66 72L68 80Z" fill="' + K + '"/><path d="M66 82C68 74 76 74 80 82Z" fill="' + K + '"/>'));
  add('w-tunnel', 'warning', 'Tunnel ahead', 'A tunnel is coming up.', 'An arch: the tunnel mouth.', 117,
    tri('<path d="M30 80V60A20 20 0 0 1 70 60V80Z" fill="' + K + '"/><path d="M38 80V62A12 12 0 0 1 62 62V80Z" fill="' + W + '"/>'));
  add('w-slippery', 'warning', 'Slippery road', 'The surface may be slippery, for example after the first rain. Slow down.', 'A car with wavy skid marks behind it.', 117,
    tri(g('translate(36 42) scale(.9)', carRear(K)) + '<path d="M38 70c-6 4 6 6 0 12M58 70c6 4-6 6 0 12" fill="none" stroke="' + K + '" stroke-width="3.5"/>'));
  add('w-hump', 'warning', 'Speed hump', 'A speed hump ahead. Slow down; pedestrians may cross there.', 'A bump shape on the road line.', 117,
    tri('<path d="M24 75C36 75 39 57 50 57C61 57 64 75 76 75Z" fill="' + K + '"/>'));
  add('w-rocks', 'warning', 'Risk of falling rocks', 'Rocks may fall or lie on the road from the slope beside it.', 'A cliff with rocks falling off.', 117,
    tri('<path d="M24 80V44L36 38L40 50L34 80Z" fill="' + K + '"/><circle cx="50" cy="56" r="4.5" fill="' + K + '"/><circle cx="58" cy="68" r="5.5" fill="' + K + '"/><circle cx="48" cy="74" r="4" fill="' + K + '"/>'));
  add('w-narrows-left', 'warning', 'Road narrows on the left', 'The road gets narrower from the left side.', 'The left edge line jogs inwards.', 118,
    tri('<path d="M38 82V64L46 52V36M60 82V36" fill="none" stroke="' + K + '" stroke-width="6"/>'), 'w-narrows-both');
  add('w-narrows-both', 'warning', 'Road narrows on both sides', 'The road gets narrower from both sides.', 'Both edge lines jog inwards.', 118,
    tri('<path d="M36 82V64L44 52V36M64 82V64L56 52V36" fill="none" stroke="' + K + '" stroke-width="6"/>'), 'w-narrows-left');
  add('w-lane-ends', 'warning', 'Right lane ends', 'The right-hand lane ends ahead. Merge safely.', 'Two arrows; the right one bends in.', 118,
    tri(arrow('M44 82V46', K, 5.5) + head('37,48 51,48 44,36', K) + arrow('M62 82V62L56 52', K, 5.5) + head('50,58 52,44 62,52', K)));
  add('w-danger', 'warning', 'Other danger', 'Other dangers ahead, not covered by another sign. Slow down and look for the hazard.', 'An exclamation mark: something unusual.', 118,
    tri('<rect x="45" y="34" width="10" height="30" rx="2" fill="' + K + '"/><circle cx="50" cy="74" r="5.5" fill="' + K + '"/>'));
  add('w-uneven', 'warning', 'Uneven road', 'The road surface is bumpy ahead.', 'A wavy surface line.', 118,
    tri('<path d="M22 78C28 66 34 66 38 74C42 66 50 66 54 74C58 66 66 66 70 74L78 78Z" fill="' + K + '"/>'));
  add('no-through', 'warning', 'No through road', 'The road ahead is a dead end.', 'A T with the top bar in red: the road stops.', 124,
    plate(B, '<rect x="44" y="40" width="12" height="44" fill="' + W + '"/><rect x="24" y="22" width="52" height="16" fill="' + R + '"/>'), 'w-t');
  add('w-steep-down', 'warning', 'Steep hill downwards', 'A steep downhill slope ahead. Keep your speed under control.', 'The slope drops away to the right.', 118,
    tri('<path d="M24 50L76 80H24Z" fill="' + K + '"/>' + txt(58, 56, '10%', 13, K)), 'w-steep-up');
  add('w-steep-up', 'warning', 'Steep hill upwards', 'A steep climb ahead.', 'The slope rises to the right.', 118,
    tri('<path d="M24 80L76 50V80Z" fill="' + K + '"/>' + txt(42, 58, '10%', 13, K)), 'w-steep-down');
  add('w-tram', 'warning', 'Tram crossing ahead', 'A tram route crosses ahead. Trams may come from either side.', 'A tram in a warning triangle.', 101,
    tri(g('translate(31 44) scale(.8)', tram(K))), 'tram-only');
  add('w-sand', 'warning', 'Sand dunes ahead', 'Sand may drift onto the road. Grip is lower; slow down.', 'A dune with sand blowing off it.', 119,
    tri('<path d="M22 80C30 60 44 50 54 52C46 58 44 68 46 80Z" fill="' + K + '"/><circle cx="58" cy="62" r="2" fill="' + K + '"/><circle cx="64" cy="70" r="2" fill="' + K + '"/><circle cx="56" cy="74" r="2" fill="' + K + '"/><circle cx="66" cy="78" r="2" fill="' + K + '"/><circle cx="62" cy="58" r="1.6" fill="' + K + '"/>'));
  add('w-children', 'warning', 'Children crossing', 'School or children ahead. Slow down: you must slow down when passing schools.', 'Two figures, one smaller.', 120,
    tri(g('translate(28 38) scale(.86)', ped(K, 6)) + g('translate(50 48) scale(.62)', ped(K, 7))));
  add('w-animals', 'warning', 'Animals', 'Camels or other animals may be on the road. Slow down and never use your horn near them.', 'A camel in a warning triangle.', 120,
    tri(g('translate(21 44) scale(.95)', camel())));

  /* Hazard markers */
  add('chevron', 'hazard', 'Chevron markers', 'A sharp bend or obstruction. The chevrons point the way the road turns.', 'Red chevrons point where to steer.', 120,
    '<rect x="2" y="30" width="96" height="40" fill="' + W + '" stroke="' + R + '" stroke-width="3"/><path d="M14 36l14 14-14 14M40 36l14 14-14 14M66 36l14 14-14 14" fill="none" stroke="' + R + '" stroke-width="9"/>', 'dead-end');
  add('t-chevron', 'hazard', 'T-junction chevron', 'The road ends at a T-junction: turn left or right.', 'Chevrons point both ways from the middle.', 120,
    '<rect x="2" y="30" width="96" height="40" fill="' + W + '" stroke="' + R + '" stroke-width="3"/><path d="M40 36l-14 14 14 14M22 36l-14 14 14 14M60 36l14 14-14 14M78 36l14 14-14 14" fill="none" stroke="' + R + '" stroke-width="7"/>');
  add('dead-end', 'hazard', 'Dead-end chevron', 'The road ends here.', 'Red and white blocks across the end of the road.', 119,
    '<rect x="2" y="36" width="96" height="28" fill="' + W + '" stroke="' + R + '" stroke-width="2"/><rect x="21" y="36" width="19" height="28" fill="' + R + '"/><rect x="59" y="36" width="19" height="28" fill="' + R + '"/>', 'chevron');

  /* Guide and information */
  add('guide-blue', 'guide', 'Blue guide sign', 'Directions on national (Emirates) routes, with the Emirates route emblem.', 'Blue = Emirates routes across the country.', 122,
    '<rect x="4" y="18" width="92" height="64" rx="6" fill="' + B + '"/><rect x="8" y="22" width="84" height="56" rx="3" fill="none" stroke="' + W + '" stroke-width="2"/>' + arrow('M58 64V44H30', W, 7) + head('34,34 34,54 20,44') + '<rect x="64" y="34" width="20" height="26" rx="3" fill="' + Y + '"/>' + txt(74, 53, '11', 14, B), 'guide-green');
  add('guide-green', 'guide', 'Green guide sign', 'Directions on local Dubai routes, with the Dubai route emblem.', 'Green = Dubai routes inside the emirate.', 122,
    '<rect x="4" y="18" width="92" height="64" rx="6" fill="' + G + '"/><rect x="8" y="22" width="84" height="56" rx="3" fill="none" stroke="' + W + '" stroke-width="2"/>' + arrow('M42 64V44H70', W, 7) + head('66,34 66,54 80,44') + '<rect x="16" y="34" width="20" height="26" rx="3" fill="' + K + '"/>' + txt(26, 53, '94', 13, Y), 'guide-blue');
  add('guide-brown', 'guide', 'Brown guide sign', 'Tourist destinations, often with a symbol describing the place.', 'Brown = tourist attractions.', 122,
    '<rect x="4" y="22" width="92" height="56" rx="6" fill="' + BR + '"/><rect x="8" y="26" width="84" height="48" rx="3" fill="none" stroke="' + W + '" stroke-width="2"/><path d="M18 62L30 42L42 62Z" fill="' + W + '"/>' + arrow('M52 50H78', W, 6) + head('74,40 74,60 86,50'));
  add('trail-airport', 'guide', 'Airport trailblazing sign', 'Follow these signs to reach Dubai International Airport.', 'Trailblazing symbols repeat along the route to reassure you.', 122,
    '<rect x="4" y="22" width="92" height="56" rx="6" fill="' + G + '"/><rect x="8" y="26" width="84" height="48" rx="3" fill="none" stroke="' + W + '" stroke-width="2"/>' + g('translate(16 32) rotate(90 18 18) scale(.9)', plane(W)) + arrow('M56 64V48H80', W, 6) + head('76,38 76,58 88,48'));
  add('hospital', 'guide', 'Hospital', 'A hospital is near. Do not use your horn.', 'A white H on blue.', 124,
    plate(B, txt(50, 74, 'H', 62, W)));
  add('countdown', 'guide', 'Count-down markers', 'Distance to the exit: 300 m, 200 m, then 100 m. Get in the exit lane early.', 'Three stripes, two, one: the number of stripes counts down to the exit.', 124,
    '<rect x="4" y="10" width="26" height="80" rx="3" fill="' + B + '"/><rect x="37" y="10" width="26" height="80" rx="3" fill="' + B + '"/><rect x="70" y="10" width="26" height="80" rx="3" fill="' + B + '"/><g stroke="' + W + '" stroke-width="5"><path d="M8 28L26 40M8 44L26 56M8 60L26 72M41 36L59 48M41 52L59 64M74 44L92 56"/></g>');
  add('lane-open', 'guide', 'Lane open', 'The lane below this signal is open.', 'Green arrow over a lane: you may use it.', 124,
    '<rect x="6" y="6" width="88" height="88" rx="4" fill="#111"/>' + arrow('M50 18V62', '#2DA44E', 14) + head('26,56 74,56 50,84', '#2DA44E'), 'lane-closed');
  add('lane-closed', 'guide', 'Lane closed', 'The lane below this signal is closed. Move out of it.', 'Red X over a lane: do not use it.', 124,
    '<rect x="6" y="6" width="88" height="88" rx="4" fill="#111"/><path d="M24 24L76 76M76 24L24 76" stroke="#E2332F" stroke-width="12"/>', 'lane-open');
  add('hov', 'guide', 'High-occupancy vehicle lane', 'Lane reserved for vehicles carrying at least the number of people shown.', 'A diamond with a number, then R for reserved.', 125,
    plate(B, '<rect x="38" y="14" width="24" height="24" transform="rotate(45 50 26)" fill="' + W + '"/>' + txt(50, 33, '3', 18, B) + txt(50, 86, 'R', 42, W), 20, 4, 60, 92));
  add('tram-only', 'guide', 'Tram lane only', 'The road or lane is for trams only. No other road users may use it.', 'A tram on a blue plate: tram right of way.', 101,
    plate(B, g('translate(23 28) scale(1.12)', tram(W, B))), 'w-tram');

  /* Road markings */
  function mk(inner) { return road(inner); }
  add('m-solid', 'marking', 'Solid centre line', 'Do not cross it to overtake or turn, except in an emergency.', 'A solid line is a wall; a broken line is a door.', 126,
    mk('<rect x="47" y="4" width="6" height="92" fill="' + Y + '"/>'), 'm-broken-yellow');
  add('m-broken-yellow', 'marking', 'Broken yellow centre line', 'Two-way road: keep to the right. Cross only to overtake when the road ahead is clear.', 'Yellow in the middle = traffic coming the other way.', 129,
    mk('<g fill="' + Y + '"><rect x="47" y="6" width="6" height="18"/><rect x="47" y="40" width="6" height="18"/><rect x="47" y="74" width="6" height="18"/></g>'), 'm-broken-white');
  add('m-broken-white', 'marking', 'Broken white lane lines', 'Lanes going the same way. Stay inside one lane; change only when safe.', 'White between lanes = everyone is going your way.', 129,
    mk('<g fill="' + W + '"><rect x="31" y="6" width="5" height="18"/><rect x="31" y="40" width="5" height="18"/><rect x="31" y="74" width="5" height="18"/><rect x="64" y="6" width="5" height="18"/><rect x="64" y="40" width="5" height="18"/><rect x="64" y="74" width="5" height="18"/></g>'), 'm-broken-yellow');
  add('m-double-yellow', 'marking', 'Double solid yellow line', 'You must not cross it. Used where it is particularly dangerous, such as blind bends.', 'Two solid lines: never cross.', 130,
    mk('<rect x="42" y="4" width="5" height="92" fill="' + Y + '"/><rect x="53" y="4" width="5" height="92" fill="' + Y + '"/>'), 'm-solid-broken');
  add('m-solid-broken', 'marking', 'Solid and broken yellow lines', 'Cross only if the broken line is on your side. Never cross from the solid side.', 'Your side broken = you may cross; your side solid = you may not.', 130,
    mk('<g fill="' + Y + '"><rect x="44" y="6" width="5" height="18"/><rect x="44" y="40" width="5" height="18"/><rect x="44" y="74" width="5" height="18"/></g><rect x="54" y="4" width="5" height="92" fill="' + Y + '"/><path d="M26 80V36" stroke="' + W + '" stroke-width="4"/><polygon points="20,40 32,40 26,28" fill="' + W + '"/>'), 'm-double-yellow');
  add('m-stop-line', 'marking', 'Stop line', 'Stop completely before this line at a stop sign, or when the signal is not green.', 'A solid white bar across your lane.', 127,
    mk('<rect x="10" y="44" width="80" height="10" fill="' + W + '"/>' + txt(50, 82, 'STOP', 18, W)), 'm-giveway-line');
  add('m-giveway-line', 'marking', 'Give way line', 'Give way to vehicles and pedestrians crossing your path. Stop only if needed.', 'A broken line across the lane: give way, not stop.', 127,
    mk('<g fill="' + W + '"><rect x="8" y="46" width="12" height="7"/><rect x="26" y="46" width="12" height="7"/><rect x="44" y="46" width="12" height="7"/><rect x="62" y="46" width="12" height="7"/><rect x="80" y="46" width="12" height="7"/></g><polygon points="32,64 68,64 50,88" fill="none" stroke="' + W + '" stroke-width="4"/>'), 'm-stop-line');
  add('m-zebra', 'marking', 'Pedestrian crossing', 'Give way to pedestrians on the crossing.', 'Thick white stripes across the road.', 128,
    mk(stripes(8, 30, 90, 40, 7, W)));
  add('m-box', 'marking', 'Box junction', 'Do not enter unless your exit is clear. Never stop inside the box.', 'Yellow criss-cross: keep it clear.', 128,
    mk('<rect x="10" y="10" width="80" height="80" fill="none" stroke="' + Y + '" stroke-width="4"/><g stroke="' + Y + '" stroke-width="3"><path d="M10 30L30 10M10 50L50 10M10 70L70 10M10 90L90 10M30 90L90 30M50 90L90 50M70 90L90 70M10 70L30 90M10 50L50 90M10 30L70 90M10 10L90 90M30 10L90 70M50 10L90 50M70 10L90 30"/></g>'));
  add('m-rumble', 'marking', 'Rumble strips', 'Warning: a hazard such as a roundabout or crossing is ahead. You will hear and feel them.', 'Raised bars across the lane that rumble under the tyres.', 128,
    mk('<g fill="' + Y + '"><rect x="14" y="20" width="72" height="6"/><rect x="14" y="34" width="72" height="6"/><rect x="14" y="48" width="72" height="6"/><rect x="14" y="62" width="72" height="6"/><rect x="14" y="76" width="72" height="6"/></g>'));
  add('m-hump', 'marking', 'Speed hump marking', 'A speed hump in the road. Slow down; pedestrians may cross there.', 'Yellow triangles or broken yellow lines across the full road.', 104,
    mk('<rect x="2" y="38" width="96" height="24" fill="#3B3C37"/><g fill="' + Y + '"><polygon points="8,62 18,62 13,40"/><polygon points="28,62 38,62 33,40"/><polygon points="48,62 58,62 53,40"/><polygon points="68,62 78,62 73,40"/><polygon points="86,62 96,62 91,40"/></g>'));
  add('m-arrows', 'marking', 'Lane arrows', 'Traffic in this lane must go in the direction shown.', 'Painted arrows decide your lane before the junction.', 130,
    mk('<path d="M30 88V40" stroke="' + W + '" stroke-width="6"/><path d="M30 56C30 46 24 42 16 42" fill="none" stroke="' + W + '" stroke-width="6"/><polygon points="22,32 22,52 10,42" fill="' + W + '"/><polygon points="22,40 38,40 30,24" fill="' + W + '"/><path d="M70 88V36" stroke="' + W + '" stroke-width="6"/><polygon points="62,40 78,40 70,22" fill="' + W + '"/><rect x="48" y="10" width="4" height="80" fill="' + W + '" opacity=".7"/>'));
  add('m-bus-lane', 'marking', 'Bus and taxi lane', 'For Dubai public buses, taxis and emergency vehicles only.', 'Solid yellow lines both sides and "ONLY BUS TAXI".', 95,
    mk('<rect x="22" y="4" width="4" height="92" fill="' + Y + '"/><rect x="74" y="4" width="4" height="92" fill="' + Y + '"/>' + txt(50, 34, 'ONLY', 14, W) + txt(50, 56, 'BUS', 18, W) + txt(50, 78, 'TAXI', 18, W)));
  add('m-zigzag', 'marking', 'Zig-zag lines', 'Near a crossing: do not stop, park or change lanes in the zig-zag zone.', 'Zig-zags say: keep moving, keep your lane.', 103,
    mk('<path d="M18 4L26 14L18 24L26 34L18 44L26 54L18 64L26 74L18 84L26 94M82 4L74 14L82 24L74 34L82 44L74 54L82 64L74 74L82 84L74 94" fill="none" stroke="' + W + '" stroke-width="3.5"/>'));
  add('m-chevrons', 'marking', 'Chevron area at a slip road', 'Do not drive over the chevrons to cut into or out of a slip road.', 'Painted chevrons are a no-go island.', 74,
    mk('<path d="M30 96L56 4M56 4L82 96" fill="none" stroke="' + W + '" stroke-width="3"/><g fill="none" stroke="' + W + '" stroke-width="4"><path d="M40 84L56 70L72 84M44 66L56 56L68 66M48 48L56 42L64 48"/></g>'));
  add('m-cycle-shared', 'marking', 'Shared cycle lane marking', 'From here the road is shared with cyclists. Expect them in your lane.', 'A bicycle and chevrons painted in the lane.', 88,
    mk(g('translate(25 18)', bike(W, 3.5)) + '<path d="M36 70L50 58L64 70M36 84L50 72L64 84" fill="none" stroke="' + W + '" stroke-width="5"/>'));

  PL.signs = S;
  PL.signById = {};
  S.forEach(function (s) { PL.signById[s.id] = s; });
  PL.signFamilies = [
    { id: 'control', name: 'Priority & control', blurb: 'Stop, give way, no entry, one way.' },
    { id: 'mandatory', name: 'Mandatory', blurb: 'Blue discs: actions you must take.' },
    { id: 'prohibitory', name: 'Prohibitory', blurb: 'Red rings: actions you must not take.' },
    { id: 'parking', name: 'Parking & stopping', blurb: 'Where you may park, wait or stop.' },
    { id: 'freeway', name: 'Freeway', blurb: 'Where freeway rules start and end.' },
    { id: 'warning', name: 'Warning', blurb: 'Red triangles: a hazard is ahead.' },
    { id: 'hazard', name: 'Hazard markers', blurb: 'Chevrons at bends, junctions and dead ends.' },
    { id: 'guide', name: 'Guide & information', blurb: 'Route colours, exits, lane signals.' },
    { id: 'marking', name: 'Road markings', blurb: 'Lines, boxes and arrows on the road.' }
  ];
})();
