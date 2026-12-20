function asset(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\//, "")}`;
}

export const ART = {
  nile: asset("art/nile.jpg"),
  blood: asset("art/blood.jpg"),
  frogs: asset("art/frogs.jpg"),
  gnats: asset("art/gnats.jpg"),
  flies: asset("art/flies.jpg"),
  livestock: asset("art/livestock.jpg"),
  boils: asset("art/boils.jpg"),
  hail: asset("art/hail.jpg"),
  locusts: asset("art/locusts.jpg"),
  darkness: asset("art/darkness.jpg"),
  door: asset("art/door.jpg"),
  exodus: asset("art/exodus.jpg"),
} as const;

export type Plague = {
  id: number;
  name: string;
  short: string;
  scripture: string;
  task: string;
  effect: string;
  affected: string;
  god: string;
  godNote: string;
  lesson: string;
  image: string;
};

export const PLAGUES: Plague[] = [
  {
    id: 1,
    name: "The Nile Turns to Blood",
    short: "Nile to blood",
    scripture: "Exodus 7:14–25",
    task: "Aaron struck the Nile with his staff.",
    effect: "The Nile, the canals, and the pools turned to blood. The fish died, and the river stank.",
    affected: "The waters of Egypt. The magicians copied it, and Pharaoh’s heart stayed hard. Lasted seven days.",
    god: "Hapi, god of the Nile",
    godNote: "The river Egypt trusted was disgraced. Hapi could not keep the Nile as water.",
    lesson: "Jehovah had warned Pharaoh: let my people go. Instead the water they drank became blood.",
    image: ART.blood,
  },
  {
    id: 2,
    name: "Frogs Cover the Land",
    short: "Frogs",
    scripture: "Exodus 8:1–15",
    task: "Aaron stretched his staff over the waters, and frogs came up.",
    effect: "Frogs filled the houses, beds, ovens, and kneading bowls. Then they died and were piled in heaps. The land stank.",
    affected: "All Egypt. Pharaoh begged for relief, then hardened his heart again.",
    god: "Heqt, the frog goddess",
    godNote: "Heqt was powerless to stop a plague of the very creature Egypt treated as sacred.",
    lesson: "The frogs were not only by the river. They were in the ovens, the beds, and the bowls.",
    image: ART.frogs,
  },
  {
    id: 3,
    name: "Dust Becomes Gnats",
    short: "Gnats",
    scripture: "Exodus 8:16–19",
    task: "Aaron struck the dust of the ground with his staff.",
    effect: "The dust became gnats — small biting insects — on people and on animals, through all the land of Egypt.",
    affected: "The magicians failed and said, “This is the finger of God!” Pharaoh still would not listen.",
    god: "Thoth, lord of magic",
    godNote: "Egypt’s magicians, who looked to Thoth, could not copy this plague.",
    lesson: "The first two signs could be imitated. This one could not.",
    image: ART.gnats,
  },
  {
    id: 4,
    name: "Swarms of Flies",
    short: "Flies",
    scripture: "Exodus 8:20–32",
    task: "Jehovah sent swarms of gadflies — large biting flies — on the Egyptians.",
    effect: "Flies swarmed into Egyptian houses and ruined the land. In Goshen, where Israel lived, there were no flies.",
    affected: "From this plague on, Jehovah set Israel apart. The Egyptians were struck. The Israelites were not.",
    god: "No god could stop it — not Ptah, not Thoth",
    godNote: "Not even Ptah, called creator, or Thoth, lord of magic, could keep the swarms out.",
    lesson: "The line was drawn at Goshen. Pharaoh bargained, then hardened his heart again.",
    image: ART.flies,
  },
  {
    id: 5,
    name: "Egyptian Livestock Die",
    short: "Livestock",
    scripture: "Exodus 9:1–7",
    task: "A severe pestilence fell on the livestock of the Egyptians.",
    effect: "Horses, donkeys, camels, cattle, and flocks in the field died. Not one animal belonging to Israel died.",
    affected: "Only Egyptian livestock. Pharaoh checked, and still he refused to let Israel go.",
    god: "Hathor the cow goddess, and Apis the bull",
    godNote: "Egypt’s sacred cow and bull could not save the herds.",
    lesson: "Jehovah made a distinction between the livestock of Egypt and the livestock of Israel.",
    image: ART.livestock,
  },
  {
    id: 6,
    name: "Ashes Become Sores",
    short: "Sores",
    scripture: "Exodus 9:8–12",
    task: "Moses and Aaron threw kiln ashes toward the sky in front of Pharaoh.",
    effect: "The ashes became fine dust, and sores broke out on people and animals. The magicians could not even stand before Moses.",
    affected: "The Egyptians. The gods they trusted for healing did nothing.",
    god: "Thoth, Isis, and Ptah — gods of healing",
    godNote: "The healer gods could not stop the sores or help the magicians to their feet.",
    lesson: "Soot from a kiln, thrown toward heaven, became a plague their priests could not cure.",
    image: ART.boils,
  },
  {
    id: 7,
    name: "Hail, Thunder, and Fire",
    short: "Hail",
    scripture: "Exodus 9:13–35",
    task: "Moses raised his hand, and Jehovah sent the worst hailstorm Egypt had ever seen.",
    effect: "Hail and lightning ruined flax, barley, trees, and anyone left in the field. Goshen had no hail.",
    affected: "Jehovah warned them first. Egyptians who feared his word brought servants and animals under shelter. Those who did not, lost them.",
    god: "Reshpu, said to rule lightning, and Thoth, god of storm",
    godNote: "The storm gods of Egypt could not stop thunder, fire, or hail.",
    lesson: "Wheat and spelt were not yet grown, so they survived the hail — until the locusts came.",
    image: ART.hail,
  },
  {
    id: 8,
    name: "Locusts Eat What Remains",
    short: "Locusts",
    scripture: "Exodus 10:1–20",
    task: "An east wind blew all that day and all night, and brought the locusts.",
    effect: "Locusts covered the land and ate every green thing the hail had left. There had never been a swarm like it.",
    affected: "Egypt’s remaining crops and trees. A strong west wind later drove the locusts into the Red Sea.",
    god: "Min, fertility god and protector of crops",
    godNote: "Min could not protect a single green plant.",
    lesson: "Whatever the hail had spared, the locusts finished.",
    image: ART.locusts,
  },
  {
    id: 9,
    name: "Thick Darkness",
    short: "Darkness",
    scripture: "Exodus 10:21–29",
    task: "Moses stretched out his hand, and a darkness that could be felt fell on Egypt.",
    effect: "For three days no one could see another person or leave their place. All the Israelites had light in their homes.",
    affected: "Egypt sat in darkness. Goshen did not.",
    god: "Ra the sun god, and Horus, a solar god",
    godNote: "The greatest gods of Egypt’s sky could not make the sun shine.",
    lesson: "Pharaoh said Moses would die if he saw his face again. The last plague was still ahead.",
    image: ART.darkness,
  },
  {
    id: 10,
    name: "The Passover Night",
    short: "Passover",
    scripture: "Exodus 11:1–12:36",
    task: "Each house killed a sound one-year-old male sheep or goat and put the blood on the doorway.",
    effect: "At midnight the firstborn died in every unmarked Egyptian house, and the firstborn of the livestock. The angel passed over every house marked with blood.",
    affected: "Not one Israelite firstborn died. Pharaoh rose in the night and told Moses and Aaron to take Israel and go.",
    god: "Pharaoh, treated as a god, and Amon-Ra",
    godNote: "Amon-Ra was said to preserve the firstborn. Pharaoh’s own heir died. Egypt’s gods were judged that night.",
    lesson: "They ate dressed, sandals on, ready to leave — and Israel went out under a full moon to serve Jehovah.",
    image: ART.door,
  },
];

export const SOURCE =
  "Scenes follow Exodus 7–12. How the plagues fell, the sparing of Goshen from the fourth plague on, and the judgment on Egypt’s gods follow explanations published at jw.org, including Learn From the Bible lessons 19–21 and the summary “Egypt’s Gods and the Ten Plagues.” An educational game — not an official publication of Jehovah’s Witnesses.";

export function plagueById(id: number) {
  const found = PLAGUES.find((p) => p.id === id);
  if (!found) throw new Error(`missing plague ${id}`);
  return found;
}

export function shuffle<T>(list: readonly T[]): T[] {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = next[i];
    const b = next[j];
    if (a === undefined || b === undefined) continue;
    next[i] = b;
    next[j] = a;
  }
  return next;
}
