(function (root) {
  const SH = (root.ShadowHouse = root.ShadowHouse || {});

  const LEVELS = [
    {
      id: 1,
      name: "Front Hall",
      subtitle: "Learn the controls in a quiet room. Keep lamps lit and find 2 clues.",
      hint: "Move with WASD or Arrow keys. Walk to dim lamps to turn them on, grab 2 clues, and exit!",
      timeLimit: 95,
      darknessRate: 20,
      ambientDarkness: 0.72,
      playerSpawn: { x: 95, y: 270 },
      door: { x: 834, y: 244, w: 40, h: 52 },
      walls: [
        { x: 290, y: 18, w: 22, h: 175 },
        { x: 290, y: 345, w: 22, h: 177 },
        { x: 580, y: 120, w: 22, h: 300 }
      ],
      shiftingWalls: [],
      lamps: [
        { id: "1-A", x: 165, y: 130, charge: 100, drainRate: 4.2 },
        { id: "1-B", x: 445, y: 270, charge: 85, drainRate: 4.2 },
        { id: "1-C", x: 730, y: 400, charge: 65, drainRate: 4.2 }
      ],
      breakers: [],
      clues: [
        { x: 195, y: 420, label: "Old Note" },
        { x: 715, y: 115, label: "Brass Key" }
      ],
      wisps: [],
      drafts: [],
      stalker: null
    },
    {
      id: 2,
      name: "Shifting Parlor",
      subtitle: "Walls slide and time ticks down. Keep the parlor lights glowing!",
      hint: "Watch for yellow wall flashes before they move. Beat the 65s countdown!",
      timeLimit: 65,
      darknessRate: 24,
      ambientDarkness: 0.78,
      playerSpawn: { x: 85, y: 270 },
      door: { x: 834, y: 244, w: 40, h: 52 },
      walls: [
        { x: 310, y: 18, w: 22, h: 80 },
        { x: 310, y: 440, w: 22, h: 82 },
        { x: 575, y: 18, w: 22, h: 75 },
        { x: 575, y: 445, w: 22, h: 77 }
      ],
      shiftingWalls: [
        { x1: 310, y1: 105, x2: 310, y2: 280, w: 22, h: 150, period: 5.6, phase: 0 },
        { x1: 575, y1: 280, x2: 575, y2: 105, w: 22, h: 150, period: 5.6, phase: 2.8 }
      ],
      lamps: [
        { id: "2-A", x: 155, y: 115, charge: 100, drainRate: 5.2 },
        { id: "2-B", x: 165, y: 425, charge: 70, drainRate: 5.2 },
        { id: "2-C", x: 445, y: 270, charge: 85, drainRate: 5.2 },
        { id: "2-D", x: 735, y: 130, charge: 55, drainRate: 5.4 }
      ],
      breakers: [],
      clues: [
        { x: 445, y: 95, label: "Parlor Diary" },
        { x: 445, y: 445, label: "Silver Ring" },
        { x: 745, y: 425, label: "Door Latch" }
      ],
      wisps: [],
      drafts: [],
      stalker: null
    },
    {
      id: 3,
      name: "Flickering Dining Hall",
      subtitle: "Shadow wisps dim your lamps! Use Space or E to stun them.",
      hint: "Keep moving around the long table. Press Space or E when a purple wisp gets close!",
      timeLimit: 70,
      darknessRate: 25,
      ambientDarkness: 0.81,
      playerSpawn: { x: 80, y: 440 },
      door: { x: 834, y: 70, w: 40, h: 52 },
      walls: [
        { x: 250, y: 215, w: 400, h: 48 },
        { x: 220, y: 18, w: 22, h: 120 },
        { x: 658, y: 390, w: 22, h: 132 }
      ],
      shiftingWalls: [
        { x1: 350, y1: 110, x2: 520, y2: 110, w: 110, h: 22, period: 6.0, phase: 0 },
        { x1: 520, y1: 365, x2: 350, y2: 365, w: 110, h: 22, period: 6.0, phase: 3.0 }
      ],
      lamps: [
        { id: "3-A", x: 120, y: 115, charge: 90, drainRate: 5.0 },
        { id: "3-B", x: 450, y: 72, charge: 75, drainRate: 5.0 },
        { id: "3-C", x: 450, y: 465, charge: 95, drainRate: 5.0 },
        { id: "3-D", x: 775, y: 420, charge: 65, drainRate: 5.2 }
      ],
      breakers: [],
      clues: [
        { x: 125, y: 265, label: "Candle Cup" },
        { x: 450, y: 310, label: "Guest List" },
        { x: 770, y: 235, label: "Dining Key" }
      ],
      wisps: [
        {
          speed: 82,
          waypoints: [
            { x: 165, y: 135 },
            { x: 740, y: 135 },
            { x: 740, y: 395 },
            { x: 165, y: 395 }
          ]
        }
      ],
      drafts: [],
      stalker: null
    }
  ];

  SH.LEVELS = LEVELS;
})(typeof globalThis !== "undefined" ? globalThis : window);
