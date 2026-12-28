// Selected v3.0 human annotations. Times are in seconds on the original video.
const cases = [
  {
    "slug": "chase",
    "title": "Mediterranean car chase",
    "domain": "Film",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "T01",
        "severity": "Major",
        "start": 1.2668,
        "end": 3.2668,
        "title": "Unreadable license plates",
        "text": "As the two cars approach the camera, the characters on both front plates blur into shapes that are hard to read as letters or numbers."
      },
      {
        "code": "P04",
        "severity": "Minor",
        "start": 18.3668,
        "end": 19.1334,
        "title": "A chair tips without contact",
        "text": "The black sedan passes a white chair with a visible gap between them. The chair suddenly bends and tips over."
      },
      {
        "code": "P04",
        "severity": "Major",
        "start": 26.9334,
        "end": 27.7001,
        "title": "The swim rings pass through the car",
        "text": "The sedan overlaps the pedestrian and the inflatable rings. Neither the person nor the rings move in response."
      }
    ]
  },
  {
    "slug": "blizzard",
    "title": "Blizzard movie night",
    "domain": "Advertising",
    "model": "Seedance 2.5",
    "issues": [
      {
        "code": "C02",
        "severity": "Minor",
        "start": 20.1668,
        "end": 22.1668,
        "title": "Snow vanishes in a single sip",
        "text": "Watch the hats and eyebrows. As the three friends lift their mugs, the snow disappears from all three of them at once."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 15.6251,
        "end": 15.8751,
        "title": "A mug appears on the shelf",
        "text": "A beige mug suddenly appears on the glass shelf inside the refrigerator. No one puts it there."
      },
      {
        "code": "T01",
        "severity": "Minor",
        "start": 0.0001,
        "end": 2.7918,
        "title": "Garbled news ticker",
        "text": "The headline on the television is readable, but several characters beside it and in the line below have no recognizable form."
      }
    ]
  },
  {
    "slug": "arena",
    "title": "Cyberpunk arena",
    "domain": "Animation & Game",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "P04",
        "severity": "Major",
        "start": 14.1001,
        "end": 15.1334,
        "title": "Glass cracks before impact",
        "text": "Cracks spread across the diamond-patterned window just before the falling robot reaches the glass."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 9.0668,
        "end": 11.6001,
        "title": "The robot vanishes",
        "text": "The armored character disappears in the damaged seating and then reappears intact."
      },
      {
        "code": "T01",
        "severity": "Minor",
        "start": 9.8334,
        "end": 10.8334,
        "title": "Unreadable arena display",
        "text": "The red lettering on the large screen behind the action breaks up into strokes that no longer form readable characters."
      }
    ]
  },
  {
    "slug": "porcelain",
    "title": "Blue-and-white porcelain",
    "domain": "Education",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "T02",
        "severity": "Minor",
        "start": 6.3001,
        "end": 8.8001,
        "title": "Distorted characters",
        "text": "In the vertical inscription on the left, the strokes of the characters 缠 and 连 are malformed."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 16.6334,
        "end": 17.8668,
        "title": "A cloth appears in the potter’s hand",
        "text": "The potter’s bare hand shapes the spinning clay. A square cloth suddenly appears between the hand and the pot, with no visible movement to pick it up."
      },
      {
        "code": "P02",
        "severity": "Major",
        "start": 25.1668,
        "end": 26.9334,
        "title": "A plate balances on its edge",
        "text": "The porcelain plate stands upright on the burning logs. Only a tiny part of its curved rim touches the wood, with no visible support to keep it steady."
      }
    ]
  },
  {
    "slug": "illusion",
    "title": "Flute performance above the clouds",
    "domain": "Film",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "W01",
        "severity": "Minor",
        "start": 9.8334,
        "end": 11.6001,
        "title": "The flutist’s fingers stay still",
        "text": "The woman holds the flute to her lips. Her fingers stay fixed over the same holes throughout the shot."
      },
      {
        "code": "C02",
        "severity": "Minor",
        "start": 17.9001,
        "end": 20.9001,
        "title": "Dry robes after a plunge",
        "text": "Both performers fall into a red pool. As they rise, the woman’s robes turn red while the man’s robes still look dry and white."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 22.6668,
        "end": 23.4334,
        "title": "Two fish merge in midair",
        "text": "Two red-tailed fish swim toward each other in the air. As they meet, their bodies merge into a single fish."
      }
    ]
  },
  {
    "slug": "jersey",
    "title": "The journey of a jersey",
    "domain": "Advertising",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "T01",
        "severity": "Major",
        "start": 2.7668,
        "end": 4.0334,
        "title": "Scrambled lettering",
        "text": "A man holds up a green-and-white jersey. The lettering reads “CRDAO” and “CEFILEY”."
      },
      {
        "code": "C02",
        "severity": "Minor",
        "start": 15.1001,
        "end": 16.1001,
        "title": "A jersey wraps itself",
        "text": "Hands press on the jersey. It becomes a parcel wrapped in brown paper and tied with string, with no visible wrapping or tying."
      },
      {
        "code": "W02",
        "severity": "Minor",
        "start": 18.3668,
        "end": 19.4001,
        "title": "A subtitle appears in the viewfinder",
        "text": "The words “高级赞助商” appear on the phone screen while a guest is filming the gathering. The caption looks like a title added during editing."
      }
    ]
  },
  {
    "slug": "oasis",
    "title": "Riding through the oasis",
    "domain": "Animation & Game",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "C01",
        "severity": "Major",
        "start": 16.1001,
        "end": 17.1334,
        "title": "An oar appears on deck",
        "text": "An upright oar appears on the empty foredeck without anyone placing it there."
      },
      {
        "code": "P03",
        "severity": "Major",
        "start": 17.1334,
        "end": 20.9001,
        "title": "The sail unfurls on its own",
        "text": "The sail opens fully and the boat accelerates. No one is shown hoisting the sail or releasing a line."
      }
    ]
  },
  {
    "slug": "noodles",
    "title": "Bamboo pole noodles",
    "domain": "Education",
    "model": "Wan 3.0",
    "issues": [
      {
        "code": "T01",
        "severity": "Minor",
        "start": 0.0001,
        "end": 3.5334,
        "title": "Three signs, different names",
        "text": "Compare the central sign with the two vertical ones. They identify the same noodle shop, yet the characters disagree and one sign repeats 家."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 22.6668,
        "end": 23.4334,
        "title": "Liquid turns into meat",
        "text": "The metal container appears to hold clear liquid. As it tips, solid pieces of minced meat fall onto the noodles."
      },
      {
        "code": "C01",
        "severity": "Major",
        "start": 26.9334,
        "end": 27.4334,
        "title": "Noodle bundles multiply",
        "text": "One bundle rests on the board. More appear on either side without the chef placing them there."
      }
    ]
  }
];

// Code → [subcategory, number of human issues] across all 180 videos.
const taxonomy = {
  "C01": [
    "Identity Continuity",
    126
  ],
  "C02": [
    "Attribute Continuity",
    60
  ],
  "C03": [
    "Spatial Relations",
    17
  ],
  "P01": [
    "Spatial Geometry & Topology",
    41
  ],
  "P02": [
    "Gravity & Support",
    23
  ],
  "P03": [
    "Motion Dynamics",
    23
  ],
  "P04": [
    "Contact & Forces",
    32
  ],
  "P05": [
    "Material Behavior",
    32
  ],
  "P06": [
    "Fluid Dynamics",
    23
  ],
  "P07": [
    "Optics",
    4
  ],
  "W01": [
    "Object Functions",
    44
  ],
  "W02": [
    "Scene Commonsense",
    31
  ],
  "W03": [
    "Biological Plausibility",
    28
  ],
  "T01": [
    "Text Legibility",
    137
  ],
  "T02": [
    "Text Distortion",
    12
  ]
};

// Paper, Table 2. Columns after method and group are [m-tIoU, F1] for
// Film, Advertising, Education, Animation & Game, Salient, then overall [m-tIoU, P, R, F1].
const results = [
  ["Qwen3.8-Max", "Closed", 7.62, 17.82, 21.2, 40.89, 15.5, 35.34, 7.38, 18.01, 15.95, 32.67, 13.32, 44.13, 21.96, 29.32],
  ["GPT-5.6-Sol", "Closed", 11.06, 20.75, 29.27, 46.59, 20.75, 36.57, 9.34, 26.55, 22.23, 37.66, 18.14, 47.16, 26.22, 33.71],
  ["Claude-Fable-5.2", "Closed", 17.96, 33.03, 31.83, 48.22, 42.59, 49.82, 16.32, 32.17, 33.71, 43.2, 27.93, 35.87, 48.23, 41.14],
  ["Gemini-4-Argon", "Closed", 24.96, 36.43, 45.63, 55.68, 38.84, 57.41, 20.23, 36.36, 39.46, 50.69, 33.12, 48.28, 46.45, 47.34],
  ["InternVL3.5-38B", "Open", 3.77, 12.24, 1.04, 2.26, 1.21, 5.46, 3.32, 12.04, 2.93, 10.49, 2.24, 23.02, 5.06, 8.29],
  ["Kimi-K3.1-Pro", "Open", 4.91, 9.76, 15.61, 33.94, 14.99, 32.46, 2.37, 9.47, 12.31, 27.59, 9.9, 61.64, 14.22, 23.11],
  ["Qwen3.8-27B", "Open", 7.27, 14.91, 18.72, 32.0, 13.88, 26.67, 5.84, 18.5, 14.55, 26.01, 11.78, 34.25, 17.69, 23.33],
  ["Qwen3.5-9B", "Open", 8.8, 10.75, 17.42, 21.26, 10.7, 17.47, 5.93, 11.94, 13.24, 16.25, 10.94, 14.5, 16.43, 15.41],
  ["ProVIDCritic-9B", "Open", 24.62, 35.06, 35.53, 50.88, 28.49, 44.38, 21.25, 34.27, 33.51, 44.01, 27.79, 40.58, 42.18, 41.36],
  ["WorldModelEval", "Agentic", 4.69, 16.67, 15.64, 35.19, 12.5, 28.57, 4.12, 10.71, 11.93, 28.25, 9.59, 70.54, 14.38, 23.88],
  ["AVP", "Agentic", 6.28, 15.64, 21.52, 40.3, 19.59, 37.69, 3.6, 11.46, 16.09, 32.04, 13.32, 48.66, 20.06, 28.41],
  ["Spotlight", "Agentic", 24.74, 26.79, 26.52, 28.61, 22.09, 27.34, 25.81, 31.73, 26.58, 26.92, 24.75, 23.89, 35.86, 28.68],
  ["ProVIDScope", "Agentic", 41.46, 48.1, 50.61, 57.3, 46.03, 56.12, 34.88, 43.96, 52.12, 54.95, 43.6, 49.01, 54.5, 51.61],
  ["Human (Non-expert)", "Human", 53.34, 55.0, 65.1, 71.12, 68.55, 77.84, 57.34, 53.63, 62.46, 63.25, 61.52, 69.69, 62.24, 65.75],
];
