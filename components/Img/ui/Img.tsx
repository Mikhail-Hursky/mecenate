import { useState } from 'react';
import { Image, ImageStyle, StyleProp, StyleSheet } from 'react-native';
import { ImageResizeMode } from 'react-native/Libraries/Image/ImageResizeMode';
import { Skeleton } from '@/components/Skeleton';

type ImgProps = {
  uri: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: ImageResizeMode;
  blurRadius?: number;
};

export const Img = ({ uri, style, resizeMode, blurRadius }: ImgProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Skeleton style={style} />}
      <Image
        blurRadius={blurRadius}
        resizeMode={resizeMode}
        source={{ uri }}
        style={[style, !loaded && styles.hidden]}
        onLoad={() => setLoaded(true)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    opacity: 0,
  },
});
