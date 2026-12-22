---
id: pre-prove
title: Proving an identity
prereqs: [pre-identity, algebra:alg-ratsum]
big: To prove an identity, start with one side and turn it into the other, one honest step at a time.
recap: Pick the more complicated side. Rewrite it step by step, usually with sines and cosines, until it becomes the other side. Do not move things across the equals sign, because that assumes what you are trying to show.
check:
  q: You want to prove $\tan x + \cot x = \sec x\csc x$. What is a good first step?
  options: ["Write the left side as $\tfrac{\sin x}{\cos x} + \tfrac{\cos x}{\sin x}$", "Subtract $\cot x$ from both sides", "Put in $x = 45°$ and check that it works", "Square both sides"]
  answer: 0
  why: Work on one side only, and change it to sines and cosines. Moving terms across assumes the equation is already true. One angle that works is not a proof.
---

## Showing it is *always* true

Suppose a friend claims that $\tan x + \cot x = \sec x\csc x$ for every angle. You try 40° on a calculator. It works. You try 71°. It works again.

That is good evidence, but there are endless angles. To be certain you need an argument that covers all of them at once. That is a {{proof|proof}}, and here it is just careful algebra.

## The rule of the game

**Start from one side. Change it, step by step, into the other.**

Each step must be something that is always allowed: a known identity, or ordinary algebra.

Do not treat it like an equation to solve. If you add or multiply on both sides, you are using the claim before you have shown it. It is like a witness who says, "I am telling the truth because I am telling the truth."

## A plan that usually works

1. Start with the **messier** side. It is easier to tidy up than to mess up.
2. Change everything to **sine and cosine**.
3. **Two fractions?** Combine them over a common bottom.
4. Look for a **Pythagorean swap**.
5. If you are stuck with $1 - \cos x$ or $1 + \sin x$ on the bottom, multiply the top and bottom by the {{conjugate|conjugate}}: the same thing with the middle sign flipped.
6. Keep glancing at the other side. It tells you where you are going.

## Why the conjugate helps

$(1 - \cos x)(1 + \cos x) = 1 - \cos^2 x = \sin^2 x$. A sum of two terms on the bottom turns into a single term. Single terms can be split and canceled.

## If you get stuck

Work on the other side for a while. If both sides turn into the same thing, you have a path. Write it out going down one side and back up the other.

:::example
title: Prove that $\dfrac{\sin x}{1 - \cos x} = \dfrac{1 + \cos x}{\sin x}$.

1. Start with the left side. Multiply its top and bottom by $1 + \cos x$: $\dfrac{\sin x(1 + \cos x)}{(1 - \cos x)(1 + \cos x)}$.
   why: The other side has $1 + \cos x$ on top. And the conjugate clears the bottom.
   uses: []

2. The bottom is $1 - \cos^2 x = \sin^2 x$.
   why: Difference of squares, then the Pythagorean swap.
   uses: [pre-identity]

3. Now we have $\dfrac{\sin x(1 + \cos x)}{\sin^2 x}$. Cancel one $\sin x$: $\dfrac{1 + \cos x}{\sin x}$.
   why: The top and the bottom share a factor.
   uses: [algebra:alg-ratsum]

4. That is the right side. **The identity is proved.**
   why: Every step was allowed for every angle where both sides have a value.
   uses: []
:::

:::practice
q: Prove that $\tan x + \cot x = \sec x\csc x$.
answer: Left side: $\dfrac{\sin x}{\cos x} + \dfrac{\cos x}{\sin x} = \dfrac{\sin^2 x + \cos^2 x}{\sin x\cos x} = \dfrac{1}{\sin x\cos x} = \csc x\sec x$. **That is the right side.**
:::

:::problems
q: Prove that $\sin x\sec x = \tan x$.
answer: $\sin x \times \dfrac{1}{\cos x} = \dfrac{\sin x}{\cos x} = \tan x$. **Done.**

q: Prove that $\cos^2 x(1 + \tan^2 x) = 1$.
answer: $1 + \tan^2 x = \sec^2 x$, and $\cos^2 x\sec^2 x = 1$. **Done.**

q: Prove that $\dfrac{1 - \sin^2 x}{\cos x} = \cos x$.
answer: $\dfrac{\cos^2 x}{\cos x} = \cos x$. **Done.**

q: Prove that $\csc x - \sin x = \cot x\cos x$.
answer: $\dfrac{1}{\sin x} - \sin x = \dfrac{1 - \sin^2 x}{\sin x} = \dfrac{\cos^2 x}{\sin x} = \dfrac{\cos x}{\sin x}\cos x$. **Done.**

q: Prove that $(\sin x + \cos x)^2 = 1 + 2\sin x\cos x$.
answer: Expand: $\sin^2 x + 2\sin x\cos x + \cos^2 x = 1 + 2\sin x\cos x$. **Done.**

q: Prove that $\sec^2 x + \csc^2 x = \sec^2 x\csc^2 x$.
answer: $\dfrac{1}{\cos^2 x} + \dfrac{1}{\sin^2 x} = \dfrac{\sin^2 x + \cos^2 x}{\sin^2 x\cos^2 x} = \dfrac{1}{\sin^2 x\cos^2 x}$. **Done.**

q: Prove that $\cos^4 x - \sin^4 x = \cos^2 x - \sin^2 x$.
answer: Difference of squares: $(\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x)$, and the second bracket is 1. **Done.**

q: Prove that $\dfrac{1}{1 - \sin x} + \dfrac{1}{1 + \sin x} = 2\sec^2 x$.
answer: Common bottom: $\dfrac{(1 + \sin x) + (1 - \sin x)}{1 - \sin^2 x} = \dfrac{2}{\cos^2 x}$. **Done.**

q: Prove that $\dfrac{\cos x}{1 + \sin x} = \dfrac{1 - \sin x}{\cos x}$.
answer: Multiply the top and bottom by $1 - \sin x$: $\dfrac{\cos x(1 - \sin x)}{\cos^2 x} = \dfrac{1 - \sin x}{\cos x}$. **Done.**

q: Prove that $\dfrac{\sin x}{1 + \cos x} + \dfrac{1 + \cos x}{\sin x} = 2\csc x$.
answer: Common bottom: $\dfrac{\sin^2 x + 1 + 2\cos x + \cos^2 x}{\sin x(1 + \cos x)} = \dfrac{2 + 2\cos x}{\sin x(1 + \cos x)} = \dfrac{2}{\sin x}$. **Done.**

q: Someone "proves" $\sin x = -\sin x$ by squaring both sides and getting the same thing. What is wrong?
answer: **Squaring both sides can make a false statement look true.** It also assumes the claim at the start. A proof must go from one side to the other.
:::
