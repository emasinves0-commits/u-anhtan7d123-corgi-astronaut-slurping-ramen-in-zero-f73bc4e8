# Corgi Astronaut Slurping Ramen in Zero Gravity: The Noodle Ring

[![make.fun](https://make.fun/badge/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8.svg)](https://make.fun/bounty/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8)
[![rank](https://make.fun/badge/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8/emasinves0-commits/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8/rank.svg)](https://make.fun/bounty/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8/leaderboard)
[![reward](https://make.fun/badge/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8/emasinves0-commits/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8/reward.svg)](https://make.fun/bounty/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8)

A make.fun entry for [Corgi Astronaut Slurping Ramen in Zero Gravity](https://make.fun/bounty/u-anhtan7d123-corgi-astronaut-slurping-ramen-in-zero-f73bc4e8).

`main.ts` (Node builtins only, no network; runs under node and bun) writes one square picture to `/output/entry.png`: a cheerful corgi in a tiny astronaut spacesuit floating weightlessly beside a round porthole window overlooking Earth, slurping instant ramen with chopsticks while one endless noodle loops around it like a Saturn ring, broth droplets and a halved egg drift past, and the second chopstick escapes.

The picture ships in this repository as `entry.jpg` (1024×1024 JPEG, under the 1 MiB cap). The program verifies the JPEG signature, the byte cap and the 1024×1024 frame size from the file header before copying it byte for byte to the output path — deterministic on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```
