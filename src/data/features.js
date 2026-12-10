// Real NASA photographs of what makes each world special.
// Every entry records the NASA Image and Video Library record it came from
// (images.nasa.gov/details/<id>), and each caption is written from that
// record's own description. Nothing here is generated artwork.
// The markers on the globe are placed for the tour: our planets are
// illustrated spheres, not survey maps, so they show that a highlight exists,
// not exactly where it sits.
export const planetFeatures = {
  mercury: [
    {
      id: 'mercury-caloris', title: 'Caloris Basin', kicker: 'Impact basin · 1,550 km across',
      image: 'mercury-caloris.jpg',
      caption: 'One of the largest impact basins in the solar system, ringed by mountains. Smooth plains later flooded much of the bowl. MESSENGER built this global view from orbit.',
      credit: 'NASA / Johns Hopkins University Applied Physics Laboratory / Carnegie Institution of Washington',
      source: 'https://images.nasa.gov/details/PIA13675', sourceLabel: 'NASA · PIA13675',
    },
    {
      id: 'mercury-hokusai', title: 'Hokusai crater', kicker: 'Bright rays of fresh rock',
      image: 'mercury-hokusai.jpg',
      caption: 'Hokusai is 114 km wide, and its rays of freshly crushed rock stretch across much of Mercury. MESSENGER’s oblique views show terraces, central peaks and a frozen sea of impact melt on the floor.',
      credit: 'NASA / Johns Hopkins University Applied Physics Laboratory / Carnegie Institution of Washington',
      source: 'https://images.nasa.gov/details/PIA19406', sourceLabel: 'NASA · PIA19406',
    },
    {
      id: 'mercury-beagle-rupes', title: 'Beagle Rupes', kicker: 'A cliff made by a shrinking planet',
      image: 'mercury-beagle-rupes.jpg',
      caption: 'A rupes is a long cliff. As Mercury’s huge iron core cooled, the planet shrank and its crust crumpled into scarps like this one, some of them a mile high.',
      credit: 'NASA / Johns Hopkins University Applied Physics Laboratory / Carnegie Institution of Washington',
      source: 'https://images.nasa.gov/details/PIA14464', sourceLabel: 'NASA · PIA14464',
    },
  ],
  venus: [
    {
      id: 'venus-maat-mons', title: 'Maat Mons', kicker: 'Volcano · radar view',
      image: 'venus-maat-mons.jpg',
      caption: 'Venus hides under cloud, so Magellan mapped the ground with radar. This 3D view of the volcano Maat Mons is built from that data, with colour added.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA00254', sourceLabel: 'NASA · PIA00254',
    },
    {
      id: 'venus-pancake-domes', title: 'Pancake domes', kicker: 'Flat-topped lava domes',
      image: 'venus-pancake-domes.jpg',
      caption: 'Small domes on the flank of Maat, seen by Magellan’s radar. Very thick, sticky lava pushed up and spread sideways instead of flowing away.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA00487', sourceLabel: 'NASA · PIA00487',
    },
    {
      id: 'venus-cloud-tops', title: 'The cloud deck', kicker: 'Sulfuric acid clouds',
      image: 'venus-cloud-tops.jpg',
      caption: 'Mariner 10’s view of Venus as it sped away in 1974, reprocessed in 2020. The clouds are droplets of sulfuric acid about 60 km above the ground, moving far faster than the planet turns.',
      credit: 'NASA/JPL-Caltech',
      source: 'https://images.nasa.gov/details/PIA23791', sourceLabel: 'NASA · PIA23791',
    },
  ],
  mars: [
    {
      id: 'mars-olympus-mons', title: 'Olympus Mons', kicker: 'The tallest volcano we know',
      image: 'mars-olympus-mons.jpg',
      caption: 'Viking 1’s colour mosaic of Olympus Mons. The volcano is about 600 km across, and its summit caldera stands roughly 24 km above the surrounding plains.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA02982', sourceLabel: 'NASA · PIA02982',
    },
    {
      id: 'mars-valles-marineris', title: 'Valles Marineris', kicker: 'A canyon 3,000 km long',
      image: 'mars-valles-marineris.jpg',
      caption: '102 Viking images stitched into nearly a full hemisphere of Mars. Valles Marineris runs more than 3,000 km and reaches up to 8 km deep.',
      credit: 'NASA/JPL/USGS',
      source: 'https://images.nasa.gov/details/PIA00003', sourceLabel: 'NASA · PIA00003',
    },
    {
      id: 'mars-gale-crater', title: 'Gale crater', kicker: 'Curiosity’s landing site',
      image: 'mars-gale-crater.jpg',
      caption: 'Mars Odyssey’s view of Gale crater. NASA’s Curiosity rover landed here in 2012 and has been climbing the layered mound inside ever since, reading how Mars changed from wetter to cold and dry.',
      credit: 'NASA/JPL-Caltech/ASU',
      source: 'https://images.nasa.gov/details/PIA14290', sourceLabel: 'NASA · PIA14290',
    },
    {
      id: 'mars-polar-cap', title: 'The north polar cap', kicker: 'Water ice and frozen carbon dioxide',
      image: 'mars-polar-cap.jpg',
      caption: 'Mars Global Surveyor’s view of the north polar region, where a canyon called Chasma Boreale almost cuts the ice cap in two. The cap is water ice with layers of dust, topped by frozen carbon dioxide in winter.',
      credit: 'NASA/JPL-Caltech/MSSS',
      source: 'https://images.nasa.gov/details/PIA13163', sourceLabel: 'NASA · PIA13163',
    },
  ],
  jupiter: [
    {
      id: 'jupiter-great-red-spot', title: 'The Great Red Spot', kicker: 'A storm wider than Earth',
      image: 'jupiter-great-red-spot.jpg',
      caption: 'JunoCam’s close pass over the Great Red Spot in July 2017, from about 9,900 km above the clouds. The storm has been raging for centuries.',
      credit: 'NASA/JPL-Caltech/SwRI/MSSS · image processing by Kevin M. Gill (CC BY)',
      source: 'https://images.nasa.gov/details/PIA21395', sourceLabel: 'NASA · PIA21395',
    },
    {
      id: 'jupiter-belts', title: 'Belts and zones', kicker: 'Cloud bands in opposite lanes',
      image: 'jupiter-belts.jpg',
      caption: 'Galileo’s true-colour mosaic across a belt-zone boundary near Jupiter’s equator. Neighbouring bands flow east and west in opposite directions.',
      credit: 'NASA/JPL-Caltech',
      source: 'https://images.nasa.gov/details/PIA00574', sourceLabel: 'NASA · PIA00574',
    },
    {
      id: 'jupiter-polar-cyclones', title: 'Polar cyclones', kicker: 'Storms around the south pole',
      image: 'jupiter-polar-cyclones.jpg',
      caption: 'Cyclones swirl around Jupiter’s south pole, with white oval storms near the edge of the planet. JunoCam took this from 76,600 km above the cloud tops in February 2017.',
      credit: 'NASA/JPL-Caltech/SwRI/MSSS',
      source: 'https://images.nasa.gov/details/PIA21380', sourceLabel: 'NASA · PIA21380',
    },
  ],
  saturn: [
    {
      id: 'saturn-rings', title: 'The rings', kicker: 'Billions of chunks of ice',
      image: 'saturn-rings.jpg',
      caption: 'Cassini’s global natural-colour portrait, assembled from 126 images taken over two hours in October 2004. The rings are countless pieces of water ice and rock, not solid hoops.',
      credit: 'NASA/JPL/Space Science Institute',
      source: 'https://images.nasa.gov/details/PIA06193', sourceLabel: 'NASA · PIA06193',
    },
    {
      id: 'saturn-hexagon', title: 'The north polar hexagon', kicker: 'A six-sided jet stream',
      image: 'saturn-hexagon.jpg',
      caption: 'A six-sided jet stream circles Saturn’s north pole, with smaller storms inside it and the rings in the background. Cassini took this in 2013, as spring reached the north.',
      credit: 'NASA/JPL-Caltech/Space Science Institute',
      source: 'https://images.nasa.gov/details/PIA14646', sourceLabel: 'NASA · PIA14646',
    },
    {
      id: 'saturn-cassini-division', title: 'The Cassini Division', kicker: 'A gap in the rings',
      image: 'saturn-cassini-division.jpg',
      caption: 'The dark gap between the bright B ring and the dimmer A ring is almost as wide as the planet Mercury. Moons clear and sculpt these lanes as they orbit.',
      credit: 'NASA/JPL-Caltech/Space Science Institute',
      source: 'https://images.nasa.gov/details/PIA18365', sourceLabel: 'NASA · PIA18365',
    },
  ],
  uranus: [
    {
      id: 'uranus-voyager', title: 'Only one visitor', kicker: 'Voyager 2 · January 1986',
      image: 'uranus-voyager.jpg',
      caption: 'Voyager 2 is the only spacecraft ever to fly past Uranus. It found a calm blue-green disc with almost no visible detail, wrapped in a deep, cold atmosphere.',
      credit: 'NASA/JPL-Caltech',
      source: 'https://images.nasa.gov/details/PIA18182', sourceLabel: 'NASA · PIA18182',
    },
    {
      id: 'uranus-rings', title: 'Faint dark rings', kicker: 'Seen against the light',
      image: 'uranus-rings.jpg',
      caption: 'Voyager 2 photographed Uranus’s rings backlit by the Sun in January 1986. Nine were known then; more have been found since.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA01977', sourceLabel: 'NASA · PIA01977',
    },
    {
      id: 'uranus-crescent', title: 'A crescent farewell', kicker: 'A view from Earth’s direction',
      image: 'uranus-crescent.jpg',
      caption: 'Voyager 2 looked back at a crescent Uranus after its flyby on 24 January 1986, a view no one on Earth could ever have seen.',
      credit: 'NASA/JPL/USGS',
      source: 'https://images.nasa.gov/details/PIA00346', sourceLabel: 'NASA · PIA00346',
    },
  ],
  neptune: [
    {
      id: 'neptune-dark-spot', title: 'The Great Dark Spot', kicker: 'A storm big enough to swallow Earth',
      image: 'neptune-dark-spot.jpg',
      caption: 'Voyager 2’s last close look at the Great Dark Spot, 45 hours before closest approach in 1989. Feathery white clouds ride the edge of the storm.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA00052', sourceLabel: 'NASA · PIA00052',
    },
    {
      id: 'neptune-storms', title: 'Fast-moving weather', kicker: 'Storms that come and go',
      image: 'neptune-storms.jpg',
      caption: 'Two Voyager 2 images combined: the Great Dark Spot at the top, a second dark spot below, and the bright white cloud nicknamed the Scooter between them.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA00049', sourceLabel: 'NASA · PIA00049',
    },
    {
      id: 'neptune-haze', title: 'A blanket of haze', kicker: 'False-colour Voyager view',
      image: 'neptune-haze.jpg',
      caption: 'Built from three Voyager 2 filters. Bright areas are high haze and cloud that reflect sunlight before it passes through Neptune’s methane-rich air.',
      credit: 'NASA/JPL',
      source: 'https://images.nasa.gov/details/PIA00057', sourceLabel: 'NASA · PIA00057',
    },
  ],

  moon: [
    {
      id: 'moon-tycho-peak', title: 'Tycho’s central peak', kicker: 'Sunrise on the crater floor',
      image: 'moon-tycho-peak.jpg',
      caption: 'The Lunar Reconnaissance Orbiter caught this sunrise view of Tycho on 10 June 2011. The crater is about 82 km wide, its central peak stands roughly 2 km above the floor, and the peak complex spans about 15 km.',
      credit: 'NASA Goddard / Arizona State University',
      source: 'https://images.nasa.gov/details/GSFC_20171208_Archive_e001873', sourceLabel: 'LRO',
    },
    {
      id: 'moon-tycho-rays', title: 'A crater with bright rays', kicker: 'Galileo · 7 December 1992',
      image: 'moon-tycho-rays.jpg',
      caption: 'Galileo took this portrait of the Moon on its way to Jupiter in December 1992. The bright rayed crater near the bottom is Tycho, whose fresh ejecta still streaks across the near side more than a hundred million years after the impact.',
      credit: 'NASA/JPL/USGS',
      source: 'https://images.nasa.gov/details/PIA00405', sourceLabel: 'PIA00405',
    },
    {
      id: 'moon-mare-imbrium', title: 'Wrinkle ridges', kicker: 'Ridges across a lunar sea',
      image: 'moon-mare-imbrium.jpg',
      caption: 'A northeast-trending wrinkle ridge cuts across the plains of Mare Imbrium in this Lunar Reconnaissance Orbiter image. The dark, smooth plains are the lunar maria, and wrinkle ridges are the long, low buckles that run through them.',
      credit: 'NASA/GSFC/Arizona State University',
      source: 'https://images.nasa.gov/details/PIA12931', sourceLabel: 'PIA12931',
    },
    {
      id: 'moon-luna-17', title: 'A rover still up there', kicker: 'Luna 17 · Lunokhod 1 · 1970',
      image: 'moon-luna-17.jpg',
      caption: 'The Lunar Reconnaissance Orbiter spotted the Soviet lander Luna 17 still sitting on Mare Imbrium, where it set down the Lunokhod 1 rover in November 1970. The arrow marks the lander; the scale bar spans 100 m.',
      credit: 'NASA/GSFC/Arizona State University',
      source: 'https://images.nasa.gov/details/PIA12967', sourceLabel: 'PIA12967',
    },
  ],
  sun: [
    {
      id: 'sun-sunspots', title: 'A returning sunspot', kicker: 'Active region AR2665',
      image: 'sun-sunspots.jpg',
      caption: 'Sunspot AR2665 rotated out of view and then came back about two weeks later, smaller than before. The Solar Dynamics Observatory recorded its return in early August 2017. Sunspots can last from days to months.',
      credit: 'NASA/GSFC/Solar Dynamics Observatory',
      source: 'https://images.nasa.gov/details/PIA21873', sourceLabel: 'PIA21873',
    },
    {
      id: 'sun-prominence', title: 'A prominence at the edge', kicker: 'Plasma held by magnetic fields',
      image: 'sun-prominence.jpg',
      caption: 'A prominence is a loop of cooler plasma held above the Sun’s surface by magnetic fields. The still here is SDO’s view of one at the limb on 25-26 June 2017. The clip shows the “Phoenix” eruption of 21 April 2015, when a wing-like prominence lifted off over about six hours, seen in 171 (gold) and 304 (orange) angstrom light.',
      video: {
        file: 'sun-prominence-2015.mp4',
        credit: 'NASA/GSFC/Solar Dynamics Observatory',
        source: 'https://images.nasa.gov/details/GSFC_20150501_SDO_m11864_Phoenix', sourceLabel: 'Phoenix eruption',
        note: '25-second silent excerpt of NASA Goddard’s “Phoenix Prominence Eruption” video.',
      },
      credit: 'NASA/GSFC/Solar Dynamics Observatory',
      source: 'https://images.nasa.gov/details/PIA21768', sourceLabel: 'PIA21768',
    },
    {
      id: 'sun-corona', title: 'The corona in eclipse', kicker: 'Diamond ring · 21 August 2017',
      image: 'sun-corona.jpg',
      caption: 'During totality the Moon covers the Sun’s bright face and the faint corona comes into view. This diamond-ring moment, as the last sunlight passed through valleys on the Moon’s limb, was photographed during the eclipse of 21 August 2017.',
      credit: 'NASA / Carla Thomas',
      source: 'https://images.nasa.gov/details/AFRC2017-0233-009', sourceLabel: 'Eclipse 2017',
    },
    {
      id: 'sun-coronal-loops', title: 'Coronal loops', kicker: 'Field lines above an active region',
      image: 'sun-coronal-loops.jpg',
      caption: 'Bright loops trace the magnetic field above an active region in June 2018. The Solar Dynamics Observatory’s extreme-ultraviolet view shows ionized iron at about a million degrees flowing along those field lines.',
      credit: 'NASA/GSFC/Solar Dynamics Observatory',
      source: 'https://images.nasa.gov/details/PIA22508', sourceLabel: 'PIA22508',
    },
  ],
  earth: [
    {
      id: 'earth-great-barrier-reef', title: 'The Great Barrier Reef', kicker: '2,000 km of reefs, from orbit',
      image: 'earth-great-barrier-reef.jpg', lat: -18.3, lon: 147.7,
      caption: 'From shuttle mission STS-48 in September 1991: the Great Barrier Reef runs roughly 2,000 km along Australia’s northeast coast, built from thousands of individual reefs that mark the edge of the continental shelf. This is its southern part, Swain Reef.',
      credit: 'NASA',
      source: 'https://images.nasa.gov/details/sts048-151-250', sourceLabel: 'STS-48',
    },
    {
      id: 'earth-hurricane-helene', title: 'Hurricane Helene', kicker: 'From the space station',
      image: 'earth-hurricane-helene.jpg', lat: 28.0, lon: -88.0,
      caption: 'Hurricane Helene is pictured from the International Space Station on 25 September 2024, as the station orbited about 257 miles above the Gulf of Mexico off the coast of Mississippi.',
      credit: 'NASA',
      source: 'https://images.nasa.gov/details/iss072e001650', sourceLabel: 'ISS',
    },
    {
      id: 'earth-himalayas', title: 'The Himalaya from orbit', kicker: 'Rain shadow over Tibet',
      image: 'earth-himalayas.jpg', lat: 28.0, lon: 87.0,
      caption: 'Shuttle Atlantis looked southeast across Tibet, Nepal and India in November 1994. Mount Everest sits at the left of the range and Annapurna at the right, with the dry plateau of Tibet beyond them in the mountains’ rain shadow.',
      credit: 'NASA',
      source: 'https://images.nasa.gov/details/sts066-158-181', sourceLabel: 'STS-66',
    },
    {
      id: 'earth-nile-at-night', title: 'The Nile at night', kicker: 'City lights along the river',
      image: 'earth-nile-at-night.jpg', lat: 30.0, lon: 31.2,
      caption: 'The day-night band on the Suomi NPP satellite caught the Nile valley and delta on 13 October 2012. Less than 5 percent of Egypt’s land area holds about 97 percent of its people, and the city lights trace that ribbon along the river.',
      credit: 'NASA Earth Observatory',
      source: 'https://images.nasa.gov/details/GSFC_20171208_Archive_e001586', sourceLabel: 'Suomi NPP',
    },
  ],
};

export const featuresFor = id => planetFeatures[id] || [];
