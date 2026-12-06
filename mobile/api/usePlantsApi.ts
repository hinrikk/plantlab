import { useAuth } from '../context/AuthContext';
import { API_URL } from '../constants/Api';
import { PlantSprite } from 'constants/PlantSprites';

export function usePlantsApi() {
  const { token } = useAuth();

  async function getPlants() {
    const response = await fetch(`${API_URL}/plants`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Failed to fetch plants: ${response.status} ${message}`);
    }

    return response.json();
  }

  async function addDeviceToPlant(plantId: number, deviceId: number) {
    const response = await fetch(`${API_URL}/plants/${plantId}/device`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        device_id: deviceId,
      }),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Failed to add device: ${response.status} ${message}`);
    }

    return response.json();
  }

  async function createPlant(name: string, sprite: PlantSprite = 'cactus') {
    const response = await fetch(`${API_URL}/plants`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, sprite }),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Failed to create plant: ${response.status} ${message}`);
    }

    return response.json();
  }

  async function deletePlant(plantId: number) {
    const response = await fetch(`${API_URL}/plants/${plantId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Failed to delete plant: ${response.status} ${message}`);
    }
  }

  async function updatePlant(
    id: number,
    name: string,
    sprite: PlantSprite
  ) {
    const response = await fetch(`${API_URL}/plants/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, sprite }),
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Failed to update plant: ${response.status} ${message}`);
    }
  }

  return {
    getPlants,
    addDeviceToPlant,
    createPlant,
    deletePlant,
    updatePlant,
  };
}
