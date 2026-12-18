---
title: The install that stopped at 39%
description: For sixteen days nobody could install my game from scratch. It worked perfectly on my PC, and that was the problem.
date: 2026-12-18T09:00:00Z
---

Wii Party Recomp does not come with the game. The launcher takes your own disc, translates it on your PC and builds the program there. So when a build fails, it fails in front of the person who wanted to play.

On 28 November I released version 0.1.28. On 14 December I found out that it could not be installed. Neither could 0.1.29.

## The reviews

The first sign did not reach me as a bug report. Wii Party Recomp is listed on a launcher made by other people, where players leave short reviews. By the time I was preparing 0.1.29, four of the five reviews of the last version said the same: the build does not finish. Three of them gave the same number, 39%.

A number like that is a gift. If three different PCs stop at the same point, the problem is not in the PCs.

It was still not enough to fix it. When an install failed, the launcher left nothing on disk. There was no log to ask for. So in 0.1.29 I could not fix the bug, but I could fix that: a failed install now saves its log, and the report includes the first errors.

## One missing file

Six days later a player posted the log. The answer was in plain sight:

```
CMake Error at tests/CMakeLists.txt:1 (add_executable):
  Cannot find source file:
    launcher/src/determinism_judge.cpp
```

Version 0.1.28 added a tool that checks if two PCs run the game in exactly the same way, and that tool came with a new file. The build instructions asked for it. The launcher carries a copy of the source code to build on your PC, and I had not added the new file to that copy.

My PC has the whole project, so the file was always there. Every time I built the game, it worked. I was testing something that nobody else had.

The fix was to include the file. The player installed 0.1.30 and answered the same day: "It works now, thanks!"

## What changed

Before 0.1.30 I took exactly what the launcher installs, unpacked it in an empty folder and built the game from there. That is the test that was missing, and it is the only one that sees what a new player sees.

I also start from a different idea now. The most useful thing in those sixteen days was not the fix, which was one missing file. It was the version before it, the one that could not solve anything but made the next failure explain itself.
