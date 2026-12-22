---
id: pao
title: Person, action and object
prereqs: [group, link]
big: Compress three codes into a scene by taking a different role from each.
recap: Compress three codes into a scene by taking a different role from each. A fixed role for each position makes the scene reversible.
check:
  q: Which part of the scene gives the middle code?
  options: ["Person", "Action", "Object"]
  answer: 1
  why: A fixed role for each position makes the scene reversible.
  explain: ["The person comes from the first code.", "The action is always taken from the middle code.", "The object comes from the third code."]
---

## Give each position a role

Start with three rows for {{pao|PAO}}. Read down a column to see the choices for each role.

| Code | Person | Action | Object |
|---|---|---|---|
| A | Chef | Chops | Carrot |
| B | Pilot | Folds | Map |
| C | Drummer | Strikes | Drum |

For any triple, take the person from the first row, action from the second and object from the third. Keep assignments stable. Expand only after you can decode the small table.

:::example
title: Encode A C B

1. Take the chef from A and strikes from C.
   why: The first two positions choose who acts and what happens.
   uses: [group]

2. Take the map from B. The chef strikes a map.
   why: Each role identifies a different source row.
   uses: [link]
:::

:::practice
q: Encode B A C with the same table.
answer: The pilot chops a drum. Decode pilot as B, chops as A and drum as C.
:::

:::drill
type: pairs
study: no
show: 4
max: 6
task: Use the table above. Write the scene for each triple as person, action, object. Try to do it without looking back.
pair: A A A = chef chops carrot
pair: A C B = chef strikes map
pair: B A C = pilot chops drum
pair: C B A = drummer folds carrot
pair: B C A = pilot strikes carrot
pair: C A B = drummer chops map
pair: B B B = pilot folds map
pair: C C C = drummer strikes drum
pair: A B C = chef folds drum
:::

:::problems
q: Decode “pilot folds drum”.
answer: B B C.

q: Decode “chef chops map”.
answer: A A B.

q: How many digits could a scene hold if each role stands for a pair of digits?
answer: Six.

q: Why must roles stay fixed?
answer: Otherwise you could not tell which code came first.

q: When should you add more rows?
answer: After you can decode the small table without errors.
:::
