import { Pressable, View } from 'react-native';

import PixelSprite from './PixelSprite';

type Props = {
  source: number;
  onPress: () => void;
  scale?: number;
  rotation?: 0 | 90 | 180 | 270;
};

export default function PixelIconButton({ source, onPress, scale = 2, rotation = 0 }: Props) {
  return (
    <Pressable onPress={onPress}>
      <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
        <PixelSprite source={source} scale={scale} />
      </View>
    </Pressable>
  );
}
