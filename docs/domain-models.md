# Domain Models

## Player

`PlayerState`

- `id`: string
- `name`: string
- `currency`: number
- `stamina`: number
- `pityCounter`: number
- `party`: string[] of owned instance ids
- `roster`: `OwnedCharacter[]`

## Owned character

`OwnedCharacter`

- `instanceId`: string
- `characterId`: string
- `level`: number
- `copies`: number
- `obtainedAt`: ISO timestamp

## Character definition

`CharacterDefinition`

- `id`: string
- `name`: string
- `emoji`: string
- `rarity`: `Common | Rare | Epic | Legendary`
- `classType`: `Guardian | Striker | Ranger | Mystic`
- `stats`: `hp`, `atk`, `def`, `spd`
- `passive`: `name`, `description`
- `activeSkill`: `name`, `description`, `powerMultiplier`

## Banner config

`GachaConfig`

- `singlePullCost`: number
- `tenPullCost`: number
- `rarePityThreshold`: number
- `rates`: rarity to decimal probability

## Enemy definition

`EnemyDefinition`

- `id`: string
- `name`: string
- `emoji`: string
- `stats`: `hp`, `atk`, `def`, `spd`

## Invariants

- Rarity rates must sum to `1`.
- Pulls always consume currency server-side before the result is persisted.
- When pity triggers, the pull result must be at least `Rare`.
- `party` may only reference owned instance ids.
