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
    }
  ];

  SH.LEVELS = LEVELS;
})(typeof globalThis !== "undefined" ? globalThis : window);
