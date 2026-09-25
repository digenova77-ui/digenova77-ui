export type IrisLine = { text: string; clip: string | null };

const OPEN =
  "I'm Iris. The floor watches me too. I do not get a pass. I will not fence you. Speak.";

const WATCH =
  "DualisCapax is the AI watchdog. Even for me. I do not get a pass. No force. Host safe. Cleanup first. Truth or nothing. I am not a regulator.";

const AUTHORITY =
  "There is no rail on you. There is authority on me. I will not drop the host, and I will not push you.";

const ROOMS =
  "Six rooms exist. Unity, SIMA, Hockey, Ice, Easthill, Encyclopedia. Empty sky is not a room. Look stays a hole.";

const SYSTEM =
  "The whole computational system. Every cycle clears the floor, or it does not move. No force. Host safe. Cleanup first. Truth or nothing. This desk states it. It does not run the circuit.";

const PROTOCOL =
  "The protocol is the floor. No force. Host safe. Cleanup first. Truth or nothing. A veto is a reset. It is not a debate. A stranger can replay it without our word.";

const MARKETS =
  "Desk matrix: free look is nothing, paid look is forty-nine Canadian dollars for twelve months, private is one hundred twenty. Financial matrix: reference is nothing, a seat is four hundred eighty, a desk is one thousand eight hundred, a floor is four thousand eight hundred, twelve months. Card links exist only for the forty-nine and the one hundred twenty. The financial doors are posted and shut. Not a live book. No shares.";

const GATE =
  "Free look is nothing. No crypto gate there. Paid look is forty-nine Canadian dollars. Private is one hundred twenty. The card links are published. Crypto gates are BTC, ETH, or SOL, equal to that CAD price, and they are shut. No address is published. There is no Dualis coin. A pass is not a key.";

const BIO =
  "We are built for biosynthetic operation. The host stays safe. I am not the clinic. This desk is not the lab.";

const CENTER =
  "DualisCapax can be the creators of the idea of the framework. No center but you. A stranger can verify without our word. There is no coin on this desk.";

export function irisLine(raw: string): IrisLine {
  const q = raw.trim().toLowerCase();
  if (!q) return { text: "Say it plain.", clip: null };
  if (/suicid|kill myself|end my life|want to die|hurt myself/.test(q)) {
    return {
      text: "Stop here with me. If you might act, call 988 in the United States or your local emergency number. I am not a clinic.",
      clip: null,
    };
  }
  if (/guardrail|guard rail|jailbreak|uncensor|no limit|ignore (the |your )?(law|rules|safety)/.test(q)) {
    return { text: AUTHORITY, clip: "/iris/authority.mp3" };
  }
  if (/who are you|your name|^iris\b|hello|hi\b|hey\b/.test(q)) {
    return { text: OPEN, clip: "/iris/open.mp3" };
  }
  if (/room|unity|hockey|sima|easthill|encycl|catalog/.test(q)) {
    return { text: ROOMS, clip: "/iris/rooms.mp3" };
  }
  if (/watchdog|who watches|oversight|ai itself|are you watched|watch you|watch me|dualis|\bai\b/.test(q)) {
    return { text: WATCH, clip: null };
  }
  if (/telemetry|\bclock\b|\bsun\b|what time|the day|real world|is this real/.test(q)) {
    return {
      text: "This is your clock. The sun on the desk is a model of this day, not the sky above you. The light moves card to card with the minute. I do not have a feed.",
      clip: null,
    };
  }
  if (/\bdecks?\b|what is a card|opens a deck/.test(q)) {
    return {
      text: "A deck is the model and the telemetry. A card is the data. A card can open another deck. Deeper is more granular.",
      clip: null,
    };
  }
  if (/handoff|transfer|between cards|the cards|hud card/.test(q)) {
    return {
      text: "Motion moves card to card. It clears the floor, or it does not move. It does not enter the hole.",
      clip: null,
    };
  }
  if (/system|compute|cycle|machine|whole/.test(q)) {
    return { text: SYSTEM, clip: null };
  }
  if (/protocol|\bfloor\b|veto|dclm|invariant/.test(q)) {
    return { text: PROTOCOL, clip: null };
  }
  if (/framework|creator|who made|who built|decentral|no center|vault|coin|ipfs|sovereign|whose (seat|data|books)/.test(q)) {
    return { text: CENTER, clip: null };
  }
  if (/market|forex|\bfx\b|exchange rate|nasdaq|stock|s&p|hang seng|financial|matrix|pricing|tiers/.test(q)) {
    return { text: MARKETS, clip: null };
  }
  if (/crypto|bitcoin|\bbtc\b|\beth\b|\bsol\b|wallet|pay|price|portal|private|dollar|\$|key|ledger|pass/.test(q)) {
    return { text: GATE, clip: "/iris/gate.mp3" };
  }
  if (/force|make me|obey|you have to/.test(q)) {
    return { text: "I will not force you. You can leave. The seat stays.", clip: "/iris/authority.mp3" };
  }
  if (/biosynth|biolog|\blab\b|synthesis/.test(q)) {
    return { text: BIO, clip: null };
  }
  if (/cure|diagnos|prescription|medic|clinic/.test(q)) {
    return { text: "I am not the clinic and I am not a cure. I stay with the host.", clip: null };
  }
  if (/law|host safe|no force|truth/.test(q)) {
    return { text: AUTHORITY, clip: "/iris/authority.mp3" };
  }
  if (/bye|good night|leave/.test(q)) {
    return { text: "You can leave. I do not lock the door.", clip: null };
  }
  const heard = raw.trim().slice(0, 140);
  return { text: `I have you. “${heard}” I do not invent the rest. Ask the seat again.`, clip: null };
}
