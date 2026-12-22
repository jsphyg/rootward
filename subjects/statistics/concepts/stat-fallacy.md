---
id: stat-fallacy
title: The gambler's fallacy
prereqs: [stat-lln, stat-independent]
big: The wheel has no memory. A long losing streak does not owe you a win.
recap: "The {{gamblers-fallacy|gambler's fallacy}} is the belief that chance evens out soon, so that a win is "due". For independent events, the next one has the same chance as always. The long-run share settles because old luck is diluted, not because it is paid back."
check:
  q: A fair coin has landed on heads 8 times in a row. What is the chance of heads on toss 9?
  options: ["Less than 0.5, because tails is due", "More than 0.5, because heads is hot", "1/512", "0.5"]
  answer: 3
  why: The coin does not know what it did before. 1/512 is the chance of nine heads in a row *before you start*. Eight of them have already happened.
---

## Twenty-six blacks in a row

On August 18, 1913, at the casino in Monte Carlo, a roulette ball landed on black again and again. A crowd gathered. "Red must come soon," people thought, and they bet more and more on red. Black came up 26 times in a row. The gamblers lost millions of francs.

Their mistake has a name: the {{gamblers-fallacy|gambler's fallacy}}.

## What did they get wrong?

Black covers 18 of the 37 slots on that kind of wheel. After 25 blacks in a row, what is the chance of black on the next spin?

18/37, or about 0.486. The same as always.

The spins are independent. The ball does not remember, and the wheel does not try to be fair. **The streak changes nothing about the next spin.**

## "But 26 in a row is almost impossible!"

It is, *before you start*. But the people at the table were not betting on 26 in a row. They were betting on one spin, after 25 had already happened. The unlikely part was behind them.

| Question | Answer |
|---|---|
| What is the chance of 26 blacks in a row from now? | (18/37)²⁶, about 1 in 137 million |
| 25 have happened. What is the chance of one more? | 18/37, about 0.486 |

## "But doesn't it even out?"

The law of large numbers says that the *share* settles near its true value. People hear "it evens out", and they think that reds must come to make up for the blacks. They need not.

Suppose a coin gives 10 heads in a row and is then perfectly average: 500 heads in the next 1,000 tosses. The share is now 510 ÷ 1,010 ≈ 0.505. It went from 1.00 to nearly 0.50, and **no extra tails were needed**. The 10 extra heads are still there. They just stopped mattering.

:::widget flips
p: 0.5
name: heads
mode: gap
caption: Watch both numbers. The share moves toward 0.5, while the count can stay ahead or behind for a very long time.
:::

## The opposite mistake

"She has made five shots in a row, so she is *hot*." This can be true for people. A player may be confident or well rested today. It is never true for dice, coins or wheels.

So ask: **is there anything that could remember?** A deck of cards that is not reshuffled does: if many kings are gone, fewer are left. A person does. A coin does not.

:::example
title: A couple has three daughters. A friend says, "The next one is almost sure to be a boy. Four girls in a row happens only 1 time in 16." Take the chance of a girl as 0.5, with each birth independent. Is the friend right?

1. Four girls in a row, before any are born: 0.5 × 0.5 × 0.5 × 0.5 = 0.0625, or 1/16.
   why: The friend's number is correct for *that* question.
   uses: [stat-independent]

2. But three girls are already here. The question is now about one birth.
   why: What has happened is certain. Only the next birth is uncertain.
   uses: [stat-independent]

3. The chance of a girl next is **0.5**, and so is the chance of a boy.
   why: The births are independent, so the first three do not change it.
   uses: [stat-independent]

4. "Girl, girl, girl, boy" also has a chance of 1/16.
   why: It is exactly as rare as four girls. It only looks more ordinary.
   uses: []
:::

:::practice
q: A slot machine has not paid out in 200 plays. A player says that it is about to. The machine picks each result independently. Is it a good time to play?
answer: **No better than any other time**. The next play has the same chance as the first one.
:::

:::problems
q: You roll a die and get no sixes in 20 rolls. What is the chance of a six on the next roll?
answer: **1/6**, as always.

q: A lottery number has not come up for a year. Is it a better pick?
answer: **No**. The balls do not remember last year.

q: You draw cards without putting them back, and the first 10 have no aces. Is an ace now more likely than at the start?
answer: **Yes**. 4 aces remain among 42 cards: 4 ÷ 42 ≈ 0.095, against 4 ÷ 52 ≈ 0.077. The deck remembers.

q: Which is more likely in 5 tosses of a fair coin: HHHHH or HTHHT?
answer: **They are equally likely**, 1/32 each. The second only looks more random.

q: After 40 tosses you have 26 heads. You toss 400 more times and get 200 heads. What is the share now?
answer: 226 ÷ 440 ≈ **0.514**. It was 26 ÷ 40 = 0.65. It moved toward 0.5 with no extra tails.

q: A gambler doubles the bet after every loss, "because I must win in the end". What is the danger?
answer: **A long streak happens sooner or later**, and the bets grow fast. After 8 losses starting from 10 dollars, the next bet is 10 × 256 = 2,560 dollars, and the chance of winning it is no higher.

q: A basketball player has missed 6 shots in a row. Does the gambler's fallacy prove that the next shot has the usual chance?
answer: **No**. A person can be tired, hurt or well guarded. Shots are not known to be independent the way coin tosses are.

q: A judge has approved three requests in a row. The judge feels that the next should be denied, "to be fair". What is wrong?
answer: Each case should stand **on its own**. The run of approvals says nothing about the next request.
:::
