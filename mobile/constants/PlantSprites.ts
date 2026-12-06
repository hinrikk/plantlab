export const PLANT_SPRITES = {
  cactus: require('../assets/pixel/plants/Cactus.png'),
  monstera: require('../assets/pixel/plants/Monstera.png'),
  // Add more plants here
} as const;

export type PlantSprite = keyof typeof PLANT_SPRITES;

export const PLANT_SPRITE_NAMES = Object.keys(
  PLANT_SPRITES
) as PlantSprite[];