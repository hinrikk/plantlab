import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';
import { z } from 'zod';

import PixelModal from './PixelModal';
import PixelButton from './PixelButton';
import PixelInput from './PixelInput';
import { zodResolver } from '@hookform/resolvers/zod';
import PixelSprite from './PixelSprite';
import PixelIconButton from './PixelIconButton';
import {
  PLANT_SPRITES,
  PLANT_SPRITE_NAMES,
  type PlantSprite,
} from '../constants/PlantSprites';
import type { Plant } from '../types/plant';

type Props = {
  plant: Plant | null;
  onClose: () => void;
  onSave: (id: number, name: string, sprite: PlantSprite) => Promise<void>;
};

const editPlantSchema = z.object({
  name: z.string().trim().min(1, 'Enter name').max(50, 'Name too long'),
  sprite: z.enum(PLANT_SPRITE_NAMES),
});

type EditPlantForm = z.infer<typeof editPlantSchema>;


export default function EditPlantModal({ plant, onClose, onSave }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<EditPlantForm>({
    resolver: zodResolver(editPlantSchema),
    defaultValues: {
      name: '',
      sprite: 'cactus',
    },
  });

  const selectedSprite = watch('sprite');

  useEffect(() => {
    reset({
      name: plant?.name ?? '',
      sprite: plant?.sprite ?? 'cactus',
    });
  }, [plant?.id, plant?.name, plant?.sprite, reset]);

  async function onSubmit(values: EditPlantForm) {
    if (!plant) return;
    console.log(values)
    await onSave(plant.id, values.name.trim(), values.sprite);
  }

  function changeSprite(direction: number) {
    const currentIndex = PLANT_SPRITE_NAMES.indexOf(selectedSprite);

    const nextIndex =
      (currentIndex + direction + PLANT_SPRITE_NAMES.length) %
      PLANT_SPRITE_NAMES.length;

    setValue('sprite', PLANT_SPRITE_NAMES[nextIndex], {
      shouldDirty: true,
      shouldValidate: true,
    });
  }


  return (
    <PixelModal visible={plant !== null} onClose={onClose}>
      <Text className="font-pixelTitle text-3xl">Edit Plant</Text>

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <>
            <View className="flex-row items-center justify-center">
              <PixelIconButton
                source={require('../assets/pixel/Triangle-Right.png')}
                onPress={() => changeSprite(-1)}
                rotation={180}
                scale={4}
              />

              <View className="items-center justify-end px-4">
                <PixelSprite
                  source={PLANT_SPRITES[selectedSprite]}
                  scale={2}
                  idle
                />
              </View>

              <PixelIconButton
                source={require('../assets/pixel/Triangle-Right.png')}
                onPress={() => changeSprite(1)}
                rotation={0}
                scale={4}
              />
            </View>
            <PixelInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Plant Name"
            />

            {error && <Text className="font-pixel text-red-500">{error.message}</Text>}
          </>
        )}
      />
      <View className="flex-row gap-2">
        <View className="flex-1">
          <PixelButton title="SAVE" onPress={handleSubmit(onSubmit)}/>
        </View>

        <View className="flex-1">
          <PixelButton title="CANCEL" className="bg-rose" onPress={onClose} />
        </View>
      </View>
    </PixelModal>
  );
}
