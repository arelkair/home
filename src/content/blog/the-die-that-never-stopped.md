---
title: The die that never stopped spinning
description: The board game froze as soon as the first Mii moved. The cause was half a number that nobody had written.
date: 2026-12-18T12:00:00Z
---

On 21 September, Wii Party Recomp could load Board Game Island for the first time. It lasted until the first turn. The moment the first Mii had to move, the game froze.

It had not crashed. The program was still running, stuck inside one small function that builds a rotation from three angles. Before doing anything else, that function brings each angle into a normal range by subtracting a full turn again and again until it fits. That is fine for an angle of 400 degrees. It takes forever when the angle is around a trillion.

## Where the trillion came from

I logged the angle on every frame. Two of the three axes settled down nicely. The third one did this:

```
0
3024
-3024
9072
```

It kept switching sign and growing until it reached numbers that make no sense for an object on a board.

The object was the die. When you roll it, the game picks a face and then turns the die towards that face a little on each frame. The formula is simple:

```
new = target + (current - target) * t
```

With `t` at 0.05, the distance shrinks by 95% on each frame and the die settles. I logged `t` too. For two axes it was 0.05. For the third it was 3, so the distance tripled each time instead of shrinking.

It was the same `t`, computed once. It had two values at the same time.

## Two numbers in one register

The processor in the Wii has a trick for 3D maths. Each of its floating point registers can hold two numbers side by side, and one instruction can work on both. The game used it here: it moved two axes at once, each with its own half of the register.

The value `t` came from an instruction that rounds a number to single precision. My recompiler translated it like this: round the number and store it in the first half. The second half kept whatever was there before, which happened to be a 3.

On the real processor, that instruction fills both halves. So do all the other single precision ones: add, subtract, multiply, divide. I had missed it for the whole family.

## The fix

The fix was one more line in the generated code, to write the second half as well. Then I had to translate the main program and all 115 modules again and rebuild everything, which took about eleven minutes.

After that the game played a full round: the roll, the Miis walking on the board, a minigame and its results. The die turned, slowed down and stopped on a face, with its dots in place.

That is what I like about this kind of bug. You follow a frozen screen, and at the other end there is a single missing detail about how a processor works. It was never about the die. Every piece of the game that does two sums at once depended on it.
