---
title: The game was slower when you were playing it
description: Click on another window and it gained ten frames per second. A player and a log file found out why.
date: 2026-12-18T10:00:00Z
---

In November a player opened [an issue](https://github.com/arelkair/wiiparty-recomp/issues/7) about the speed of Wii Party Recomp. Board Game Island ran at 30 to 35 frames per second on their PC, and it should run at 60. Near the end there was a detail that sounded impossible: when they clicked outside the game, on the task manager or the browser, it went up by about ten frames. When they clicked back, it dropped.

It turned out to be two problems on top of each other.

## The game was waiting

The log had the first clue. In the slow parts, the graphics card was busy less than 35% of the time and the processor was idle for half of it. Nobody was working hard. They were waiting for each other.

The slow parts had something in common. The Wii often draws something, copies that picture back into memory and uses it again, for example as a texture. The board does this 60 or more times a second. My version stopped the game until each copy had arrived. A minigame that made no copies ran at almost full speed on the same PC.

That was a guess, so I said so, and released a version with a hidden setting to turn the waiting off. The player tried both ways:

| Place | Waiting | Not waiting |
| :--- | :--- | :--- |
| 3D menus | 23 to 31 fps | 40 to 58 fps |
| Start of the board | 32 to 33 fps | 42 to 47 fps |

They saw nothing drawn wrongly, so not waiting became the default.

## Eighty thousand questions a second

The other problem was still there. I had no idea what it was, so I added one line to the log: how many times per second the game reads the controls, and how long that takes.

The next log had the answer:

| Situation | Reads per second | Time spent | Speed |
| :--- | :--- | :--- | :--- |
| Another window in front | about 78,000 | 212 ms | 55 to 57 fps |
| Game in front | about 11,100 | 500 ms | 45 to 46 fps |
| Game in front, mouse moving | about 8,900 | 522 ms | 41 to 42 fps |

Both numbers are absurd. A game needs to read the controls a few hundred times a second.

The Wii Remote talks over Bluetooth, and my version imitates the Bluetooth chip so the game can keep using its own code. Every time the game checked that chip, I asked each remote if it wanted to wake up. A remote that is already connected has no reason to answer that. I was asking anyway, all the time.

With another window in front, each question was almost free, because there was no keyboard or mouse to look at. With the game in front, each one had to check both, and cost about seventeen times more. Half of every second went into asking a connected remote if it was awake.

Now it only asks the remotes that are not connected. The player ran the same test again: about 200 reads per second, and the same speed with the game in front or behind.

## A good report

The fix was small. Finding it was possible because someone noticed an odd detail, wrote it down even though it made no sense, and then repeated the same test with every version I sent. If you report a bug in anything, include the part that sounds impossible. It may be the whole answer.
