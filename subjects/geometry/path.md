# Geometry

## Building blocks

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-points | Points, lines and planes | none | ✅ |
| geo-segments | Measuring segments | geo-points | ✅ |
| geo-angles | Angles and how to measure them | geo-points | ✅ |
| geo-pairs | Angle pairs | geo-angles | ✅ |
| geo-bisect | Cutting in half: midpoints and bisectors | geo-segments, geo-angles, algebra:alg-twostep | ✅ |
| geo-construct | Compass and straightedge | geo-bisect | ✅ |

## Reasoning and proof

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-guess | Guesses and counterexamples | none | ✅ |
| geo-ifthen | If-then statements | geo-guess | ✅ |
| geo-converse | Turning a statement around | geo-ifthen | ✅ |
| geo-deduct | Definitions, postulates and theorems | geo-converse | ✅ |
| geo-proof | Writing your first proof | geo-deduct, algebra:alg-twostep | ✅ |
| geo-angleproof | Proofs about angles | geo-proof, geo-pairs | ✅ |

## Parallel and perpendicular lines

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-parallel | Parallel lines and a transversal | geo-pairs | ✅ |
| geo-parangles | Equal angles on parallel lines | geo-parallel, algebra:alg-both | ✅ |
| geo-proveparallel | Proving lines are parallel | geo-parangles, geo-converse | ✅ |
| geo-perp | Perpendicular lines and shortest distance | geo-parallel | ✅ |

## Triangles

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-triangle | Kinds of triangles | geo-angles | ✅ |
| geo-anglesum | The angles of a triangle | geo-triangle, geo-parangles | ✅ |
| geo-exterior | Exterior angles | geo-anglesum | ✅ |
| geo-isosceles | Isosceles triangles | geo-anglesum | ✅ |
| geo-inequality | Which three lengths make a triangle | geo-triangle, algebra:alg-ineq | ✅ |

## Congruent triangles

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-congruent | Same shape and same size | geo-triangle | ✅ |
| geo-sss | Side-side-side and side-angle-side | geo-congruent | ✅ |
| geo-asa | Angle-side-angle and angle-angle-side | geo-sss, geo-anglesum | ✅ |
| geo-hl | Why two sides and any angle is not enough | geo-asa | ✅ |
| geo-cpctc | Using congruence to prove more | geo-asa, geo-proof | ✅ |
| geo-perpbis | Points that are equally far | geo-cpctc, geo-perp | ✅ |
| geo-centers | The centers of a triangle | geo-perpbis, geo-bisect | ✅ |

## Moving and resizing shapes

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-rigid | Slides, flips and turns | geo-congruent, algebra:alg-axes | ✅ |
| geo-symmetry | Symmetry | geo-rigid | ✅ |
| geo-dilate | Enlarging and shrinking | geo-rigid, algebra:alg-ratio | ✅ |
| geo-similar | Similar shapes | geo-dilate, algebra:alg-proportion | ✅ |
| geo-simtests | Proving triangles similar | geo-similar, geo-anglesum | ✅ |
| geo-midseg | A line parallel to one side | geo-simtests | ✅ |
| geo-indirect | Measuring things you cannot reach | geo-simtests | ✅ |

## Right triangles

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-pythag | The Pythagorean theorem and why it is true | geo-triangle, algebra:alg-root | ✅ |
| geo-pythconv | Is it a right angle? | geo-pythag, geo-converse | ✅ |
| geo-special | Two triangles to remember | geo-pythag, geo-isosceles, algebra:alg-simpleroot | ✅ |
| geo-altitude | The height to the long side | geo-simtests, geo-pythag | ✅ |
| geo-trig | A first look at sine, cosine and tangent | geo-similar, geo-pythag | ✅ |

## Quadrilaterals and polygons

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-polyangles | Angles of any polygon | geo-exterior | ✅ |
| geo-parallelogram | Parallelograms | geo-cpctc | ✅ |
| geo-rectrhomb | Rectangles, rhombuses and squares | geo-parallelogram | ✅ |
| geo-trapkite | Trapezoids and kites | geo-rectrhomb, geo-isosceles | ✅ |
| geo-coord | Proofs on a grid | geo-parallelogram, algebra:alg-distance, algebra:alg-parallel | ✅ |

## Circles

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-circle | The parts of a circle | geo-segments | ✅ |
| geo-circumference | The distance around a circle | geo-circle | ✅ |
| geo-arcs | Arcs and central angles | geo-circumference, geo-angles | ✅ |
| geo-inscribed | Angles with their corner on the circle | geo-arcs, geo-isosceles | ✅ |
| geo-chords | Chords and the center | geo-arcs, geo-perpbis, geo-pythag | ✅ |
| geo-tangent | Tangent lines | geo-circle, geo-perp, geo-pythag | ✅ |
| geo-secants | Angles made by crossing lines | geo-inscribed, geo-tangent | ✅ |
| geo-power | Lengths made by crossing lines | geo-inscribed, geo-simtests | ✅ |
| geo-circleeq | A circle on a grid | geo-circle, algebra:alg-circle | ✅ |

## Area

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-arearect | Area of rectangles and parallelograms | geo-segments | ✅ |
| geo-areatri | Area of triangles and trapezoids | geo-arearect | ✅ |
| geo-arearhomb | Area of kites and rhombuses | geo-areatri, geo-rectrhomb | ✅ |
| geo-regular | Area of regular polygons | geo-areatri, geo-polyangles | ✅ |
| geo-circlearea | Area of circles and slices | geo-circumference, geo-arearect | ✅ |
| geo-composite | Shapes made of shapes | geo-areatri, geo-circlearea | ✅ |

## Solids

| id | Concept | Prerequisites | Status |
|---|---|---|---|
| geo-solids | Solids, faces and nets | geo-arearect | ✅ |
| geo-prismsurf | Surface area of boxes and cans | geo-solids, geo-circlearea | ✅ |
| geo-prismvol | Volume of prisms and cylinders | geo-solids, geo-circlearea | ✅ |
| geo-pyrvol | Volume of pyramids and cones | geo-prismvol | ✅ |
| geo-pyrsurf | Surface area of pyramids and cones | geo-pyrvol, geo-pythag, geo-prismsurf | ✅ |
| geo-sphere | Spheres | geo-pyrvol | ✅ |
| geo-scale | Double the size, eight times the volume | geo-similar, geo-prismvol | ✅ |
| geo-density | Using geometry on real things | geo-prismvol, algebra:alg-ratio | ✅ |
