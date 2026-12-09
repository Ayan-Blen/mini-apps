/* Pass Line — numbers that get tested. Each has two plausible wrong answers for the drill. */
(function () {
  var PL = window.PL = window.PL || {};
  function N(cat, n, u, what, ans, alt, p) { return { cat: cat, n: n, u: u, what: what, ans: ans, alt: alt, p: p }; }
  PL.numbers = [
    N('speed', '25', 'km/h', 'Speed limit in parking areas and service roads, unless signed', '25 km/h', ['40 km/h', '10 km/h'], '133'),
    N('speed', '40', 'km/h', 'Speed limit on an urban single carriageway, unless signed', '40 km/h', ['60 km/h', '25 km/h'], '133'),
    N('speed', '60·80', 'km/h', 'Urban dual carriageway limit, as signed', '60 or 80 km/h', ['40 or 60 km/h', '80 or 100 km/h'], '133'),
    N('speed', '100', 'km/h', 'Speed limit on rural roads', '100 km/h', ['80 km/h', '120 km/h'], '133'),
    N('speed', '120', 'km/h', 'Freeway limit for light vehicles (80 for heavy vehicles)', '120 km/h', ['100 km/h', '140 km/h'], '133'),
    N('speed', '60', 'min', 'Minimum speed on freeways where signed', '60 km/h', ['40 km/h', '80 km/h'], '133'),
    N('speed', '30', 'km/h', 'On a freeway, never drive more than this below the posted limit', '30 km/h', ['10 km/h', '50 km/h'], '115'),
    N('speed', '80', 'km/h', 'Stay below this in heavy rain to avoid aquaplaning', '80 km/h', ['100 km/h', '60 km/h'], '48'),
    N('distance', '33', 'm', 'Total stopping distance at 60 km/h in good conditions', '33 m', ['15 m', '60 m'], '43'),
    N('distance', '87', 'm', 'Total stopping distance at 100 km/h in good conditions', '87 m', ['50 m', '130 m'], '43'),
    N('distance', '130', 'm', 'Total stopping distance at 120 km/h in good conditions', '130 m', ['87 m', '200 m'], '43'),
    N('distance', '2', 'sec', 'Minimum gap to the vehicle ahead in good conditions', '2 seconds', ['1 second', '5 seconds'], '67'),
    N('distance', '4', 'sec', 'Gap in heavy rain, and the role-model gap in normal traffic', '4 seconds', ['2 seconds', '8 seconds'], '48, 72'),
    N('distance', '1.5', 'm', 'Space to leave when passing cyclists, scooters and pedestrians', '1.5 m', ['50 cm', '3 m'], '75'),
    N('distance', '50', 'm', 'Warning triangle behind a broken-down vehicle', '50 m', ['10 m', '200 m'], '109'),
    N('distance', '15', 'm', 'No parking within this distance of an intersection', '15 m', ['5 m', '50 m'], '156'),
    N('distance', '15–20', 'cars', 'How far ahead to look for hazards', '15–20 vehicles', ['2–3 vehicles', '50 vehicles'], '37'),
    N('time', '6', 'hrs', 'Notify the Police after any collision within', '6 hours', ['1 hour', '24 hours'], '151'),
    N('time', '3', 'sec', 'Signal at least this long before you move', '3 seconds', ['1 second', '10 seconds'], '23'),
    N('time', '1', 'sec', 'Longest your eyes should leave the road during a head check', '1 second', ['3 seconds', '5 seconds'], '40'),
    N('time', '12–6', 'am', 'No horn in a local area between these hours', '12 am to 6 am', ['10 pm to 6 am', '6 pm to 6 am'], '109'),
    N('time', '48', 'hrs', 'Change or cancel a theory test at least this far ahead to keep the fee', '48 hours', ['24 hours', '7 days'], '9'),
    N('time', '40', 'hrs', 'Practice to aim for before the road test', '40 hours', ['10 hours', '100 hours'], '17'),
    N('vehicle', '10', 'yrs', 'Children ride in the back seat until this age', '10 years', ['6 years', '14 years'], '45'),
    N('vehicle', '4', 'yrs', 'A child seat is required for children under this age', '4 years', ['1 year', '10 years'], '171'),
    N('vehicle', '1.5', 'mm', 'Minimum tyre tread depth', '1.5 mm', ['0.5 mm', '4 mm'], '58'),
    N('vehicle', '50', '%', 'Do not drive a saloon through water deeper than this share of tyre height', '50%', ['25%', '90%'], '56'),
    N('vehicle', '30', '/40', 'Correct answers needed to pass the RTA theory test (40 questions)', '30 of 40', ['20 of 40', '35 of 40'], 'rta.ae'),
    N('fines', '1,000', 'AED', 'Jumping a red light: plus 12 black points and 30 days’ confiscation', 'AED 1,000', ['AED 300', 'AED 5,000'], '169'),
    N('fines', '3,000', 'AED', 'Not giving way to emergency vehicles: plus 6 black points and 30 days', 'AED 3,000', ['AED 500', 'AED 1,000'], '82'),
    N('fines', '800', 'AED', 'Handheld phone while driving: plus 4 black points', 'AED 800', ['AED 200', 'AED 2,000'], '169'),
    N('fines', '23', 'pts', 'Black points for driving under the influence of alcohol', '23 black points', ['4 black points', '12 black points'], '167')
  ];
  PL.numberCats = [
    { id: 'speed', name: 'Speed' }, { id: 'distance', name: 'Distance' }, { id: 'time', name: 'Time' },
    { id: 'vehicle', name: 'People & vehicle' }, { id: 'fines', name: 'Fines' }
  ];
})();
