# Physio app guidelines

## Writing exercise instructions

- Use plain English and short steps. Describe the setup first, then the movement and the return.
- Whenever the sides have different roles, name the left and right leg, foot or knee explicitly. Say which one moves, supports weight, stays planted, goes in front or rests on a step, wall or bench. Name the side of the door anchor and the hand holding the band when they matter. Avoid shorthand such as “outside leg”, “working leg” and “other foot” in the steps.
- For one-sided exercises in `programme.js`, use `stepsForSide(leg)`. Set `sideLabel` to the role of the side passed in, such as “Leg on the step”, “Standing leg” or “Knee lifting”. Match the words in the instructions to that role.
- For movements that alternate within a set, spell out the order for each direction. For example, “Step right with your right foot, then bring your left foot in. To go back, step left with your left foot, then bring your right foot in.” For symmetrical movements, say “both feet” or “both knees” where that clarifies the setup.
- Base the wording on the prescribed movement and the equipment actually available. Confirm unclear setup details, such as anchor height or how far to turn, against the physio's instructions before adding them.

## Checking changes

- Read the generated steps for both `Left` and `Right`. Check that every role, including the band anchor and hand where relevant, switches correctly. Check that the workout heading, on-screen steps and read-aloud text agree, and that archived instructions show both sides.
- When changing app files, follow the cache versioning instructions in `README.md`.
