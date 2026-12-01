import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, Text, View } from 'react-native';
import { z } from 'zod';

import PixelModal from './PixelModal';
import PixelButton from './PixelButton';
import PixelInput from './PixelInput';
import { zodResolver } from '@hookform/resolvers/zod';
import PixelSprite from './PixelSprite';
import PixelIconButton from './PixelIconButton';

type Plant = {
  id: number;
  name: string;
};

type Props = {
  plant: Plant | null;
  onClose: () => void;
  onSave: (id: number, name: string) => Promise<void>;
};

const editPlantSchema = z.object({
  name: z.string().trim().min(1, 'Bitte einen Namen eingeben').max(50, 'Name ist zu lang'),
});

type EditPlantForm = z.infer<typeof editPlantSchema>;

export default function EditPlantModal({ plant, onClose, onSave }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<EditPlantForm>({
    resolver: zodResolver(editPlantSchema),
    defaultValues: {
      name: '',
    },
  });

  useEffect(() => {
    reset({ name: plant?.name ?? '' });
  }, [plant?.id, plant?.name, reset]);

  async function onSubmit(values: EditPlantForm) {
    if (!plant) return;
    await onSave(plant.id, values.name.trim());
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
                onPress={() => console.log('Left')}
                rotation={180}
                scale={4}
              />
              <View className="items-center justify-end pr-4">
                <PixelSprite source={require('../assets/pixel/plants/Cactus.png')} scale={2} idle />
              </View>
              <PixelIconButton
                source={require('../assets/pixel/Triangle-Right.png')}
                onPress={() => console.log('Right')}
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
          <PixelButton title="SAVE" onPress={handleSubmit(onSubmit)} />
        </View>

        <View className="flex-1">
          <PixelButton title="CANCEL" className="bg-rose" onPress={onClose} />
        </View>
      </View>
    </PixelModal>
  );
}
