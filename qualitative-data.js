// For Mech Passenger, GPT-5.6-Sol and Claude Fable 5.2 each localized their Figure 8 description.
// Expert text retains the English annotation. Optional displayText is a condensed rendering.
// Scope includes only accurate matches. Times are in seconds.
const qualitativeCases = [
  {
    "slug": "mech",
    "title": "Mech Passenger",
    "domain": "Animation & Game",
    "model": "Wan 3.0",
    "duration": 28.0,
    "focus": "issue_002",
    "expert": [
      {
        "id": "issue_001",
        "code": "P01",
        "start": 2.266766666666667,
        "end": 7.066766666666666,
        "frames": [
          9,
          28
        ],
        "text": "During the interaction between two blue holographic human figures, when the upper figure presses down on the lower figure, obvious spatial overlap and mutual penetration occur between their arms, torsos, and legs."
      },
      {
        "id": "issue_002",
        "code": "P02",
        "start": 17.133433333333333,
        "end": 27.966766666666665,
        "frames": [
          68,
          111
        ],
        "text": "A little girl in blue clothing rides straddling the shoulder and upper back of a walking mech. The mech's surface is a smooth, hard armored structure, with no seat, handrails, safety belt, or any visible securing device seen. The girl's legs hang down naturally, and her hands rest only lightly on the edge of the mech's shoulders, without forming an effective grip. Throughout the mech's continuous walking, stair climbing, and turning, the girl's body remains attached to the mech's back at all times, showing no relative displacement, swaying, or tendency to slide due to gravity or inertia."
      },
      {
        "id": "issue_003",
        "code": "T01",
        "start": 12.6001,
        "end": 17.4001,
        "frames": [
          50,
          69
        ],
        "text": "The subtitles at the bottom of the video sequentially display “你你女是他们了好X的啊了”, “他是是你的时啊吗”, and “你来吗了”. These texts are all jumbled combinations of logically unrelated Chinese characters and letters, with broken sentence structures and incoherent semantics that cannot form valid textual content, constituting obvious garbled text or pseudo-text generation errors."
      }
    ],
    "gpt": [
      {
        "id": 0,
        "code": "T01",
        "start": 12.6001,
        "end": 14.1001,
        "frames": [
          50,
          56
        ],
        "text": "The subtitle at the bottom reads “你你女是他们了好X的啊了”. It mixes the letter X with a sequence of Chinese characters that makes no sense, rendering the main dialogue unreadable.",
        "match": "issue_003",
        "partial": null,
        "summary": "The subtitle mixes the letter X with Chinese characters that do not form a coherent sentence."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 14.6001,
        "end": 15.633433333333333,
        "frames": [
          58,
          62
        ],
        "text": "The subtitle at the bottom reads “他是是你的时啊吗”. The repeated and jumbled characters do not form a coherent sentence, so the main dialogue is unintelligible.",
        "match": "issue_003",
        "partial": null,
        "summary": "Repeated and misplaced characters in the subtitle make the main line of dialogue impossible to understand."
      },
      {
        "id": 2,
        "code": "C01",
        "start": 9.833433333333334,
        "end": 10.066766666666666,
        "frames": [
          39,
          40
        ],
        "text": "In one frame, the mech is alone. In the next, the girl is already behind its shoulder. No visible movement explains how she entered the scene or reached that position.",
        "match": null,
        "partial": null,
        "summary": "The girl suddenly appears behind the mech’s shoulder with no sign of her entering the frame.",
        "differentFrom": "issue_002",
        "captionSource": "Figure 8",
        "timingSource": "gpt-5.6-sol"
      }
    ],
    "claude": [
      {
        "id": 0,
        "code": "T01",
        "start": 12.6001,
        "end": 17.4001,
        "frames": [
          50,
          69
        ],
        "text": "The subtitles at the bottom of the screen read “你你女是他们了好X的啊了”, “他是是你的吋啊吗” and “你来吗了” in succession. The characters are jumbled and repeated, and the word order makes the sentences incoherent.",
        "match": "issue_003",
        "partial": null,
        "summary": "Repeated characters and scrambled word order make the subtitles at the bottom of the screen unintelligible."
      },
      {
        "id": 1,
        "code": "C02",
        "start": 2.766766666666667,
        "end": 3.266766666666667,
        "frames": [
          11,
          13
        ],
        "text": "As the standing luminous figure leans over the fallen one, its torso and head abruptly reverse direction between adjacent frames. Its head jumps from the upper center of the frame to the right, with no continuous turning motion of the body.",
        "match": null,
        "partial": "issue_001",
        "summary": "The standing figure’s head jumps to the right as its torso abruptly reverses direction between frames."
      },
      {
        "id": 2,
        "code": "C01",
        "start": 5.8001,
        "end": 6.8001,
        "frames": [
          23,
          27
        ],
        "text": "The luminous figure pressing down on the fallen figure initially stands upright with both arms outstretched. In the same continuous shot, it turns into another prone body overlapping the first. The number and positions of the heads and limbs no longer correspond to the two figures, whose identities abruptly become unclear.",
        "match": "issue_001",
        "partial": null,
        "summary": "The standing figure suddenly becomes a second prone body, making it unclear which limbs belong to which figure."
      },
      {
        "id": 3,
        "code": "P03",
        "start": 19.4001,
        "end": 20.9001,
        "frames": [
          77,
          83
        ],
        "text": "As the mech carries the girl up the stairs, it slides forward without lifting its legs in turn. The resulting contact between its feet and the steps is physically implausible.",
        "match": null,
        "partial": null,
        "summary": "Carrying the girl on its back, the mech slides up the stairs without taking alternating steps.",
        "differentFrom": "issue_002",
        "captionSource": "Figure 8",
        "timingSource": "claude-fable-5-2"
      },
      {
        "id": 4,
        "code": "P01",
        "start": 5.8001,
        "end": 7.066766666666666,
        "frames": [
          23,
          28
        ],
        "text": "As the two luminous figures fall, their torsos and legs intersect. One figure’s leg protrudes from the other’s torso. The outlines of their limbs merge, making it impossible to distinguish where one body ends and the other begins.",
        "match": "issue_001",
        "partial": null,
        "summary": "As the two luminous figures fall, one figure’s leg emerges through the other’s torso and their outlines merge."
      }
    ],
    "gemini": [
      {
        "id": 0,
        "code": "T01",
        "start": 12.6001,
        "end": 15.633433333333333,
        "frames": [
          50,
          62
        ],
        "text": "The subtitles at the bottom of the frame show “你你女是他们了好X的啊了” followed by “他是是你的吋啊吗”. The word order is jumbled and the characters do not form meaningful sentences, making the main text unintelligible.",
        "match": "issue_003",
        "partial": null,
        "summary": "Two successive subtitles contain Chinese characters in the wrong order, obscuring the meaning of the dialogue."
      }
    ],
    "scope": [
      {
        "id": 1,
        "code": "P01",
        "start": 2.5334333333333334,
        "end": 5.8001,
        "frames": [
          10,
          23
        ],
        "text": "As the two holographic figures interact, the legs of the standing figure intersect the torso of the fallen figure. In frames 11–15, for example, both legs extend into the other figure’s body. Two distinct figures occupy the same space, violating basic spatial geometry and topology.",
        "match": "issue_001",
        "partial": null,
        "summary": "The standing hologram’s legs pass through the torso of the figure lying on the ground."
      },
      {
        "id": 2,
        "code": "P02",
        "start": 16.133433333333333,
        "end": 25.7001,
        "frames": [
          64,
          102
        ],
        "text": "The girl rides on the mech’s shoulder and back with her legs dangling. There is no apparent support, handhold or restraint. As the mech walks and turns, for instance in frames 66–68, her torso barely moves relative to it or reacts to inertia. Steadying herself with her hands alone would leave her at risk of slipping. This finding is uncertain because the science fiction setting could allow for an invisible mechanism such as magnetic attachment.",
        "timingSource": "author",
        "reported": {
          "start": 10.066766666666666,
          "end": 17.133433333333333,
          "frames": [
            40,
            68
          ]
        },
        "match": "issue_002",
        "partial": null,
        "summary": "The girl barely shifts as the mech walks and turns, despite her dangling legs and the lack of any visible restraint."
      },
      {
        "id": 4,
        "code": "T01",
        "start": 12.6001,
        "end": 15.866766666666667,
        "frames": [
          50,
          63
        ],
        "text": "The subtitles at the bottom read “你你女是他们了好X的啊了” in frames 50–57 and “他是是你的时啊吗” in frames 58–63. The unrelated characters and letters form broken, incoherent sentences. The resulting text is garbled and conveys no meaningful information.",
        "match": "issue_003",
        "partial": null,
        "summary": "Two consecutive subtitles combine unrelated Chinese characters and letters into fragments that convey no intelligible dialogue."
      }
    ]
  },
  {
    "slug": "mug",
    "title": "Blizzard Movie Night",
    "domain": "Advertising",
    "model": "Seedance 2.5",
    "duration": 30.041666666666668,
    "focus": "issue_003",
    "video": "blizzard",
    "transition": {
      "first": 347,
      "before": 376,
      "after": 377,
      "fps": 24.0
    },
    "expert": [
      {
        "id": "issue_001",
        "code": "T01",
        "start": 0.0001,
        "end": 2.7917666666666667,
        "frames": [
          0,
          11
        ],
        "text": "At the beginning of the video, in the red news ticker at the bottom of the TV screen, apart from “五十年一遇特大暴雪”, the auxiliary text on the left and below appears as unrecognizable pseudo-characters and garbled text, carrying no valid textual meaning.",
        "displayText": "The TV headline “五十年一遇特大暴雪” is legible, but the smaller text to its left and below it is garbled."
      },
      {
        "id": "issue_002",
        "code": "C02",
        "start": 20.166766666666664,
        "end": 22.166766666666664,
        "frames": [
          80,
          88
        ],
        "text": "Three people in winter clothing sit on an indoor sofa, holding cups and drinking. Their faces, eyebrows, and hats are covered with white snow. During drinking, as the cup rims approach their mouths, the snow on all three people's faces and hats completely disappears synchronously within a very short time, without showing any physical process such as melting, dripping, or wiping."
      },
      {
        "id": "issue_003",
        "code": "C01",
        "start": 15.6251,
        "end": 15.8751,
        "frames": [
          62,
          63
        ],
        "text": "In a continuous shot, a beige mug appears out of thin air on the glass shelf of the refrigerator without any placement process."
      }
    ],
    "gpt": [
      {
        "id": 0,
        "code": "C03",
        "start": 18.416766666666664,
        "end": 20.166766666666664,
        "frames": [
          73,
          80
        ],
        "text": "In the overhead shot, four pairs of gloved hands each take a mug. In the next shot, only the three guests on the sofa hold mugs. The fourth person, a woman, has none. The video leaves the fourth mug and its holder unaccounted for.",
        "match": null,
        "partial": null,
        "summary": "Four pairs of gloved hands take four mugs, yet only three people have mugs in the next shot."
      },
      {
        "id": 1,
        "code": "C02",
        "start": 20.166766666666664,
        "end": 22.416766666666664,
        "frames": [
          80,
          89
        ],
        "text": "Large patches of white frost quickly disappear from the face, beard and glasses of the man on the left as he drinks. His clothes, hat and posture remain unchanged throughout the shot. Nothing visibly removes the frost.",
        "match": "issue_002",
        "partial": null,
        "summary": "As the man on the left drinks, the frost on his face, beard and glasses disappears."
      },
      {
        "id": 2,
        "code": "C02",
        "start": 20.166766666666664,
        "end": 22.416766666666664,
        "frames": [
          80,
          89
        ],
        "text": "As the man on the right drinks, all the white frost on his eyebrows and face quickly disappears in one continuous shot. His clothing, hat and grip on the mug remain consistent. The frost neither visibly melts nor gets wiped away.",
        "match": "issue_002",
        "partial": null,
        "summary": "As the man on the right drinks, the white frost on his eyebrows and face vanishes."
      },
      {
        "id": 3,
        "code": "C02",
        "start": 20.166766666666664,
        "end": 22.416766666666664,
        "frames": [
          80,
          89
        ],
        "text": "White frost disappears from the beret, hair and face of the woman in the middle as she drinks. Her clothing and the way she holds the mug remain consistent throughout the shot. Nothing visibly removes the frost.",
        "match": "issue_002",
        "partial": null,
        "summary": "Frost disappears from the woman’s beret, hair and face while she drinks between the two men."
      }
    ],
    "claude": [
      {
        "id": 0,
        "code": "C01",
        "start": 23.708433333333332,
        "end": 24.958433333333332,
        "frames": [
          94,
          99
        ],
        "text": "In a continuous shot, a hand touches the yellow-green knit cap worn by the man on the left. The cap turns into a falling blur of color and vanishes, revealing his bald head. No one holds the cap or sets it down anywhere.",
        "match": null,
        "partial": null,
        "summary": "A hand touches the man’s yellow-green knit cap. The cap becomes a blur and vanishes, leaving his head bare."
      },
      {
        "id": 1,
        "code": "C01",
        "start": 18.416766666666664,
        "end": 23.208433333333332,
        "frames": [
          73,
          92
        ],
        "text": "In an overhead view of the table, four gloved hands each take one of the four mugs. In the next shot, the three people on the sofa hold a mug each. The fourth person, a woman seated in a chair, has both hands empty. The fourth mug is unaccounted for.",
        "match": null,
        "partial": null,
        "summary": "Four gloved hands each take a mug, but only the three people on the sofa have mugs afterward."
      },
      {
        "id": 2,
        "code": "P06",
        "start": 16.6251,
        "end": 18.166766666666664,
        "frames": [
          66,
          72
        ],
        "text": "A thick stream of chocolate milk pours from the bottle into the mug for several frames. The liquid level in the bottle never falls. The amount left in the bottle is inconsistent with the amount poured out.",
        "match": null,
        "partial": null,
        "summary": "The level of chocolate milk in the bottle stays constant as a thick stream pours into the mug."
      },
      {
        "id": 3,
        "code": "C02",
        "start": 9.833433333333332,
        "end": 12.6251,
        "frames": [
          39,
          50
        ],
        "text": "At the door, the man on the right wears a dark blue scarf and a dark gray-blue hat. Both turn a much lighter gray-blue in the sofa shot. At the same time, the dog shifts position in the arms of the woman in the middle, and the colors of all three people’s clothes change. The man’s clothing changes color within a continuous sequence.",
        "match": null,
        "partial": null,
        "summary": "The scarf and hat of the man on the right turn a much lighter gray-blue between shots."
      },
      {
        "id": 4,
        "code": "C01",
        "start": 23.208433333333332,
        "end": 25.958433333333332,
        "frames": [
          92,
          103
        ],
        "text": "In the wide shot of the living room, three people hold two beige mugs and one red mug between them. The coffee table holds only a bowl of snacks. The shot cuts to a close-up of the product. The three people are still in the background, but two beige mugs, a red mug and a white mug now sit on the table in the foreground. Both the number and the positions of the mugs change between shots.",
        "match": null,
        "partial": null,
        "summary": "Three people hold three mugs, then four mugs appear on the coffee table in the product close-up."
      }
    ],
    "gemini": [
      {
        "id": 0,
        "code": "T02",
        "start": 0.0001,
        "end": 2.7917666666666667,
        "frames": [
          0,
          11
        ],
        "text": "The text “五十年一遇特大暴雪” on the red banner at the bottom of the TV screen has merged and broken strokes that distort the structure of the characters.",
        "match": null,
        "partial": "issue_001",
        "summary": "Broken and merged strokes distort the Chinese headline on the red banner at the bottom of the TV screen."
      },
      {
        "id": 1,
        "code": "C01",
        "start": 15.3751,
        "end": 15.8751,
        "frames": [
          61,
          63
        ],
        "text": "In one continuous shot, a beige mug appears out of nowhere on the glass shelf inside the refrigerator. No one is shown placing it there.",
        "timingSource": "clip",
        "reported": {
          "start": 15.6251,
          "end": 15.8751,
          "frames": [
            62,
            63
          ]
        },
        "match": "issue_003",
        "partial": null,
        "summary": "A beige mug suddenly appears on the glass refrigerator shelf without anyone putting it there."
      },
      {
        "id": 2,
        "code": "W01",
        "start": 15.8751,
        "end": 16.1251,
        "frames": [
          63,
          64
        ],
        "text": "The woman opens the chocolate milk bottle by pulling the threaded cap straight up. She never twists it to unscrew it, which is how a screw cap normally opens.",
        "match": null,
        "partial": null,
        "summary": "The woman pulls the screw cap straight off the chocolate milk bottle without twisting it."
      },
      {
        "id": 3,
        "code": "P06",
        "start": 16.6251,
        "end": 18.166766666666664,
        "frames": [
          66,
          72
        ],
        "text": "The woman pours a steady stream of chocolate milk from the glass bottle into the mug, yet the level inside the bottle stays constant throughout the pour.",
        "match": null,
        "partial": null,
        "summary": "The chocolate milk level in the glass bottle stays unchanged as the woman fills the mug."
      },
      {
        "id": 4,
        "code": "C01",
        "start": 28.7501,
        "end": 29.2501,
        "frames": [
          114,
          116
        ],
        "text": "In one continuous shot, the three people on the sofa in the background and the room’s furnishings gradually dissolve for no apparent reason. A dark, snowy landscape takes their place.",
        "match": null,
        "partial": null,
        "summary": "The three people on the sofa and the living room furnishings fade into a dark, snowy landscape."
      }
    ],
    "scope": [
      {
        "id": 0,
        "code": "C01",
        "start": 15.6251,
        "end": 16.1251,
        "frames": [
          62,
          64
        ],
        "text": "In a continuous shot from inside the refrigerator, only the chocolate milk bottle is visible in the foreground in frame 63. The woman’s grip on the bottle stays the same. In frame 64, a beige mug suddenly appears on the shelf in front of the bottle. The unexplained appearance of an object breaks spatiotemporal continuity.",
        "timingSource": "clip",
        "reported": {
          "start": 15.8751,
          "end": 16.1251,
          "frames": [
            63,
            64
          ]
        },
        "match": "issue_003",
        "partial": null,
        "summary": "A beige mug appears in front of the chocolate milk bottle while the woman keeps holding the bottle in place."
      },
      {
        "id": 3,
        "code": "T01",
        "start": 0.0001,
        "end": 2.7917666666666667,
        "frames": [
          0,
          11
        ],
        "text": "At the start of the video, the red news ticker at the bottom of the TV screen displays the headline “五十年一遇特大暴雪”. The smaller text to its left and below it consists of unrecognizable pseudo-characters and garbled text that convey no meaning.",
        "match": "issue_001",
        "partial": null,
        "summary": "The smaller text to the left of and below the blizzard headline on the TV news ticker is unreadable."
      }
    ]
  },
  {
    "slug": "lacquer",
    "title": "Lacquerware Restoration",
    "domain": "Education",
    "model": "Wan 3.0",
    "duration": 28.0,
    "focus": "issue_001",
    "video": "text",
    "expert": [
      {
        "id": "issue_001",
        "code": "C01",
        "start": 21.666766666666668,
        "end": 22.433433333333333,
        "frames": [
          86,
          89
        ],
        "text": "In the frame, a hand holding a syringe places the needle above a groove on an object's surface. Subsequently, the syringe instantly turns into a cotton swab, and the hand's grip changes simultaneously, while the background and the black object remain stationary. The white glove on the same right hand also disappears out of thin air without any process, turning into a bare hand."
      },
      {
        "id": "issue_002",
        "code": "W02",
        "start": 22.166766666666668,
        "end": 22.933433333333333,
        "frames": [
          88,
          91
        ],
        "text": "On the left side of the frame, a cotton swab is shown standing vertically on a smooth lacquered/wooden frame. Without any visible glue, base, or external support, the cotton swab cannot maintain this unstable vertical balance on a smooth, hard surface under the influence of gravity."
      },
      {
        "id": "issue_003",
        "code": "T01",
        "start": 17.133433333333333,
        "end": 19.4001,
        "frames": [
          68,
          77
        ],
        "text": "In the frames after the screen is erected, the gold couplet text on the right border of the screen is clearly visible, but its content consists of meaningless character combinations such as \"折报千大陇全四\", which cannot form a coherent sentence or valid textual information; this is an obvious pseudo-character and garbled text issue."
      },
      {
        "id": "issue_004",
        "code": "T01",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "In a close-up shot of repairing the edge of a lacquerware object, the golden characters on the vessel's surface (such as \"水桂陶按...\") have clear glyph shapes, but their horizontal arrangement cannot form meaningful words or phrases; they are meaningless erroneous character combinations generated by AI."
      },
      {
        "id": "issue_005",
        "code": "T02",
        "start": 6.3001,
        "end": 9.833433333333334,
        "frames": [
          25,
          39
        ],
        "text": "The subtitle text displayed on the right side of the frame reads “薄片·只能摁、不能顶”. The glyph structure of the character “摁” is incorrect: in standard Chinese, this character should be composed of “扌” and “恩”, whereas the character shown in the frame contains extra construction in its component structure or strokes, constituting an obvious typo."
      },
      {
        "id": "issue_006",
        "code": "C03",
        "start": 14.366766666666667,
        "end": 17.133433333333333,
        "frames": [
          57,
          68
        ],
        "text": "A rectangular wooden board lies flat on a table, with its long side extending along the depth direction of the frame. As a person lifts and stands it upright, the object's length-to-width ratio abruptly changes: the long side originally extending in the depth direction becomes the shorter width after being stood up, while the originally shorter transverse side becomes the longer height. The object's geometric dimensions undergo an impossible physical deformation during the motion."
      }
    ],
    "gpt": [
      {
        "id": 0,
        "code": "T01",
        "start": 5.8001,
        "end": 9.833433333333334,
        "frames": [
          23,
          39
        ],
        "text": "The instructional subtitle at the top reads “薄片·只能撬、不能顶”. The components of “撬” are combined incorrectly, so the character is unreadable as standard Chinese. This obscures a key part of the instruction.",
        "match": "issue_005",
        "partial": null,
        "summary": "A malformed character in the subtitle at the top of the frame obscures a key instruction."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 17.133433333333333,
        "end": 19.4001,
        "frames": [
          68,
          77
        ],
        "text": "Several columns of gold lettering on the left and right borders of the wooden panel contain sequences of incorrectly combined characters. They do not form recognizable, coherent Chinese text.",
        "match": "issue_003",
        "partial": null,
        "summary": "The gold inscriptions on both sides of the wooden panel contain strings of characters that make no sense in Chinese."
      },
      {
        "id": 2,
        "code": "T01",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "Several columns of gold lettering on the front of the wooden panel mix unrelated characters such as “水、桂、陶、撬、芙、德”. They form no intelligible sentences or meaningful text.",
        "match": "issue_004",
        "partial": null,
        "summary": "The gold characters on the front of the wooden panel do not form a coherent phrase."
      }
    ],
    "claude": [
      {
        "id": 0,
        "code": "C01",
        "start": 14.366766666666667,
        "end": 18.133433333333333,
        "frames": [
          57,
          72
        ],
        "text": "Six people lift the screen in a continuous shot. Initially, three people in white coats support it on the right. As the screen rises, only one man is left holding the frame on that side. The other two disappear without being seen leaving. A woman supporting the screen on the left also vanishes at the bottom of the frame. The number of people changes abruptly.",
        "match": null,
        "partial": "issue_006",
        "summary": "As the screen rises, two people on the right and a woman on the left disappear from view."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 17.133433333333333,
        "end": 19.4001,
        "frames": [
          68,
          77
        ],
        "text": "The vertical gold inscriptions on both borders of the upright screen consist of several unrecognizable imitations of Chinese characters. The strokes are incorrectly structured, the text is unintelligible, and the shapes of the characters change across frames.",
        "match": "issue_003",
        "partial": null,
        "summary": "The gold inscriptions on both sides of the upright screen contain malformed characters that change from frame to frame."
      },
      {
        "id": 2,
        "code": "T01",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "In the close-up, several large gold characters on the border of the screen resemble Chinese characters but have malformed structures. Their radicals are combined incorrectly, and the inscription as a whole is unreadable.",
        "match": "issue_004",
        "partial": null,
        "summary": "The large gold characters on the frame combine radicals incorrectly, making the inscription impossible to read."
      },
      {
        "id": 3,
        "code": "P02",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "On the left, a cotton swab stands vertically on the flat border of the screen, balanced on the end of its thin wooden stem. No hand or object supports it, yet it remains upright for several frames. This balance is physically implausible.",
        "match": "issue_002",
        "partial": null,
        "summary": "A cotton swab remains upright on the narrow end of its wooden stem without visible support."
      },
      {
        "id": 4,
        "code": "C01",
        "start": 20.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          82,
          93
        ],
        "text": "After dispensing liquid into the groove, the person is suddenly holding a cotton swab in the same hand in place of the syringe. There is no visible action of putting the syringe down or exchanging tools. The white glove disappears at the same moment, leaving the hand bare.",
        "match": "issue_001",
        "partial": null,
        "summary": "The syringe turns into a cotton swab without a visible exchange, and the white glove disappears."
      }
    ],
    "gemini": [
      {
        "id": 0,
        "code": "C01",
        "start": 0.0001,
        "end": 2.266766666666667,
        "frames": [
          0,
          9
        ],
        "text": "The woman in the left foreground initially works with a brush in her right hand. As she raises that hand in frames 7–9, an extra hand wearing a green glove appears on the table out of nowhere. She now appears to have three hands at once.",
        "match": null,
        "partial": null,
        "summary": "A hand in a green glove appears on the table as the woman raises her right hand, giving her three hands."
      },
      {
        "id": 1,
        "code": "P04",
        "start": 15.133433333333333,
        "end": 16.866766666666667,
        "frames": [
          60,
          67
        ],
        "text": "Six workers lift a carved wooden panel. After the two workers at the back left and the two at the back right let go, the panel pivots upright with only the two people at the front holding its lower corners. During the rotation, the hands of the workers behind it hover in the air or merely touch the surface. There is no plausible contact to support the weight of the turning panel.",
        "match": "issue_006",
        "partial": null,
        "summary": "Only two workers hold the lower corners as the carved panel pivots upright, with no apparent support from behind."
      },
      {
        "id": 2,
        "code": "T01",
        "start": 17.133433333333333,
        "end": 19.4001,
        "frames": [
          68,
          77
        ],
        "text": "The gold text on the left and right borders of the raised wooden carving contains obvious pseudo-characters and disordered combinations of strokes. The marks cannot be recognized as valid Chinese characters.",
        "match": "issue_003",
        "partial": null,
        "summary": "The gold lettering on both borders of the upright panel contains jumbled strokes and unrecognizable Chinese characters."
      },
      {
        "id": 3,
        "code": "T01",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "In close-up, the gold lettering on the front of the carved wooden frame, including “隋” and the character below “按”, has merged strokes, missing structural elements and fabricated letterforms. The inscription does not form normally readable or meaningful text.",
        "match": "issue_004",
        "partial": null,
        "summary": "Fused strokes, missing components and invented shapes make the gold lettering on the carved frame unreadable."
      },
      {
        "id": 4,
        "code": "C02",
        "start": 21.666766666666668,
        "end": 23.433433333333333,
        "frames": [
          86,
          93
        ],
        "text": "In the same continuous close-up, the restorer holds a syringe in a white-gloved right hand in frames 86–87. When the cotton swab appears in frame 88, the same hand is suddenly bare. The glove disappears without any visible removal.",
        "match": "issue_001",
        "partial": null,
        "summary": "The white glove disappears from the right hand as the tool changes from a syringe to a cotton swab."
      }
    ],
    "scope": [
      {
        "id": 0,
        "code": "C02",
        "start": 21.166766666666668,
        "end": 22.166766666666668,
        "frames": [
          84,
          88
        ],
        "text": "In frames 84–86, the restorer wears white gloves on both hands while injecting liquid and wiping the surface. In frames 87 and 88, the hand holding the cotton swab is suddenly bare, while a gloved hand or traces of the glove remain visible on the other side. The change in what the restorer is wearing occurs without a plausible transition during a single continuous action.",
        "match": "issue_001",
        "partial": null,
        "summary": "Both hands initially wear white gloves. The hand holding the cotton swab suddenly appears bare while the other still appears gloved."
      },
      {
        "id": 3,
        "code": "W02",
        "start": 22.166766666666668,
        "end": 22.933433333333333,
        "frames": [
          88,
          91
        ],
        "text": "On the left, a cotton swab stands upright on the smooth, slightly inclined edge of a lacquered or wooden frame. There is no visible adhesive, base or external support. Under gravity, a swab could not maintain such an unstable vertical balance on a smooth, hard surface.",
        "match": "issue_002",
        "partial": null,
        "summary": "A cotton swab balances upright on a smooth, slightly sloping frame without any visible support."
      },
      {
        "id": 4,
        "code": "T01",
        "start": 17.633433333333333,
        "end": 19.9001,
        "frames": [
          70,
          79
        ],
        "text": "Once the screen is upright, for example in frames 72–79, the gold couplet on its right border is clearly visible. It contains meaningless character sequences such as “折报千大陇全四”. The characters do not form coherent sentences or convey information. The inscription contains obvious pseudo-characters and garbled text.",
        "match": "issue_003",
        "partial": null,
        "summary": "The gold couplet on the right border of the upright screen is legible but contains meaningless strings of characters."
      },
      {
        "id": 5,
        "code": "T01",
        "start": 22.166766666666668,
        "end": 23.933433333333333,
        "frames": [
          88,
          95
        ],
        "text": "In the close-up of the repair to the lacquered edge in frames 88–95, the gold characters on the object, such as “水桂陶按...”, have distinct shapes. Read horizontally, they form no meaningful words or phrases. The sequence appears to be a meaningless combination of erroneous characters generated by AI.",
        "match": "issue_004",
        "partial": null,
        "summary": "The gold characters along the lacquered edge have clear shapes, but the horizontal inscription makes no sense."
      }
    ]
  },
  {
    "slug": "wedding",
    "title": "A Dog’s Lifetime",
    "domain": "Advertising",
    "model": "Wan 3.0",
    "duration": 30.0,
    "focus": "issue_001",
    "expert": [
      {
        "id": "issue_001",
        "code": "C02",
        "start": 20.9001,
        "end": 25.166766666666668,
        "frames": [
          83,
          100
        ],
        "text": "In the continuous narrative segment from frames 84 to 100, the facial fur color and age features of the same dog undergo multiple abrupt changes without any plausible process: from frames 84 to 91 it abruptly changes to an elderly state with grayish-white fur; at frame 93 it reverts to a young state with dark brown fur; and at frame 100 it again changes back to an elderly state with grayish-white fur. The appearance attributes of the same entity repeatedly jump between adjacent frames and across the continuous segment, violating attribute continuity."
      },
      {
        "id": "issue_002",
        "code": "C02",
        "start": 5.033433333333333,
        "end": 5.533433333333333,
        "frames": [
          20,
          22
        ],
        "text": "In the consecutive frames, the clothing of the little girl running toward the kitchen changes abruptly. In the first two frames, her back is covered by a white cape with colorful polka dots; in the immediately following frame, the cape completely disappears, and the girl wears only a white short-sleeved top and a yellow skirt. Within an extremely short time interval, and with no visible action of removing clothing or any occluding objects, a large area of clothing vanishes out of thin air."
      },
      {
        "id": "issue_003",
        "code": "T01",
        "start": 19.9001,
        "end": 20.633433333333333,
        "frames": [
          79,
          82
        ],
        "text": "The black logo text on the side of the yellow taxi displays meaningless character combinations such as \"BzIT 8ooW\", which are obvious pseudo-characters and garbled text that cannot form valid text."
      },
      {
        "id": "issue_004",
        "code": "C01",
        "start": 17.366766666666667,
        "end": 20.633433333333333,
        "frames": [
          69,
          82
        ],
        "text": "The man in the background originally pulls an upright suitcase with his left hand and carries a handbag in his right hand. While walking toward the taxi, the upright suitcase disappears into thin air, leaving only the handbag."
      }
    ],
    "gpt": [
      {
        "id": 0,
        "code": "C02",
        "start": 20.9001,
        "end": 21.166766666666668,
        "frames": [
          83,
          84
        ],
        "text": "In adjacent frames, large patches of fur around the same brown dog’s muzzle and eyes abruptly turn from solid brown to gray and white. This normally stable coat color changes with no visible transition.",
        "match": "issue_001",
        "partial": null,
        "summary": "The dog’s fur around the muzzle and eyes changes abruptly from solid brown to gray and white in consecutive frames."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 28.966766666666665,
        "end": 29.966766666666665,
        "frames": [
          115,
          119
        ],
        "text": "The web address “www.reeo.com” shown at the end of the video does not correspond to the brand name “Paw&Bowl” on screen. The URL, a central part of the marketing message, consists of characters unrelated to the brand.",
        "match": null,
        "partial": null,
        "summary": "The closing web address, “www.reeo.com”, appears unrelated to the brand name “Paw&Bowl” displayed in the video."
      }
    ],
    "claude": [
      {
        "id": 0,
        "code": "C02",
        "start": 3.0334333333333334,
        "end": 5.3001,
        "frames": [
          12,
          21
        ],
        "text": "In a continuous shot of a chase down the hallway, the girl wears a shawl-like fabric with colorful polka dots and fringe. When she reaches the kitchen doorway, the fabric disappears and she is wearing a white T-shirt and a pale yellow skirt. The girl is never shown changing her clothes.",
        "match": "issue_002",
        "partial": null,
        "summary": "The girl’s fringed, polka-dot shawl disappears as she reaches the kitchen doorway, leaving a white T-shirt and pale yellow skirt."
      },
      {
        "id": 1,
        "code": "C02",
        "start": 15.6001,
        "end": 17.133433333333333,
        "frames": [
          62,
          68
        ],
        "text": "During a continuous shot of the dog running on the beach, the dark brown Labrador takes on the appearance of a dog with upright ears and a black-and-brown coat in frame 64. It then reverts to a brown dog with floppy ears. The same dog’s ear shape and coat color change without a visible transition.",
        "match": null,
        "partial": null,
        "summary": "On the beach, the brown Labrador briefly develops upright ears and a black-and-brown coat before returning to its original appearance."
      },
      {
        "id": 2,
        "code": "C03",
        "start": 8.8001,
        "end": 10.333433333333334,
        "frames": [
          35,
          41
        ],
        "text": "In a continuous shot, the cardboard box of dog food initially sits on a wooden kitchen counter. When the camera moves down, the same box is on a wooden stool. The surface supporting the box changes without anyone moving it.",
        "match": null,
        "partial": null,
        "summary": "As the camera moves down, the box of dog food shifts from a wooden kitchen counter to a stool without being moved."
      },
      {
        "id": 3,
        "code": "T01",
        "start": 19.633433333333333,
        "end": 20.633433333333333,
        "frames": [
          78,
          82
        ],
        "text": "The lettering on the yellow taxi door appears as unrecognizable combinations of characters such as “BZIT Boow”. The shapes of the characters keep changing between adjacent frames, preventing the lettering from forming meaningful text.",
        "match": "issue_003",
        "partial": null,
        "summary": "The lettering on the yellow taxi door forms illegible strings such as “BZIT Boow” and changes shape between frames."
      },
      {
        "id": 4,
        "code": "C02",
        "start": 8.8001,
        "end": 9.833433333333334,
        "frames": [
          35,
          39
        ],
        "text": "Inside the cardboard box, the utensil the girl holds to scoop the food is a dark spoon with a long handle. It then turns into a round metal bowl without a handle. When she bends down to pour the food, it turns back into a spoon with a handle. The same utensil changes shape repeatedly without any visible transition.",
        "match": null,
        "partial": null,
        "summary": "The girl’s long-handled scoop becomes a round metal bowl without a handle, then turns back into a scoop as she pours."
      }
    ],
    "gemini": [
      {
        "id": 0,
        "code": "C02",
        "start": 5.033433333333333,
        "end": 5.8001,
        "frames": [
          20,
          23
        ],
        "text": "As the girl runs into the kitchen, her fringed cape with colorful polka dots turns directly into a white top and short yellow skirt without her taking it off. At the same time, a dog food bowl appears out of nowhere in her hands.",
        "match": "issue_002",
        "partial": null,
        "summary": "The girl’s polka-dot cape changes into a white top and yellow skirt as a dog bowl appears in her hands."
      },
      {
        "id": 1,
        "code": "P06",
        "start": 10.066766666666666,
        "end": 10.333433333333334,
        "frames": [
          40,
          41
        ],
        "text": "The girl pours a full spoonful of dog food into an already full dog bowl. The spoon empties, but neither the level nor the volume of food in the bowl increases.",
        "match": null,
        "partial": null,
        "summary": "The girl empties a full scoop of dog food into an already full bowl, but the food level stays unchanged."
      },
      {
        "id": 2,
        "code": "C01",
        "start": 17.366766666666667,
        "end": 19.633433333333333,
        "frames": [
          69,
          78
        ],
        "text": "The man in the background initially pulls an upright suitcase with his left hand and carries a bag in his right. As he walks toward the taxi, the upright suitcase vanishes into thin air, leaving only the bag.",
        "match": "issue_004",
        "partial": null,
        "summary": "As the man approaches the taxi, the upright suitcase he is pulling disappears, leaving only the bag in his right hand."
      },
      {
        "id": 3,
        "code": "P01",
        "start": 20.133433333333333,
        "end": 20.633433333333333,
        "frames": [
          80,
          82
        ],
        "text": "When the man puts the bag into the taxi, it bypasses the trunk opening, passes directly through the yellow metal body panel at the rear of the taxi, and becomes embedded in the panel.",
        "match": null,
        "partial": "issue_004",
        "summary": "The man’s bag passes through the yellow metal panel at the rear of the taxi and becomes embedded in it."
      },
      {
        "id": 4,
        "code": "T01",
        "start": 19.633433333333333,
        "end": 20.633433333333333,
        "frames": [
          78,
          82
        ],
        "text": "The text on the rear door of the yellow taxi consists of an illegible combination of garbled text and pseudo-characters.",
        "match": "issue_003",
        "partial": null,
        "summary": "The lettering on the rear door of the yellow taxi consists of garbled text and unrecognizable characters."
      }
    ],
    "scope": [
      {
        "id": 0,
        "code": "C02",
        "start": 20.633433333333333,
        "end": 25.166766666666668,
        "frames": [
          82,
          100
        ],
        "text": "Across frames 83–100 of a continuous sequence, the same dog’s facial fur color and apparent age change abruptly several times without a plausible transition. The dog looks young with dark brown fur in frame 83, then suddenly appears old with grayish-white fur in frames 84–91. It looks young and dark brown again in frame 97, then old and grayish-white again in frame 100. These repeated shifts in otherwise stable features between adjacent frames and throughout the sequence violate attribute continuity.",
        "timingSource": "clip",
        "reported": {
          "start": 20.9001,
          "end": 25.166766666666668,
          "frames": [
            83,
            100
          ]
        },
        "match": "issue_001",
        "partial": null,
        "summary": "The same dog abruptly ages, becomes young again, then ages a second time as its facial fur alternates between dark brown and gray-white."
      },
      {
        "id": 4,
        "code": "T01",
        "start": 20.133433333333333,
        "end": 20.9001,
        "frames": [
          80,
          83
        ],
        "text": "In frames 80–83, the black lettering on the side of the yellow taxi displays meaningless combinations of characters such as “BzIT 8ooW”. The lettering consists of obvious pseudo-characters and garbled text that convey no meaning.",
        "match": "issue_003",
        "partial": null,
        "summary": "The black lettering on the side of the yellow taxi forms meaningless strings such as “BzIT 8ooW”."
      }
    ]
  },
  {
    "slug": "geometry",
    "title": "Radius or Diameter?",
    "domain": "Education",
    "model": "Seedance 2.5",
    "duration": 30.041666666666668,
    "focus": "issue_002",
    "expert": [
      {
        "id": "issue_001",
        "code": "C01",
        "start": 16.1251,
        "end": 17.916766666666664,
        "frames": [
          64,
          71
        ],
        "text": "In the frame, a paper displays a coordinate system and a blue-filled bell curve, with a hand holding a pen below. While the pen-holding hand does not touch the curve area and no new strokes are added, a red color patch spontaneously appears at the top of the blue filled region of the curve and expands over time. This color change lacks any visible physical cause or drawing action."
      },
      {
        "id": "issue_002",
        "code": "W02",
        "start": 26.208433333333332,
        "end": 30.0001,
        "frames": [
          104,
          119
        ],
        "text": "The geometric diagram drawn at the bottom of the paper in the frame contains a clear factual error: the labeled line segment inside the circle extends from the center to the circumference, visually appearing as a radius, yet it is marked “D” (corresponding to the diameter in the formula C/D on the right). Meanwhile, accompanying the subtitle “圆的周长与直径之比”, the diagram fails to correctly depict the diameter (which should pass through the center and connect two points on the circumference), causing the geometric semantics of the diagram to contradict the textual definition and mathematical facts.",
        "displayText": "The segment labeled “D” runs from the center of the circle to its edge. It shows a radius, although the subtitle and the formula C/D refer to the diameter."
      },
      {
        "id": "issue_003",
        "code": "T01",
        "start": 13.3751,
        "end": 15.8751,
        "frames": [
          53,
          63
        ],
        "text": "The subtitle at the bottom of the video reads “并像就同学展示以高斯分布开篇的论文”, in which “并像就同学” is semantically incoherent and constitutes an obvious combination of erroneous characters. Meanwhile, the Gaussian distribution chart on the paper in the frame contains numerical logic errors: the Y-axis tick marks are disordered and do not increase linearly (visible numbers include 20, 200, 2300, etc., arranged out of order), and the X-axis tick values also fail to follow conventional measurement rules, rendering this mathematical chart physically and mathematically invalid."
      },
      {
        "id": "issue_004",
        "code": "T01",
        "start": 24.708433333333332,
        "end": 26.458433333333332,
        "frames": [
          98,
          105
        ],
        "text": "The subtitle in the upper left corner of the frame displays \"哦，这是圆周太 pi !\", where \"圆周太\" is a meaningless erroneous character combination (should be \"圆周率\"), making the text content impossible to understand normally.",
        "displayText": "The upper-left subtitle mistakenly spells the Chinese term for π as “圆周太” instead of “圆周率”."
      }
    ],
    "gpt": [
      {
        "id": 0,
        "code": "T01",
        "start": 14.6251,
        "end": 30.0001,
        "frames": [
          58,
          119
        ],
        "text": "On the sheet used for the main lesson, the chart title, axis labels, and tick marks contain combinations of letters and numbers that do not form meaningful text. The formula below the chart also consists of incomplete strings of symbols whose relationships are unclear. The central mathematical information is unreadable.",
        "match": null,
        "partial": "issue_003",
        "summary": "The chart title, labels, and tick marks are illegible, and the formula below the chart contains incomplete strings of symbols."
      },
      {
        "id": 1,
        "code": "W02",
        "start": 24.958433333333332,
        "end": 30.0001,
        "frames": [
          99,
          119
        ],
        "text": "The video defines π as “圆的周长与直径之比” (the ratio of a circle’s circumference to its diameter). The corresponding sketch on the paper labels a radius-like segment inside the circle as D and gives the formula C/D. The segment labeled D extends only from near the center to the circumference. A diameter would span the circle, so the diagram directly contradicts the written definition.",
        "match": "issue_002",
        "partial": null,
        "summary": "The diagram labels a radius as D in C/D, contradicting the stated definition of π as circumference divided by diameter."
      }
    ],
    "claude": [
      {
        "id": 0,
        "code": "T01",
        "start": 13.3751,
        "end": 16.1251,
        "frames": [
          53,
          64
        ],
        "text": "The third line of subtitles reads “并像就同学展示以高㑹分布开篇的论文”. The erroneous character combinations “并像就” and “高㑹分布” prevent the line from forming a coherent, meaningful sentence.",
        "match": "issue_003",
        "partial": null,
        "summary": "The third subtitle line contains the malformed character sequences “并像就” and “高㑹分布”, making the sentence incoherent."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 24.708433333333332,
        "end": 26.708433333333332,
        "frames": [
          98,
          106
        ],
        "text": "The subtitle on the left reads “哦，这是圆周太 pι！”. The character combination “圆周太 pι” is erroneous and does not form a valid term.",
        "match": "issue_004",
        "partial": null,
        "summary": "The subtitle on the left contains “圆周太 pι”, a sequence of characters that does not form a valid term."
      },
      {
        "id": 2,
        "code": "T01",
        "start": 14.3751,
        "end": 30.0001,
        "frames": [
          57,
          119
        ],
        "text": "The handwritten title at the top of the sheet and the labels below the axes consist of pseudo-characters. Their disordered strokes cannot be recognized as meaningful writing. The horizontal axis displays a garbled sequence of tick values such as “0 72 746 715 20 719 7185 735”.",
        "match": "issue_003",
        "partial": null,
        "summary": "The handwritten title and chart labels are illegible, and the horizontal axis displays an unordered sequence of numbers."
      },
      {
        "id": 3,
        "code": "C01",
        "start": 16.1251,
        "end": 17.3751,
        "frames": [
          64,
          69
        ],
        "text": "The hand holding the pen initially appears at the lower left of the paper, on the same side as the red-haired woman’s left hand. In a continuous shot, the hand and pen then slide to the right, where the hand appears to belong to the woman in the gray hoodie. The person holding the pen changes without any visible handoff.",
        "match": null,
        "partial": null,
        "summary": "The pen appears to change hands between the red-haired woman and the woman in gray without a visible handoff."
      },
      {
        "id": 4,
        "code": "C02",
        "start": 16.3751,
        "end": 17.3751,
        "frames": [
          65,
          69
        ],
        "text": "Red shading gradually appears at the peak of the blue bell curve on the paper, although no one is coloring it in. The pen tip is below the formula and does not touch the peak. The color of the graph changes without a visible cause.",
        "match": "issue_001",
        "partial": null,
        "summary": "Red shading appears at the peak of the blue bell curve while the pen tip remains below the formula."
      }
    ],
    "gemini": [
      {
        "id": 0,
        "code": "T01",
        "start": 13.3751,
        "end": 16.1251,
        "frames": [
          53,
          64
        ],
        "text": "The third line of subtitles at the lower left contains incorrect and garbled characters. It reads “并像就同学展示以高𡗗分布开篇的论文”. The combination “像就” is incorrect, and the second character in “高𡗗分布” is an unrecognizable pseudo-character, rendering the text unreadable.",
        "match": "issue_003",
        "partial": null,
        "summary": "The third subtitle line contains “像就” and an unrecognizable character in “高𡗗分布”, making the text unreadable."
      },
      {
        "id": 1,
        "code": "T01",
        "start": 24.708433333333332,
        "end": 26.708433333333332,
        "frames": [
          98,
          106
        ],
        "text": "The dialogue at the upper left reads “哦，这是圆周太 pı ！”. The character “太” is used in an incorrect combination, and the symbols that follow it are fused and distorted. The resulting text is unreadable.",
        "match": "issue_004",
        "partial": null,
        "summary": "The upper-left dialogue contains an erroneous “太” followed by fused, distorted symbols that obscure the intended term."
      },
      {
        "id": 2,
        "code": "C01",
        "start": 14.1251,
        "end": 30.0001,
        "frames": [
          56,
          119
        ],
        "text": "After the cut to a close-up of the paper on the desk, a hand holding a black-and-gold fountain pen extends into the bottom of the frame from the position of the person on the left. The red-haired woman on the left already has her left hand on the left edge of the paper. In the preceding wide shot (frames 36–55), she held a coffee cup with both hands, while the woman on the right rested both hands on the book. The third hand holding the pen cannot be anatomically attributed to either woman and appears to be an extra limb with no plausible origin.",
        "match": null,
        "partial": null,
        "summary": "A third hand holding a black-and-gold pen appears in the close-up, with no plausible connection to either woman."
      }
    ],
    "scope": [
      {
        "id": 2,
        "code": "W02",
        "start": 26.458433333333332,
        "end": 30.0001,
        "frames": [
          105,
          119
        ],
        "text": "The geometric diagram at the bottom of the sheet contains a factual error. The labeled segment runs from the center of the circle to its circumference, making it a radius. It is labeled “D”, which denotes the diameter in the formula C/D on the right. The subtitle reads “圆的周长与直径之比” (the ratio of a circle’s circumference to its diameter). A diameter passes through the center and joins two points on the circumference. The diagram therefore contradicts both the written definition and the geometry of the circle.",
        "timingSource": "clip",
        "reported": {
          "start": 26.208433333333332,
          "end": 30.0001,
          "frames": [
            104,
            119
          ]
        },
        "match": "issue_002",
        "partial": null,
        "summary": "The line labeled D runs from the center to the circumference, although D in the formula C/D denotes the diameter."
      },
      {
        "id": 3,
        "code": "T01",
        "start": 13.3751,
        "end": 16.1251,
        "frames": [
          53,
          64
        ],
        "text": "The subtitle at the bottom of the video reads “并像就同学展示以高斯分布开篇的论文”. The sequence “并像就同学” makes no sense. It is an obvious combination of incorrect or garbled characters that fails to form meaningful text.",
        "match": "issue_003",
        "partial": null,
        "summary": "The subtitle at the bottom of the video contains the incoherent sequence “并像就同学”, making the sentence unintelligible."
      },
      {
        "id": 4,
        "code": "T01",
        "start": 24.458433333333332,
        "end": 25.708433333333332,
        "frames": [
          97,
          102
        ],
        "text": "The subtitle at the upper left reads “哦，这是圆周太 pi !”. The meaningless character combination “圆周太” should read “圆周率” (π). This error prevents the subtitle from being understood as intended.",
        "match": "issue_004",
        "partial": null,
        "summary": "The subtitle at the upper left uses “圆周太” in place of “圆周率”, obscuring the mathematical term for π."
      }
    ]
  }
];
