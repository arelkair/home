---
title: I marked this bug as solved and it was not
description: The menu was blue where it should be red. I found a convincing explanation, wrote "solved", and took it back the same day.
date: 2026-12-18T11:00:00Z
---

The main menu of Wii Party has a big panel for each kind of game. In the original, Party Games is red. In my version it was blue. Pair Games should be orange, and mine was purple.

It took three days to fix. The fix was one line. This is about the three days.

## The first guesses

I started by ruling things out. Maybe the colour depended on the date, because the console clock was wrong. I ran the game twelve times with the clock moved and the pictures were identical.

Maybe the red, green and blue of the colour were in the wrong order. I tried rotating them in the graphics registers. The panels did not change and the skin of the Miis broke, so I put everything back and crossed that idea out. Remember this one.

## The wrong answer that fit

On the second day I followed the code that chooses colours for the menu and found something beautiful. The game fills a list with the numbers 0 to 7, shuffles it, and uses it to pick from eight colours. The shuffle starts from the clock of the console, so it is different on every run. I had seen exactly that: three runs, three different orders.

So there was no bug. The game picks colours at random, and the emulator I was comparing with had simply drawn others. I wrote it all down under a title that said "solved".

The same day I did what I should have done first. I measured the colour of the panels on the screen and compared it with the eight colours in the list. None of them matched. The shuffle was real, but it had nothing to do with the panels.

I added a new note that took back the old one, and left both there.

## The second wrong track

Next I found that the panel was drawn with a colour register set to black, while the text on top had its red. I spent the rest of that day looking for the code that should have written red there.

That code does not exist. The register is meant to be black.

## The answer

On the third day I opened the menu file itself and read how the panel is described. Its colour does not come from any register. It comes from a small picture, 16 by 56 pixels, that is red in the middle.

I looked at that picture in the file and then at what my program made of it:

```
in the file:     247,  91, 104
in my program:    91, 104, 247
```

Red, green and blue were in the wrong order. My first-day idea had been right. I had only tried it in the wrong place: in the registers instead of in the pictures.

The Wii stores this type of picture in blocks, with half of each colour in one place and half in another. I was putting the halves together wrongly:

```
before:  rgba(gb[0], gb[1], ar[1], ar[0])
after:   rgba(ar[1], gb[0], gb[1], ar[0])
```

It affected every picture of that type in the game, not only the menu. Screens I thought were fine changed colour that day.

## What I took from it

An explanation can be true and still not be the answer. The shuffle was there, it worked as I described, and it matched what I had seen. The test that would have caught it was a simple question: does it predict the colour on the screen?

Now I try to ask that before I write "solved".
