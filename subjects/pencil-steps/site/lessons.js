/* Drawing lessons, each drawn for this site on a 400 by 400 sheet.
   A step: what to do, why, guide lines, real lines, tone (shading), and whether the guides are rubbed out from here on. */
(function () {
  function oval(cx, cy, rx, ry) { return 'M' + (cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 0 ' + (rx * 2) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + (-rx * 2) + ' 0'; }
  var apple = 'M200 140C160 108 95 125 92 200C90 265 140 335 175 328C190 325 193 318 202 318C212 318 220 328 232 328C275 330 312 265 308 200C304 122 240 108 200 140Z';
  var mug = 'M100 130C100 100 270 100 270 130L262 300C260 335 110 335 108 300Z';
  var LESSONS = [
    { id: 'apple', name: 'Apple', about: 'A first drawing: one round shape with a shadow.', steps: [
      { t: 'Draw a light box', do: 'Mark how tall and how wide the apple will be. Add a line down the middle and one across.', why: 'This fixes the size before any detail. You will not run off the page, and the middle lines give you something to measure from.', guide: ['M92 122H308V330H92Z', 'M200 122V330', 'M92 226H308'] },
      { t: 'Block it in', do: 'Cut the corners off the box with short straight lines.', why: 'Straight lines are easier to check than curves. A wrong lean is easy to see and cheap to fix.', guide: ['M200 140L150 122L105 160L92 215L112 280L160 326L202 318L245 326L292 278L308 212L295 155L250 122Z'] },
      { t: 'Draw the real outline', do: 'Now curve the line, following your straight ones. Notice the dip at the top and bottom.', why: 'The straight lines are a map, so the curve lands in the right place. The two dips are what make it an apple and not a ball.', line: [apple] },
      { t: 'Add the stem and leaf', do: 'Start the stem down inside the top dip. Give the leaf a middle line.', why: 'A stem that starts inside the dip looks like it grows out. One that sits on the rim looks stuck on.', line: ['M200 140C198 112 206 92 222 80', 'M212 100C232 72 268 70 288 88C268 108 234 112 212 100Z', 'M212 100C234 92 256 88 276 88'] },
      { t: 'Rub out the map', do: 'Erase the box and straight lines.', why: 'They have done their job. Left dark, they fight with your real lines.', erase: true },
      { t: 'Lay one light tone', do: 'Shade the whole apple lightly, strokes all one way. Leave a small spot near the top left bare.', why: 'The bare spot is the shine. It tells the eye where the light comes from.', tone: [{ d: apple, a: 55, gap: 8, o: 0.35, hole: [152, 175, 22] }] },
      { t: 'Darken the far side', do: 'Add a second layer in a curved band down the right side, a little in from the edge.', why: 'A round thing is darkest just inside its shadow edge, because a little light bounces back onto the rim. That band makes it look round.', tone: [{ d: 'M245 135C320 190 300 290 228 322C262 270 272 195 245 135Z', a: -35, gap: 6, o: 0.65 }] },
      { t: 'Add the shadow on the table', do: 'Shade a flat oval under the apple, darkest where they touch.', why: 'Without it the apple floats. The dark touch point puts it on the table.', tone: [{ d: oval(232, 336, 100, 20), a: 5, gap: 4, o: 0.6, under: true }], line: ['M172 329C190 322 214 322 236 329'] }
    ] },
    { id: 'mug', name: 'Mug', about: 'Ovals: the thing that makes cups and jars look right.', steps: [
      { t: 'Draw a middle line', do: 'One upright line, then a short level mark for the top and one for the bottom.', why: 'A mug is the same on both sides. The middle line lets you match them.', guide: ['M185 90V350', 'M140 130H230', 'M140 302H230'] },
      { t: 'Draw two ovals', do: 'A flat oval at the top and another at the bottom. Draw each all the way round.', why: 'A circle seen from the side looks squashed. Drawing the hidden half keeps the seen half even.', guide: [oval(185, 130, 85, 24), oval(185, 301, 77, 25)] },
      { t: 'Join the sides', do: 'Draw a line down each side, and the front half of the bottom oval.', why: 'The bottom must curve like the top. A flat bottom is the most common mistake with cups.', line: ['M100 130L108 300', 'M270 130L262 300', 'M108 300C110 335 260 335 262 300'] },
      { t: 'Finish the rim', do: 'Draw the whole top oval, then a smaller one just inside.', why: 'Two ovals show the wall has thickness. One alone looks like paper.', line: [oval(185, 130, 85, 24), oval(185, 132, 76, 19)] },
      { t: 'Add the handle', do: 'Two curves, one inside the other, joined to the side.', why: 'Look at the hole inside the handle. If the hole is the right shape, the handle is too.', line: ['M269 160C340 148 340 270 264 258', 'M268 180C308 174 310 238 265 238'] },
      { t: 'Rub out the map', do: 'Erase the middle line and the hidden half of the bottom oval.', why: 'You cannot see through a mug, so the hidden lines have to go.', erase: true },
      { t: 'Shade it', do: 'Shade the right side and the far wall inside. Keep the left light.', why: 'Outside and inside face opposite ways, so the light hits opposite sides. That is why it looks hollow.', tone: [{ d: mug, a: 85, gap: 7, o: 0.55, clip: 'M215 90H280V340H215Z' }, { d: oval(185, 132, 76, 19), a: 85, gap: 5, o: 0.5, clip: 'M100 100H180V165H100Z' }] },
      { t: 'Add the shadow on the table', do: 'Shade out from the bottom, away from the light.', why: 'It sets the mug down and agrees with your shading about where the light is.', tone: [{ d: oval(232, 318, 100, 24), a: 8, gap: 5, o: 0.5, under: true }] }
    ] },
    { id: 'box', name: 'Box', about: 'Depth: why far things look smaller.', steps: [
      { t: 'Draw the eye-level line', do: 'One level line near the top, with a dot near each end.', why: 'This line is the height of your eyes. Edges that go away from you aim at a point on it.', guide: ['M10 90H390', oval(14, 90, 3, 3), oval(386, 90, 3, 3)] },
      { t: 'Draw the nearest edge', do: 'One upright line below the eye-level line.', why: 'It is the closest part, so it is the longest. Everything else is measured from it.', line: ['M200 155V245'] },
      { t: 'Aim at the dots', do: 'From the top and bottom of that edge, draw faint lines to both dots.', why: 'Level edges that are parallel in real life seem to meet far away, like train tracks.', guide: ['M14 90L200 155L386 90', 'M14 90L200 245L386 90'] },
      { t: 'Cut off the sides', do: 'Draw an upright line on each side to end the box. Then darken the edges between.', why: 'Each far edge is shorter than the near one. That shrinking is what your eye reads as distance.', line: ['M120 178V127', 'M280 178V127', 'M120 127L200 155L280 127', 'M120 178L200 245L280 178'] },
      { t: 'Close the lid', do: 'Draw from each top corner toward the opposite dot until the lines cross.', why: 'The back edges are parallel to the front ones, so they aim at the same dots. Where they cross is the back corner.', line: ['M120 127L200 116', 'M280 127L200 116'] },
      { t: 'Rub out the map', do: 'Erase the eye-level line and the aiming lines.', why: 'Only the edges you could really see should stay.', erase: true },
      { t: 'Give each face its own tone', do: 'Top stays white. One side light, the other dark.', why: 'Each face points a different way, so each gets a different amount of light. Three tones make it solid.', tone: [{ d: 'M120 127L200 155V245L120 178Z', a: 90, gap: 9, o: 0.4 }, { d: 'M200 155L280 127V178L200 245Z', a: 50, gap: 5, o: 0.65 }] }
    ] },
    { id: 'cat', name: 'Sitting cat', about: 'Build an animal from simple shapes.', steps: [
      { t: 'Two round shapes', do: 'A circle for the head and a tall egg below it for the body. Let them overlap.', why: 'Big shapes set the size and pose. Fur and faces are much easier once these are right.', guide: [oval(200, 135, 62, 58), oval(200, 262, 76, 95)] },
      { t: 'Add the ears', do: 'Two triangles. Make the bottoms wide.', why: 'Thin bases look like horns. Wide bases look like ears.', line: ['M148 104L142 45L188 80', 'M212 80L258 45L252 104'] },
      { t: 'Draw the head and back', do: 'Go over the head between the ears and down the cheeks. Then the two sides of the body.', why: 'Only the outside edge gets a dark line. Where the circle and egg overlap, there is no real edge.', line: ['M188 80C195 77 205 77 212 80', 'M148 104C130 135 140 180 176 190', 'M252 104C270 135 260 180 224 190', 'M150 176C115 225 115 320 150 350', 'M250 176C285 225 285 320 250 350'] },
      { t: 'Place the face', do: 'Draw a faint line across the middle of the head. Put the eyes on it, then nose and mouth below.', why: 'A cat’s eyes sit about halfway down the head. Most people draw them too high.', guide: ['M140 135H260', 'M200 80V190'], line: [oval(176, 137, 12, 9), oval(224, 137, 12, 9), 'M176 130V144', 'M224 130V144', 'M192 158H208L200 167Z', 'M200 167C198 178 186 178 182 171', 'M200 167C202 178 214 178 218 171'] },
      { t: 'Front legs and paws', do: 'Two pairs of straight lines down, ending in small ovals.', why: 'Straight legs under the chest show the cat is sitting up and holding its weight.', line: ['M172 240L170 342', 'M196 245V342', 'M204 245V342', 'M228 240L230 342', oval(182, 350, 18, 10), oval(218, 350, 18, 10)] },
      { t: 'Wrap the tail', do: 'A long curve from the back, round in front of the paws.', why: 'A tail that wraps in front shows depth: it is closer to you than the body.', line: ['M262 320C320 350 260 385 150 366C128 360 140 342 160 354C220 370 276 362 254 330'] },
      { t: 'Rub out the map', do: 'Erase the circle, egg and face lines.', why: 'The cat now stands on its own lines.', erase: true },
      { t: 'Whiskers, stripes and shade', do: 'Flick the whiskers quickly. Add a few curved stripes, then shade one side.', why: 'Quick strokes look like hair. Stripes that curve follow the round body and help it look solid.', line: ['M180 162L120 152', 'M180 170L124 178', 'M220 162L280 152', 'M220 170L276 178', 'M190 84L194 104', 'M210 84L206 104', 'M135 250C148 246 158 250 164 258', 'M132 280C145 276 156 280 162 288'], tone: [{ d: 'M250 176C285 225 285 320 250 350C236 300 236 220 250 176Z', a: 60, gap: 6, o: 0.55 }] }
    ] }
  ];
  window.LESSONS = LESSONS;
  /* [what, one tip, why it helps] */
  window.DAILY = [
    ['A mug', 'Draw the rim as a flat oval, not a circle.', 'A circle seen from the side looks squashed.'],
    ['Your own hand, resting', 'Start with the whole outline as one mitten shape.', 'Fingers are easier once the big shape is right.'],
    ['One shoe', 'Draw the sole line first.', 'It puts the shoe on the floor.'],
    ['A banana', 'Find the three or four flat sides.', 'The flat sides show it is not a smooth tube.'],
    ['A chair', 'Draw the empty shapes between the legs.', 'Empty shapes are easier to judge than legs.'],
    ['Your keys', 'Pick the biggest key and size the others from it.', 'Comparing is more exact than guessing.'],
    ['An egg by a window', 'Shade in three tones only: light, middle, dark.', 'Fewer tones make the form clearer.'],
    ['A crumpled napkin', 'Outline each shadow patch, then fill it.', 'Creases are just light and dark shapes.'],
    ['A houseplant leaf', 'Draw the middle stem line first.', 'The leaf bends the way that line bends.'],
    ['A stack of books', 'Check that upright edges stay upright.', 'Leaning uprights make a stack look like it is falling.'],
    ['A toy', 'See it as balls, boxes and tubes first.', 'Simple shapes keep the sizes right.'],
    ['A spoon', 'Leave the shiny spot as bare paper.', 'Shine is the paper showing through.'],
    ['An apple', 'Let your shading curve around it.', 'Curved strokes say the surface is round.'],
    ['A lamp', 'Draw a faint middle line and match both sides to it.', 'It keeps the two halves even.'],
    ['A tree outside', 'Draw clumps of leaves, not single leaves.', 'Your eye reads the clump as leaves.'],
    ['A bottle', 'Measure how many cap heights tall it is.', 'One small unit checks the whole height.'],
    ['A sleeping pet or stuffed animal', 'Catch the curve of the back in one line.', 'That line carries the whole pose.'],
    ['Your phone on a table', 'Extend the side edges and watch them lean together.', 'Parallel edges seem to meet as they go away.'],
    ['A pair of glasses', 'Draw the gap between the lenses before the lenses.', 'The gap sets how far apart they sit.'],
    ['A door slightly open', 'Compare each slanted edge with the edge of your paper.', 'Your paper is a ready-made level.'],
    ['A slice of bread', 'Make the crust a darker, uneven line.', 'Line weight can show texture.'],
    ['Your eye in a mirror', 'Draw the ball first, then wrap the lids around it.', 'Lids curve because the eye under them is round.'],
    ['A backpack', 'Start with one box around the whole thing.', 'A box fixes size before details.'],
    ['Scissors', 'Draw the shapes of the holes.', 'The holes tell you if the handles are right.'],
    ['A shell, rock or nut', 'Find the darkest spot and put it in last.', 'It sets the depth for everything else.'],
    ['A faucet', 'Treat it as joined tubes.', 'Ovals at the ends show which way each tube points.'],
    ['A folded towel', 'Draw only the fold lines that change the outline.', 'Fewer lines look more like cloth.'],
    ['The view from a window', 'Draw the window frame first.', 'The frame tells you where everything goes.'],
    ['A hat', 'Draw the whole oval of the brim, even the hidden part.', 'The hidden half keeps the seen half right.'],
    ['Anything you like', 'Spend one full minute looking before you draw.', 'Most mistakes come from drawing what you think is there.']
  ];
})();
