import { z } from "zod";

export const rarities = ["Common", "Rare", "Epic", "Legendary"] as const;
export type Rarity = (typeof rarities)[number];

export const classTypes = ["Guardian", "Striker", "Ranger", "Mystic"] as const;
export type ClassType = (typeof classTypes)[number];

export const statBlockSchema = z.object({
  hp: z.number().int().positive(),
  atk: z.number().int().positive(),
  def: z.number().int().nonnegative(),
  spd: z.number().int().positive()
});

export type StatBlock = z.infer<typeof statBlockSchema>;

export const passiveSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1)
});

export const activeSkillSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  powerMultiplier: z.number().positive()
});

export const characterDefinitionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  emoji: z.string().min(1),
  rarity: z.enum(rarities),
  classType: z.enum(classTypes),
  stats: statBlockSchema,
  passive: passiveSchema,
  activeSkill: activeSkillSchema
});

export type CharacterDefinition = z.infer<typeof characterDefinitionSchema>;

export const ownedCharacterSchema = z.object({
  instanceId: z.string().min(1),
  characterId: z.string().min(1),
  level: z.number().int().min(1),
  copies: z.number().int().min(1),
  obtainedAt: z.string().datetime()
});

export type OwnedCharacter = z.infer<typeof ownedCharacterSchema>;

export const playerStateSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  currency: z.number().int().min(0),
  stamina: z.number().int().min(0),
  pityCounter: z.number().int().min(0),
  party: z.array(z.string()),
  roster: z.array(ownedCharacterSchema)
});

export type PlayerState = z.infer<typeof playerStateSchema>;

export const gachaConfigSchema = z.object({
  singlePullCost: z.number().int().positive(),
  tenPullCost: z.number().int().positive(),
  rarePityThreshold: z.number().int().positive(),
  rates: z.record(z.enum(rarities), z.number().min(0).max(1))
});

export type GachaConfig = z.infer<typeof gachaConfigSchema>;

export const enemyDefinitionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  emoji: z.string().min(1),
  stats: statBlockSchema
});

export type EnemyDefinition = z.infer<typeof enemyDefinitionSchema>;

export const pullOutcomeSchema = z.object({
  instance: ownedCharacterSchema,
  definition: characterDefinitionSchema,
  triggeredPity: z.boolean()
});

export type PullOutcome = z.infer<typeof pullOutcomeSchema>;

export const bootstrapResponseSchema = z.object({
  player: playerStateSchema,
  characters: z.array(characterDefinitionSchema),
  enemies: z.array(enemyDefinitionSchema),
  gacha: gachaConfigSchema
});

export type BootstrapResponse = z.infer<typeof bootstrapResponseSchema>;

export const pullRequestSchema = z.object({
  count: z.union([z.literal(1), z.literal(10)])
});

export type PullRequest = z.infer<typeof pullRequestSchema>;

export const pullResponseSchema = z.object({
  results: z.array(pullOutcomeSchema),
  player: playerStateSchema
});

export type PullResponse = z.infer<typeof pullResponseSchema>;

export const CHARACTERS: CharacterDefinition[] = [
  {
    id: "ember-vow",
    name: "Ember Vow",
    emoji: "🔥",
    rarity: "Legendary",
    classType: "Striker",
    stats: { hp: 1180, atk: 180, def: 72, spd: 112 },
    passive: { name: "Ashen Momentum", description: "Gains ATK after defeating a target." },
    activeSkill: { name: "Solar Rend", description: "Heavy single-target fire strike.", powerMultiplier: 2.2 }
  },
  {
    id: "moss-guard",
    name: "Moss Guard",
    emoji: "🛡️",
    rarity: "Epic",
    classType: "Guardian",
    stats: { hp: 1350, atk: 92, def: 120, spd: 76 },
    passive: { name: "Bastion Bark", description: "Reduces the first hit taken each wave." },
    activeSkill: { name: "Root Wall", description: "Raises defense and taunts enemies.", powerMultiplier: 1.1 }
  },
  {
    id: "gale-bit",
    name: "Gale Bit",
    emoji: "🪽",
    rarity: "Rare",
    classType: "Ranger",
    stats: { hp: 860, atk: 124, def: 48, spd: 126 },
    passive: { name: "Tailwind", description: "Acts sooner after using a skill." },
    activeSkill: { name: "Sky Pin", description: "Fast ranged strike.", powerMultiplier: 1.6 }
  },
  {
    id: "tidal-hex",
    name: "Tidal Hex",
    emoji: "🌊",
    rarity: "Epic",
    classType: "Mystic",
    stats: { hp: 920, atk: 142, def: 55, spd: 108 },
    passive: { name: "Undertow", description: "Skills weaken enemy damage briefly." },
    activeSkill: { name: "Riptide Mark", description: "Magic burst that softens armor.", powerMultiplier: 1.9 }
  },
  {
    id: "cinder-scout",
    name: "Cinder Scout",
    emoji: "🏹",
    rarity: "Common",
    classType: "Ranger",
    stats: { hp: 760, atk: 96, def: 42, spd: 118 },
    passive: { name: "Flare Tip", description: "Basic attacks deal minor bonus damage." },
    activeSkill: { name: "Scorch Bolt", description: "Simple flaming arrow.", powerMultiplier: 1.4 }
  },
  {
    id: "dusk-knuckle",
    name: "Dusk Knuckle",
    emoji: "🥊",
    rarity: "Common",
    classType: "Striker",
    stats: { hp: 890, atk: 102, def: 50, spd: 101 },
    passive: { name: "Cheap Shot", description: "Deals extra damage to healthy targets." },
    activeSkill: { name: "Night Jab", description: "Short burst melee combo.", powerMultiplier: 1.45 }
  }
];

export const ENEMIES: EnemyDefinition[] = [
  {
    id: "slime-scout",
    name: "Slime Scout",
    emoji: "🟢",
    stats: { hp: 540, atk: 78, def: 18, spd: 84 }
  },
  {
    id: "ruin-wisp",
    name: "Ruin Wisp",
    emoji: "👻",
    stats: { hp: 620, atk: 96, def: 26, spd: 109 }
  }
];

export const GACHA_CONFIG: GachaConfig = {
  singlePullCost: 100,
  tenPullCost: 950,
  rarePityThreshold: 10,
  rates: {
    Common: 0.7,
    Rare: 0.2,
    Epic: 0.08,
    Legendary: 0.02
  }
};

export function assertValidRates(config: GachaConfig): void {
  const sum = Object.values(config.rates).reduce((total, value) => total + value, 0);
  if (Math.abs(sum - 1) > 0.0001) {
    throw new Error(`Invalid gacha rates. Expected 1, received ${sum}.`);
  }
}
