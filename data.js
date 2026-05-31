/* Porchlight — seed data for the lost & found pet board.
   Plain JS, attaches everything to window.PL. Loaded before the React app. */
(function () {
  // The neighborhood this hyper-local board covers.
  const NEIGHBORHOOD = "Cedar Hollow";

  // Map coordinates are percentages (0–100) over the stylized neighborhood map.
  // x = left→right, y = top→bottom.

  const LISTINGS = [
    {
      id: "mochi",
      type: "lost",
      status: "active",
      name: "Mochi",
      species: "Cat",
      breed: "Orange tabby",
      sex: "Female",
      traits: ["Orange", "White chest", "Green eyes", "Skittish"],
      desc: "Indoor cat, slipped out the back screen door during the storm. Very shy — won't come to strangers but loves Churu treats. Small notch in left ear.",
      area: "Near Maple & 4th",
      x: 31, y: 38,
      reportedDaysAgo: 4,
      lastCheckInDaysAgo: 0,
      reward: 200,
      person: "Dana R.",
      contact: "dana.r@email.com",
      sightings: [
        { daysAgo: 4, where: "Back garden, Maple St", note: "Last seen squeezing under the Hendersons' fence", x: 31, y: 38 },
        { daysAgo: 2, where: "Under porch, 4th Ave", note: "Neighbor heard meowing around 6am", x: 37, y: 44 },
        { daysAgo: 1, where: "Cedar Hollow Park edge", note: "Possible sighting near the willow — orange cat, ran off", x: 46, y: 55 }
      ]
    },
    {
      id: "biscuit",
      type: "lost",
      status: "active",
      name: "Biscuit",
      species: "Dog",
      breed: "Beagle mix",
      sex: "Male",
      traits: ["Tan & white", "Floppy ears", "Blue collar", "Friendly"],
      desc: "Got spooked by fireworks and bolted from the dog park. Super friendly, will approach for food. Wearing a blue collar but tags fell off last month.",
      area: "Cedar Hollow Park",
      x: 54, y: 60,
      reportedDaysAgo: 2,
      lastCheckInDaysAgo: 0,
      reward: 0,
      person: "Marcus & Tia",
      contact: "555-0142",
      sightings: [
        { daysAgo: 2, where: "Dog park, Cedar Hollow Park", note: "Ran toward the creek path", x: 54, y: 60 },
        { daysAgo: 1, where: "Creek path", note: "Jogger saw a beagle drinking from the creek", x: 64, y: 66 }
      ]
    },
    {
      id: "pepper",
      type: "lost",
      status: "active",
      name: "Pepper",
      species: "Dog",
      breed: "Black Lab",
      sex: "Female",
      traits: ["Black", "Grey muzzle", "Red harness", "Senior"],
      desc: "13-year-old senior, hard of hearing and a bit slow. Wandered from the yard on Birch Lane. On daily medication — please help us find her soon.",
      area: "Birch Lane",
      x: 72, y: 28,
      reportedDaysAgo: 1,
      lastCheckInDaysAgo: 0,
      reward: 150,
      person: "Eleanor V.",
      contact: "555-0199",
      sightings: [
        { daysAgo: 1, where: "Birch Lane front yard", note: "Gate was left open by a delivery", x: 72, y: 28 }
      ]
    },
    {
      id: "luna",
      type: "lost",
      status: "active",
      name: "Luna",
      species: "Cat",
      breed: "Black DSH",
      sex: "Female",
      traits: ["All black", "Yellow eyes", "No collar"],
      desc: "Mostly-indoor cat who likes to nap in garages. Friendly once she trusts you. Please check sheds and garages on Oak Street.",
      area: "Oak Street",
      x: 22, y: 64,
      reportedDaysAgo: 6,
      lastCheckInDaysAgo: 4,
      reward: 0,
      person: "Priya S.",
      contact: "priya.s@email.com",
      sightings: [
        { daysAgo: 6, where: "Oak Street driveway", note: "Didn't come home for dinner", x: 22, y: 64 },
        { daysAgo: 5, where: "Oak & 2nd", note: "Seen crossing toward the school", x: 16, y: 58 }
      ]
    },
    {
      id: "waffles",
      type: "lost",
      status: "active",
      name: "Waffles",
      species: "Dog",
      breed: "Corgi",
      sex: "Male",
      traits: ["Tan & white", "Short legs", "Green collar", "Chubby"],
      desc: "Escaped through a gap in the fence. Food-motivated and will follow anyone with snacks. Answers to his name with a happy bark.",
      area: "Willow Court",
      x: 60, y: 18,
      reportedDaysAgo: 9,
      lastCheckInDaysAgo: 8,
      reward: 100,
      person: "The Okafor family",
      contact: "555-0177",
      sightings: [
        { daysAgo: 9, where: "Willow Court", note: "Last seen in the cul-de-sac", x: 60, y: 18 }
      ]
    },
    {
      id: "shadow",
      type: "lost",
      status: "active",
      name: "Shadow",
      species: "Cat",
      breed: "Grey tabby",
      sex: "Male",
      traits: ["Grey", "White paws", "Flea collar"],
      desc: "Outdoor-savvy tomcat who usually comes back within a day — it's been over a week now and we're worried. Friendly with a loud meow.",
      area: "2nd Avenue",
      x: 14, y: 40,
      reportedDaysAgo: 12,
      lastCheckInDaysAgo: 11,
      reward: 0,
      person: "Greg M.",
      contact: "greg.m@email.com",
      sightings: [
        { daysAgo: 12, where: "2nd Avenue", note: "Didn't come in at night", x: 14, y: 40 }
      ]
    },
    {
      id: "mango",
      type: "found",
      status: "active",
      name: null,
      species: "Cat",
      breed: "Orange tabby",
      sex: "Unknown",
      traits: ["Orange", "White chest", "Skittish", "No collar"],
      desc: "Found an orange tabby hiding under my porch on 4th Ave. Won't let me close but looks well-fed, like someone's pet. Has a small notch in one ear. Putting out food.",
      area: "4th Avenue",
      x: 38, y: 46,
      reportedDaysAgo: 1,
      lastCheckInDaysAgo: 0,
      reward: 0,
      person: "Sam K.",
      contact: "sam.k@email.com",
      sightings: [
        { daysAgo: 1, where: "Under porch, 4th Ave", note: "Still hanging around, eating the food I leave out", x: 38, y: 46 }
      ]
    },
    {
      id: "found-beagle",
      type: "found",
      status: "active",
      name: null,
      species: "Dog",
      breed: "Beagle",
      sex: "Male",
      traits: ["Tan & white", "Floppy ears", "Blue collar", "Friendly"],
      desc: "Friendly beagle followed me home from the creek path. Blue collar, no tags. He's safe and warm at my place — clearly someone's beloved boy. Come get him!",
      area: "Creek path",
      x: 66, y: 68,
      reportedDaysAgo: 1,
      lastCheckInDaysAgo: 0,
      reward: 0,
      person: "Rosa L.",
      contact: "555-0163",
      sightings: [
        { daysAgo: 1, where: "Creek path near the footbridge", note: "Took him in, gave him water", x: 66, y: 68 }
      ]
    },
    {
      id: "found-budgie",
      type: "found",
      status: "active",
      name: null,
      species: "Bird",
      breed: "Budgerigar",
      sex: "Unknown",
      traits: ["Blue & white", "Tame", "Landed on shoulder"],
      desc: "A tame blue budgie landed on my shoulder in the back garden on Elm. Clearly someone's pet — very friendly and talks a little. Keeping it safe indoors.",
      area: "Elm Street",
      x: 80, y: 52,
      reportedDaysAgo: 3,
      lastCheckInDaysAgo: 2,
      reward: 0,
      person: "Hassan A.",
      contact: "hassan.a@email.com",
      sightings: [
        { daysAgo: 3, where: "Back garden, Elm St", note: "Landed on me while I was gardening", x: 80, y: 52 }
      ]
    },
    {
      id: "clementine",
      type: "lost",
      status: "reunited",
      name: "Clementine",
      species: "Dog",
      breed: "Golden Retriever",
      sex: "Female",
      traits: ["Golden", "Pink collar", "Friendly"],
      desc: "Wandered off during a walk near the park.",
      area: "Cedar Hollow Park",
      x: 48, y: 50,
      reportedDaysAgo: 8,
      lastCheckInDaysAgo: 3,
      reward: 0,
      person: "The Nguyens",
      contact: "555-0120",
      reunitedDaysAgo: 3,
      reunitedNote: "Found two streets over, napping on a warm porch. Thank you Cedar Hollow! 💛",
      sightings: [
        { daysAgo: 8, where: "Park entrance", note: "Slipped her leash", x: 48, y: 50 },
        { daysAgo: 3, where: "Sycamore St porch", note: "Reunited!", x: 56, y: 42 }
      ]
    },
    {
      id: "tofu",
      type: "lost",
      status: "reunited",
      name: "Tofu",
      species: "Cat",
      breed: "White DSH",
      sex: "Male",
      traits: ["White", "One blue one green eye", "Bell collar"],
      desc: "Indoor cat that got out overnight.",
      area: "Maple Street",
      x: 28, y: 32,
      reportedDaysAgo: 14,
      lastCheckInDaysAgo: 6,
      reward: 50,
      person: "Jo P.",
      contact: "jo.p@email.com",
      reunitedDaysAgo: 6,
      reunitedNote: "Was hiding in our own basement the whole time! Closing this with relief. 😹",
      sightings: [
        { daysAgo: 14, where: "Maple Street", note: "Got out the window", x: 28, y: 32 }
      ]
    }
  ];

  // Curated lost↔found match hints (id of lost -> id of found, with a confidence note).
  const MATCH_HINTS = {
    mochi: { matchId: "mango", reason: "Orange tabby, white chest, notched ear, skittish — seen one street away on 4th Ave." },
    biscuit: { matchId: "found-beagle", reason: "Friendly beagle, blue collar, no tags — taken in right along the creek path." }
  };

  window.PL = {
    NEIGHBORHOOD,
    LISTINGS,
    MATCH_HINTS
  };
})();
