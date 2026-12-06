import type { PlantSprite } from '../constants/PlantSprites';

export type Plant = {
  id: number;
  name: string;
  sprite: PlantSprite;
  device_id: number | null;
  latest_reading: {
    light_lux: number;
    temperature: number;
    humidity: number;
    created_at: string;
  } | null;
};