// Mission definitions for Novi's journal. A mission is a set of goals tied to
// progress entry ids recorded by the game:
//   '<poiId>'           a discovery panel was shown (data/discoveries.js)
//   'surface:<planet>'  a planetary surface close-up was viewed
//   'site:<wonder>'     an Earth wonder lookout was visited (data/wonders.js)
//   'quiz:<planet>'     a planet quiz was finished (data/quizzes.js)
//   'solar'             the Sun detective quiz was finished
//   'gravity'/'impact'  a Moon mini lab was run
//   'wonder-challenge'  any Earth wonder discovery challenge was finished
const planetMission = (world, stamp, blurb) => ({
  world,
  title: world[0].toUpperCase() + world.slice(1),
  icon: 'planet',
  stamp,
  briefing: blurb,
  goals: [
    { id: world, label: `Discover ${world[0].toUpperCase() + world.slice(1)} from orbit` },
    { id: `surface:${world}`, label: 'View the surface close-up' },
    { id: `quiz:${world}`, label: 'Finish the quiz' },
  ],
});

export const missions = [
  planetMission('mercury', 'Sun-skimmer', 'A tiny world racing around the Sun. Visit its craters and cliffs, then prove what you learned.'),
  planetMission('venus', 'Cloud breaker', 'The hottest planet, hiding under acid clouds. Take a closer look, then take the quiz.'),
  planetMission('mars', 'Rust ranger', 'A rusty world of giant volcanoes and ancient rivers. Explore it, then ace its quiz.'),
  planetMission('jupiter', 'Giant tamer', 'The largest planet of all, with a storm wider than Earth. Investigate and report back.'),
  planetMission('saturn', 'Ring rider', 'Billions of icy chunks make the most famous rings in space. Study them, then pass the quiz.'),
  planetMission('uranus', 'Sideways sailor', 'An ice giant rolling around the Sun on its side. Discover why, then finish its quiz.'),
  planetMission('neptune', 'Storm chaser', 'The windiest world, found by mathematics before any telescope. Brave its quiz last.'),
  {
    world: 'moon',
    title: 'The Moon',
    icon: 'moon',
    stamp: 'Crater explorer',
    briefing: 'Land in the Tycho region. Investigate its craters and rocks, then run both of Novi’s mini labs.',
    goals: [
      { id: 'tycho', label: 'Investigate Tycho crater' },
      { id: 'tychoA', label: 'Find neighboring Tycho A' },
      { id: 'breccia', label: 'Examine the impact breccia' },
      { id: 'anorthosite', label: 'Examine the highland rock' },
      { id: 'gravity', label: 'Run the gravity lab' },
      { id: 'impact', label: 'Try the impact experiment' },
    ],
  },
  {
    world: 'sun',
    title: 'The Sun',
    icon: 'sun',
    stamp: 'Sun detective',
    briefing: 'Our star, up close (but not too close). Investigate all four solar discoveries, then solve the Sun quiz.',
    goals: [
      { id: 'photosphere', label: 'Study the photosphere' },
      { id: 'sunspots', label: 'Examine a sunspot' },
      { id: 'prominence', label: 'Watch a solar prominence' },
      { id: 'corona', label: 'Meet the corona' },
      { id: 'solar', label: 'Finish the Sun detective quiz' },
    ],
  },
  {
    world: 'earth',
    title: 'Earth',
    icon: 'earth',
    stamp: 'Globe-trotter',
    briefing: 'Our living planet. Visit all three Asia lookouts and finish a discovery challenge.',
    goals: [
      { id: 'site:merapi', label: 'Visit Mount Merapi' },
      { id: 'site:himalayas', label: 'Visit the Himalayas' },
      { id: 'site:borneo', label: 'Visit Borneo’s rainforests' },
      { id: 'wonder-challenge', label: 'Finish a discovery challenge' },
    ],
  },
];

export function missionStatus(progress, mission) {
  const goals = mission.goals.map(goal => ({ ...goal, complete: progress.has(goal.id) }));
  const done = goals.filter(goal => goal.complete).length;
  return { goals, done, total: goals.length, complete: done === goals.length };
}

// Awards a 'stamp:<world>' entry for every mission whose goals are all done.
// Returns the missions stamped by this call (new stamps only).
export function awardStamps(progress) {
  const awarded = [];
  for (const mission of missions) {
    if (missionStatus(progress, mission).complete && progress.record(`stamp:${mission.world}`)) awarded.push(mission);
  }
  return awarded;
}

export function stampCount(progress) {
  return missions.filter(mission => progress.has(`stamp:${mission.world}`)).length;
}
