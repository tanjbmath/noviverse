// Quiz content for Novi's mini labs. Facts follow the NASA pages linked in
// data/discoveries.js (sources[quizId]); keep questions answerable from each
// world's discovery panel and surface close-up.
export const quizzes = {
  sun: {
    id: 'sun',
    eyebrow: 'NOVI’S MINI LAB · SUN DETECTIVE',
    title: 'What did you discover?',
    outro: 'Hot sunspots, an even hotter corona, and fusion deep inside. There is always more to investigate.',
    link: ['Explore the Sun with NASA', 'https://science.nasa.gov/sun/facts/'],
    questions: [
      { question: 'Why does a sunspot look dark?', choices: ['It is a deep hole.', 'It is cooler than its surroundings.', 'It has no light at all.'], answer: 1, explanation: 'Sunspots are still very hot. Their lower temperature makes them look darker beside the brighter photosphere.' },
      { question: 'Which is hotter?', choices: ['The outer corona', 'The visible photosphere'], answer: 0, explanation: 'The photosphere is about 5,500 °C. The corona can reach about 2 million °C, even though it is farther from the core.' },
      { question: 'What powers the Sun?', choices: ['Burning wood and oxygen', 'Electricity from the planets', 'Nuclear fusion in its core'], answer: 2, explanation: 'Fusion turns hydrogen into helium deep in the core and releases energy. The Sun is not a campfire.' },
    ],
  },
  mercury: {
    id: 'mercury',
    progressId: 'quiz:mercury',
    eyebrow: 'NOVI’S QUIZ · MERCURY',
    title: 'The smallest planet check',
    outro: 'Fast years, wild temperatures, and wrinkled cliffs. Mercury keeps no secrets from you now.',
    link: ['Explore Mercury with NASA', 'https://science.nasa.gov/mercury/facts/'],
    questions: [
      { question: 'How long is one year on Mercury?', choices: ['88 Earth days', '365 Earth days', '24 Earth hours'], answer: 0, explanation: 'Mercury is the closest planet to the Sun, so it has the shortest trip around it: just 88 Earth days.' },
      { question: 'Why does Mercury swing between super hot and super cold?', choices: ['It is slowly on fire', 'It has almost no atmosphere to hold warmth', 'Its core turns off at night'], answer: 1, explanation: 'With almost no atmosphere, heat escapes into space at night and builds up again in daylight.' },
      { question: 'What formed Mercury’s long cliffs?', choices: ['Wind and rain wore them down', 'Space rocks stacked them up', 'The crust wrinkled as its iron core cooled'], answer: 2, explanation: 'As Mercury’s large iron core cooled and contracted, the crust crumpled into towering cliffs called scarps.' },
    ],
  },
  venus: {
    id: 'venus',
    progressId: 'quiz:venus',
    eyebrow: 'NOVI’S QUIZ · VENUS',
    title: 'The cloud-wrapped world check',
    outro: 'Trapped heat, acid clouds, and a backward spin. Venus is a little less mysterious now.',
    link: ['Explore Venus with NASA', 'https://science.nasa.gov/venus/facts/'],
    questions: [
      { question: 'Why is Venus the hottest planet?', choices: ['Its thick atmosphere traps heat', 'It is the closest planet to the Sun', 'It is covered in volcanoes'], answer: 0, explanation: 'A dense carbon-dioxide atmosphere traps heat in a runaway greenhouse effect. Mercury is closer to the Sun, yet Venus is hotter.' },
      { question: 'What are Venus’s clouds made of?', choices: ['Water vapor', 'Cotton candy', 'Sulfuric acid'], answer: 2, explanation: 'Thick clouds of sulfuric-acid droplets hide the ground, so spacecraft map Venus with radar.' },
      { question: 'How does Venus spin?', choices: ['Backward compared with most planets', 'It does not spin at all', 'Perfectly upright and fast'], answer: 0, explanation: 'Venus rotates the opposite way to most planets, so its Sun rises in the west and sets in the east.' },
    ],
  },
  mars: {
    id: 'mars',
    progressId: 'quiz:mars',
    eyebrow: 'NOVI’S QUIZ · MARS',
    title: 'The red planet check',
    outro: 'Rusty dust, a mega volcano, and dry river valleys. Mars has quite a story.',
    link: ['Explore Mars with NASA', 'https://science.nasa.gov/mars/facts/'],
    questions: [
      { question: 'What makes Mars look red?', choices: ['Glowing lava fields', 'Iron-rich rusty dust', 'Red oceans'], answer: 1, explanation: 'Iron in the Martian dust oxidized, the same chemical change that turns iron rusty on Earth.' },
      { question: 'What is Olympus Mons?', choices: ['A volcano about three times taller than Everest', 'The deepest canyon on Mars', 'One of Mars’s two moons'], answer: 0, explanation: 'Olympus Mons is a giant shield volcano, the tallest volcano we know of anywhere.' },
      { question: 'What tells us liquid water once flowed on Mars?', choices: ['It rains there every summer', 'Ancient valley networks on its surface', 'Fish fossils in the dust'], answer: 1, explanation: 'Ancient valleys and river channels show that water once flowed. Today’s Mars is cold and dry, with ice locked in its polar caps.' },
    ],
  },
  jupiter: {
    id: 'jupiter',
    progressId: 'quiz:jupiter',
    eyebrow: 'NOVI’S QUIZ · JUPITER',
    title: 'The giant planet check',
    outro: 'A centuries-old storm and four famous moons. Jupiter earns its crown.',
    link: ['Explore Jupiter with NASA', 'https://science.nasa.gov/jupiter/facts/'],
    questions: [
      { question: 'What is the Great Red Spot?', choices: ['A giant storm wider than Earth', 'A red-hot volcano', 'A hole in the clouds'], answer: 0, explanation: 'The Great Red Spot is a towering storm that has been swirling for centuries.' },
      { question: 'How does Jupiter compare with the other planets?', choices: ['It is the smallest gas giant', 'It is more massive than all the other planets combined', 'It is really a star'], answer: 1, explanation: 'Jupiter is the largest planet in our solar system, with more mass than everything else combined.' },
      { question: 'Who first observed Jupiter’s four largest moons, back in 1610?', choices: ['Isaac Newton', 'Albert Einstein', 'Galileo Galilei'], answer: 2, explanation: 'Galileo Galilei spotted Io, Europa, Ganymede and Callisto with an early telescope.' },
    ],
  },
  saturn: {
    id: 'saturn',
    progressId: 'quiz:saturn',
    eyebrow: 'NOVI’S QUIZ · SATURN',
    title: 'The ringed giant check',
    outro: 'Icy rings, a floatable planet, and a crowd of moons. Saturn is yours now.',
    link: ['Explore Saturn with NASA', 'https://science.nasa.gov/saturn/facts/'],
    questions: [
      { question: 'What are Saturn’s rings made of?', choices: ['One solid hoop of rock', 'Billions of chunks of water ice and rock', 'Streams of glowing fire'], answer: 1, explanation: 'The rings are countless pieces of water ice and rocky debris all orbiting together.' },
      { question: 'Why do people say Saturn could float?', choices: ['Its density is lower than water’s', 'It is hollow inside', 'Its rings act like balloons'], answer: 0, explanation: 'Saturn is mostly light hydrogen and helium, so its average density is lower than liquid water’s.' },
      { question: 'How thick are Saturn’s main rings?', choices: ['Thicker than Earth', 'Typically only tens of meters', 'As tall as a mountain range'], answer: 1, explanation: 'The rings span hundreds of thousands of kilometers across, yet they are remarkably thin.' },
    ],
  },
  uranus: {
    id: 'uranus',
    progressId: 'quiz:uranus',
    eyebrow: 'NOVI’S QUIZ · URANUS',
    title: 'The sideways planet check',
    outro: 'A tipped-over ice giant with 42-year seasons. Uranus is one of a kind.',
    link: ['Explore Uranus with NASA', 'https://science.nasa.gov/uranus/facts/'],
    questions: [
      { question: 'What gives Uranus its calm cyan-blue color?', choices: ['Deep blue oceans', 'Methane gas absorbs red light', 'Blue rocks on the surface'], answer: 1, explanation: 'Methane in the upper atmosphere absorbs red light and reflects blue-green light.' },
      { question: 'How does Uranus travel around the Sun?', choices: ['Spinning nearly on its side', 'Backward', 'Standing perfectly still'], answer: 0, explanation: 'Uranus is tilted about 98°, so it rolls around the Sun. Each pole gets around 42 years of sunlight, then 42 years of darkness.' },
      { question: 'Why is Uranus called an ice giant?', choices: ['It is frozen solid all the way through', 'Its deep interior holds hot, dense fluids of water, ammonia and methane', 'It snows there every day'], answer: 1, explanation: 'Beneath its cold clouds, Uranus holds hot, dense icy fluids. “Ice” refers to those materials, not to frozen water.' },
    ],
  },
  neptune: {
    id: 'neptune',
    progressId: 'quiz:neptune',
    eyebrow: 'NOVI’S QUIZ · NEPTUNE',
    title: 'The windy giant check',
    outro: 'Predicted by mathematics and swept by supersonic winds. Neptune completes your tour.',
    link: ['Explore Neptune with NASA', 'https://science.nasa.gov/neptune/facts/'],
    questions: [
      { question: 'How was Neptune discovered?', choices: ['By mathematical prediction before a telescope spotted it', 'By accident in a photograph', 'By a passing space probe'], answer: 0, explanation: 'Astronomers predicted Neptune’s position from Uranus’s orbit in 1846, then found it with a telescope.' },
      { question: 'How fast can Neptune’s winds blow?', choices: ['About 10 km/h', 'About 2,000 km/h, the fastest in the solar system', 'Neptune has no wind'], answer: 1, explanation: 'Even with faint sunlight, Neptune’s internal heat drives supersonic winds.' },
      { question: 'How long is one year on Neptune?', choices: ['165 Earth years', '12 Earth years', '88 Earth days'], answer: 0, explanation: 'Neptune orbits so far from the Sun that it finished its first full year since discovery only in 2011.' },
    ],
  },
};
