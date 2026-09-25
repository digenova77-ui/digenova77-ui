export const LAW = ["NO_FORCE", "HOST_SAFE", "CLEANUP_FIRST", "TRUTH_OR_NOTHING"] as const;

export type LiveBot = {
  id: string;
  slot: "A" | "B" | "C" | "D" | "E";
  name: string;
  workflow: string;
  minutes: [number, number];
  job: string;
};

/** Roster from src/engine/BOTS.md. Slots are cron minutes, not a claim that a run just happened. */
export const LIVE: LiveBot[] = [
  {
    id: "golf",
    slot: "A",
    name: "Golf USA envelopes",
    workflow: "golf_usa_envelopes.yml",
    minutes: [7, 37],
    job: "Course cite harvest",
  },
  {
    id: "girls",
    slot: "B",
    name: "Hockey girls OWHA",
    workflow: "hockey_girls_owha.yml",
    minutes: [12, 42],
    job: "Branch index",
  },
  {
    id: "boys",
    slot: "C",
    name: "Hockey boys OMHA U16",
    workflow: "hockey_boys_omha_u16.yml",
    minutes: [17, 47],
    job: "Dualis seat packs",
  },
  {
    id: "factory",
    slot: "D",
    name: "Factory receipt",
    workflow: "factory_workers.yml",
    minutes: [22, 52],
    job: "Honest tick only",
  },
  {
    id: "ice",
    slot: "E",
    name: "Ice session bot",
    workflow: "ice_session_bot.yml",
    minutes: [27, 57],
    job: "This chat's law on GitHub",
  },
];

export const DEMOTED = [
  { id: "runner", file: "swarm_runner.yml", why: "Demoted. Do not schedule." },
  { id: "fleet", file: "swarm_bot_fleet.yml", why: "Demoted. Do not schedule." },
  { id: "mesh", file: "unity_mesh.yml", why: "Schedule stays off the clock." },
] as const;

/** GrokBots in chat. Not clones of the factory slots. */
export const NOT_THESE = [
  "Chief of Staff",
  "Ice Watchdog",
  "DCLM Eyes",
  "DCLM Meaning",
  "Ice Web",
] as const;

export function botById(id: string) {
  return LIVE.find((b) => b.id === id) ?? LIVE[0];
}

export function onThisMinute(bot: LiveBot, minute: number) {
  return bot.minutes[0] === minute || bot.minutes[1] === minute;
}

export function nextMark(minute: number) {
  const marks = LIVE.flatMap((bot) => bot.minutes.map((m) => ({ bot, m })));
  const upcoming = marks.find((x) => x.m > minute) ?? marks[0];
  const wait = upcoming.m > minute ? upcoming.m - minute : 60 - minute + upcoming.m;
  return { ...upcoming, wait };
}

export function polar(minute: number, radiusPct: number) {
  const rad = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  const x = 50 + Math.cos(rad) * radiusPct;
  const y = 50 + Math.sin(rad) * radiusPct;
  return {
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
  };
}
