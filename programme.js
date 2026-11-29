/* ------------------------------------------------------------------
   Exercise programmes and schedule.

   say     = spoken aloud (may be phonetically respelled for the voice)
   name    = plain-English heading shown on screen
   clinical= the physio's official name, small, for cross-reference
   ------------------------------------------------------------------ */

const BANDS = {
  fabric:  { label: 'Fabric loop',  colour: '#ffc857' },
  loop: { label: 'Exercise band', colour: '#ffc857' },
  pilates: { label: 'Pilates band', colour: '#6ea8fe' }
};

const EXERCISES = {

  /* ---------------- REHAB A ---------------- */

  sideways_walks: {
    name: 'Sideways band walks',
    clinical: 'Crab walks',
    band: 'fabric', bandNote: 'Just above your ankles',
    sets: 3, reps: '8 steps each way', perSide: false,
    tempo: 'Controlled',
    say: 'Sideways band walks. Drop into a half squat and stay low. Eight steps one way, then eight steps back.',
    steps: [
      'Fabric loop just above your ankles, feet shoulder width apart.',
      'Bend down into a half squat, deep enough to put tension in the band.',
      'Stay at that height. Step to your right with your right foot and bring your left foot in. Repeat for eight steps.',
      'To go back, lead with your left foot and bring your right foot in. Repeat for eight steps.',
      'Keep your chest up. Do not let the band drag your knees together.'
    ]
  },

  forward_back_walks: {
    name: 'Forward and back band walks',
    clinical: 'Monster walks',
    band: 'fabric', bandNote: 'Just above your ankles',
    sets: 3, reps: '8 steps each way', perSide: false,
    tempo: 'Controlled',
    say: 'Forward and back band walks. Shallow squat, stay down. Eight steps forwards, then eight backwards.',
    steps: [
      'Fabric loop just above your ankles, feet hip width apart.',
      'Bend into a shallow squat and stay down the whole time.',
      'Lift one foot, bring it in past your other foot, then out to the side and plant it.',
      'Do the same with the other foot. Eight steps forwards.',
      'Then eight steps backwards the same way.'
    ]
  },

  standing_side_lifts: {
    name: 'Standing leg lifts to the side',
    clinical: 'Hip abduction',
    band: 'pilates', bandNote: 'Knotted in the door at ANKLE height',
    sets: 3, reps: 12, perSide: true, groupBySide: true,
    tempo: 'Slow on the way back in',
    say: 'Standing leg lifts to the side. Take the leg out to the side, then bring it slowly back in. Twelve reps.',
    sideLabel: 'Leg lifting',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Stand with the door on your ${opposite}. Loop the band around your ${side} ankle and anchor it at ankle height.`,
        `Stand on your ${opposite} leg with your hands on your hips. Lift your ${side} foot slightly off the floor and put it just in front of you.`,
        `Move your ${side} leg out to the ${side} with the knee slightly bent. Slowly bring it back in against the pull of the band.`
      ];
    }
  },

  hip_lifts: {
    name: 'Hip lifts',
    clinical: 'Bridge',
    band: 'fabric', bandNote: 'Around your thighs, above your knees',
    sets: 3, reps: 12, perSide: false,
    tempo: 'Slow both ways',
    say: 'Hip lifts. Twelve reps. Slowly up, slowly down.',
    steps: [
      'Fabric loop around your thighs, just above your knees.',
      'Lie on your back, knees bent, feet flat and hip width apart, arms by your sides.',
      'Push your hips up until you make a straight line from knees to shoulders.',
      'Lower back down.',
      'Slowly both ways. Do not rush it.'
    ],
    note: 'Keep both feet on the floor.'
  },

  /* ---------------- REHAB B ---------------- */

  standing_band_steps: {
    name: 'Standing band steps',
    clinical: 'Glute Band Stepping (Stationary)',
    band: 'fabric', bandNote: 'Around your ankles',
    sets: 3, reps: 8, perSide: true, groupBySide: false,
    tempo: 'Quick and sharp',
    say: 'Standing band steps. Quick steps, eight each direction.',
    blocks: ['Out to the side', 'At an angle behind you', 'Straight back behind you'],
    sideLabel: 'Foot moving',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Put the fabric band around both ankles and stand tall.`,
        `Keep your ${opposite} foot planted. With your ${side} foot, take eight quick steps out and back in each direction: to the side, diagonally back and straight back.`,
        `Keep tension on the band as your ${side} foot comes back in.`
      ];
    }
  },

  squats: {
    name: 'Squats',
    clinical: 'Squat',
    band: 'fabric', bandNote: 'Around your thighs, above your knees',
    sets: 3, reps: 10, perSide: false,
    tempo: 'Controlled',
    say: 'Squats. Ten reps. Shallow only. No deeper than a Pilates squat.',
    steps: [
      'Fabric loop around your thighs, just above your knees.',
      'Feet shoulder width apart, arms folded across your chest, chest tall.',
      'Sit down no further than a Pilates squat.',
      'Push your knees outwards against the band as you go.',
      'Drive up through your heels to stand.'
    ]
  },

  single_leg_mini_squats: {
    name: 'Single leg mini squats',
    clinical: 'Quarter depth single leg squat with isometric hip external rotation',
    band: 'pilates', bandNote: 'Knotted in the door at KNEE height',
    sets: 3, reps: 12, perSide: true, groupBySide: true,
    tempo: 'Controlled',
    say: 'Single leg mini squats. Twelve small squats. Push out against the band the whole time.',
    sideLabel: 'Standing leg',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Stand with the door on your ${opposite}. Put the band around your ${side} knee and anchor it at knee height.`,
        `Put your hands on your hips. Stand on your ${side} leg and lift your ${opposite} foot just off the floor.`,
        `Bend your ${side} knee a little, then push through your ${side} heel to stand. Keep pressing your ${side} knee out against the band as you lower and rise.`
      ];
    }
  },

  split_squats: {
    name: 'Split squats',
    clinical: 'Split squat with isometric hip abduction',
    band: 'pilates', bandNote: 'Knotted in the door at KNEE height',
    sets: 3, reps: 10, perSide: true, groupBySide: true,
    tempo: 'Controlled',
    say: 'Split squats. Banded leg in front. Ten reps. Keep pushing out against the band.',
    sideLabel: 'Front leg',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Stand with the door on your ${opposite}. Put the band around your ${side} knee and anchor it at knee height.`,
        `Put your ${side} foot in front and step your ${opposite} foot back.`,
        `Keep your chest tall. Bend both knees to lower straight down. Push through your ${side} heel and your ${opposite} toes to rise.`,
        `Keep pressing your ${side} knee out against the band.`
      ];
    }
  },

  /* ---------------- REHAB C ---------------- */
  kneeling_side_plank: {
    name: 'Side plank leg lifts', clinical: 'Hip abduction in kneeling side plank',
    band: 'loop', bandNote: 'Around your knees',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled',
    sideLabel: 'Leg lifting',
    stepsForSide: leg => {
      const top=leg.toLowerCase();
      const bottom=leg==='Left' ? 'right' : 'left';
      return [
        'Put the band around your knees.',
        `Lie on your ${bottom} side.`,
        `Bend your bottom ${bottom} knee to 90°. Keep your top ${top} leg straight. Support yourself on your ${bottom} forearm.`,
        'Lift your body into a side plank, making a straight line from your head to the knee on the floor.',
        'Keep your toes pointing forwards.',
        `Lift your top ${top} leg, then lower it slowly.`
      ];
    }
  },
  single_leg_bridge: {
    name: 'Single-leg bridges', clinical: 'Single leg glute bridge',
    band: 'loop', bandNote: 'Around your knees',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled',
    stepsForSide: leg => {
      const supporting=leg.toLowerCase();
      const lifted=leg==='Left' ? 'right' : 'left';
      return [
        'Put the band around your knees.',
        'Lie on your back with your knees bent and your heels on the floor. Keep your toes raised and tension on the band throughout.',
        `Shift your weight onto your ${supporting} leg and lift your ${lifted} foot off the floor. Keep your supporting ${supporting} heel in place.`,
        'Lift your hips until there is a straight line from your knee to your shoulders, then lower slowly.'
      ];
    }
  },
  fire_hydrant: {
    name: 'Tabletop side knee raise', clinical: 'Fire hydrant with an exercise band in four point kneeling',
    band: 'loop', bandNote: 'Around your thighs, just above your knees',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    sideLabel: 'Knee lifting', tempo: 'Slow and controlled',
    stepsForSide: leg => {
      const lifting = leg.toLowerCase();
      const supporting = leg === 'Left' ? 'right' : 'left';
      return [
        'Put the exercise band around your thighs, just above your knees.',
        'Get onto all fours, hands below your shoulders and knees below your hips.',
        `Keep your ${supporting} knee on the floor. Keep your ${lifting} knee bent as you lift it out to the ${lifting}, then lower it slowly.`,
        'Keep tension on the band and your hips facing the floor.'
      ];
    }
  },
  short_lever_copenhagen: {
    name: 'Supported side plank — bottom knee lifts', clinical: 'Short lever Copenhagen',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    equipment: 'Bench', tempo: 'Slow and controlled',
    sideLabel: 'Bottom leg moving',
    stepsForSide: leg => {
      const bottom=leg.toLowerCase();
      const top=leg==='Left' ? 'right' : 'left';
      return [
        `Lie on your ${bottom} side with your elbow below your shoulder.`,
        `Rest your bent top ${top} leg on the bench.`,
        `Keep your bottom ${bottom} leg bent at the knee underneath it.`,
        `Push through your arm and lift your body into a straight line from your supported ${top} knee to your shoulder.`,
        'Hold this position.',
        `Keep your bottom ${bottom} knee bent as you lift that leg towards the underside of the bench, then lower it slowly.`,
        'Keep your hips facing forward throughout.'
      ];
    }
  }
};

/* Current exercise programmes. */
const REHAB_PROGRAMME = {
  crab_walks: {
    name: 'Sideways band walks', clinical: 'Crab walks with an exercise band around ankles',
    band: 'loop', bandNote: 'Just above your ankles',
    sets: 3, reps: '8 steps each way', restSeconds: 30, tempo: 'Controlled',
    steps: [
      'Stand with your feet shoulder width apart, head up and chest tall.',
      'Place the band just above your ankles and bend into a half squat with tension in the band.',
      'To go right, step out with your right foot and bring your left foot in. Do that twice.',
      'To go back left, step out with your left foot and bring your right foot in. Do that twice. Repeat the whole sequence four times for eight steps each way.',
      'Keep your chest tall and keep tension on the band as each foot comes back in.'
    ]
  },
  bench_copenhagen: {
    name: 'Bench side plank with leg lift', clinical: 'Short lever Copenhagen',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled', sideLabel: 'Bottom leg moving',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Lie on your ${side} side with your ${side} elbow below your shoulder. Keep your ${side} leg straight underneath the bench and rest your bent ${opposite} leg on the bench.`,
        `Push through your ${side} arm and lift your hips until your body forms a straight line from your supported ${opposite} knee to your shoulder.`,
        `Hold there while you lift your ${side} leg towards the underside of the bench and lower it. Keep your hips facing forward.`
      ];
    },
    note: 'Use a bench at the gym. Move slowly and with control.'
  },
  split_stance_rotation: {
    name: 'Split-stance hip turns', clinical: 'Split stance standing hip internal rotations against a band',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Controlled', sideLabel: 'Front leg',
    stepsForSide: leg => {
      const front = leg.toLowerCase();
      const back = leg === 'Left' ? 'right' : 'left';
      return [
        `Stand side-on with the door on your ${back}. Put your ${front} foot forward and your ${back} foot back.`,
        `Hold the door-anchored band in your ${front} hand.`,
        `Turn your hips towards your front ${front} leg against the pull of the band.`
      ];
    },
    note: 'Check the anchor height and how far to turn against your physio’s demonstration.'
  },
  leg_press: {
    name: '45-degree leg press', clinical: '45 degree leg press',
    sets: 3, reps: 8, restSeconds: 30, tempo: 'Slow down, slightly quicker up',
    steps: [
      'Sit with your feet hip width apart on the plate and your back against the seat.',
      'Push the plate up, release the support and bend your knees to lower the plate towards you.',
      'Push through your heels to move the plate back up. Keep a slight bend in your knees at the top.'
    ],
    note: '50 kg leg press. Load it heavily and adjust the weight as appropriate. Lower slowly to a comfortable range, then push back up slightly quicker and more forcefully.'
  },
  wall_fire_hydrant: {
    name: 'Wall-supported knee raise', clinical: 'Fire hydrants with hip hinge',
    band: 'loop', bandNote: 'Around your thighs, just above your knees',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled', sideLabel: 'Standing leg',
    stepsForSide: leg => {
      const side = leg.toLowerCase();
      const opposite = leg === 'Left' ? 'right' : 'left';
      return [
        `Put the band just above both knees and stand with your back to the wall.`,
        `Put your weight on your ${side} leg. Bend your ${opposite} knee to 90 degrees and put the sole of your ${opposite} foot against the wall.`,
        `Lean slightly forward from your hips and soften your ${side} knee.`,
        `Keep the outside of your ${opposite} foot against the wall. Move your ${opposite} knee out to the ${opposite}, then bring it back slowly. Keep your hips facing forward.`
      ];
    },
    note: 'Use heavy resistance. Move slowly and with control, pivot on your toes against the wall and keep your weight over the standing leg.'
  },
  lateral_step_down: {
    name: 'Side step-down with heel tap', clinical: 'Lateral step down with heel tap',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled lowering', sideLabel: 'Leg on the step',
    stepsForSide: leg => {
      const standing = leg.toLowerCase();
      const free = leg === 'Left' ? 'right' : 'left';
      return [
        `Put your ${standing} foot on the edge of the step. Let your ${free} foot hang beside it.`,
        `Bend your ${standing} knee slowly until your ${free} heel lightly taps the floor. Keep your hips level.`,
        `Push through your ${standing} foot on the step to stand tall again.`
      ];
    },
    note: 'Use the edge of the step so you can lower straight down. Keep your pelvis steady. Hold a weight or wear a heavy backpack and adjust the weight as appropriate.'
  },
  standing_adduction: {
    name: 'Standing inward leg pulls', clinical: 'Hip adduction in standing',
    band: 'loop', bandNote: 'Just above your ankle, anchored at ankle height on the same side',
    sets: 3, reps: 10, perSide: true, groupBySide: true, restSeconds: 30,
    tempo: 'Slow and controlled',
    sideLabel: 'Leg with the band',
    stepsForSide: leg => {
      const moving = leg.toLowerCase();
      const standing = leg === 'Left' ? 'right' : 'left';
      return [
        `Stand side-on with the door on your ${moving}. Put the band just above your ${moving} ankle and secure the other end at ankle height.`,
        `Stand on your ${standing} leg. Lift your ${moving} foot just off the floor and keep that knee slightly bent.`,
        `Bring your ${moving} foot towards your ${standing} foot, away from the door. Slowly let the band pull your ${moving} foot back towards the door. Keep your chest upright.`
      ];
    }
  },
  goblet_squat: {
    name: 'Kettlebell goblet squat', clinical: 'Goblet squat with a kettlebell',
    sets: 3, reps: 10, restSeconds: 30, tempo: 'Slow and controlled lowering',
    steps: [
      'Stand with your feet slightly wider than hip width, toes pointing out, and bring the kettlebell up to your chest.',
      'Keep your chest tall and bend into a squat, keeping your knees in line with your toes.',
      'Keep your weight through your heels and push through them to stand back up.'
    ],
    note: '20 kg kettlebell. Lower slowly within a comfortable range. Use a heavy load and adjust the weight as appropriate.'
  }
};
Object.assign(EXERCISES, REHAB_PROGRAMME);

const SESSIONS = {
  A: { title: 'Rehab A', order: ['crab_walks','hip_lifts','split_stance_rotation','squats'] },
  B: { title: 'Rehab B', order: ['wall_fire_hydrant','lateral_step_down','standing_adduction','goblet_squat'] },
  C: { title: 'Rehab C', archived: true, order: ['kneeling_side_plank','single_leg_bridge','fire_hydrant','short_lever_copenhagen'] },
  oldA: { title: 'Rehab A (August 2026)', archived: true, order: ['sideways_walks','standing_side_lifts','squats','hip_lifts'] },
  oldB: { title: 'Rehab B (August 2026)', archived: true, order: ['standing_band_steps','forward_back_walks','single_leg_mini_squats','split_squats'] }
};

const SCHEDULE = { start: Date.UTC(2026, 10, 12), intervalDays: 2, order: ['A', 'B'] };

function scheduledSession(date, afterToday = false) {
  const dayMs = 86400000;
  // Use local calendar dates so clock changes never shift the rotation.
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const firstDay = today + (afterToday ? dayMs : 0);
  const slot = Math.max(0, Math.ceil((firstDay - SCHEDULE.start) / (SCHEDULE.intervalDays * dayMs)));
  const scheduledDay = SCHEDULE.start + slot * SCHEDULE.intervalDays * dayMs;
  const utcDate = new Date(scheduledDay);
  return {
    key: SCHEDULE.order[slot % SCHEDULE.order.length],
    date: new Date(utcDate.getUTCFullYear(), utcDate.getUTCMonth(), utcDate.getUTCDate()),
    today: scheduledDay === today
  };
}

const CONFIG = {
  restSeconds: 15,
  massageMinutesPerLeg: 3,
  leadingLeg: 'Left',
  defaultVoice: 'Samantha',
  massageAvoid: 'Stay off the side of your hip and off your glutes.',
  massageOk: 'IT band, quads, hamstrings, calves and adductors are all fine.'
};
