import { useState, useCallback } from 'react';
import {
  NativeSyntheticEvent,
  StyleProp,
  StyleSheet,
  Text as RNText,
  TextLayoutEventData,
  TextStyle,
  View,
} from 'react-native';
import { COLORS, typography } from '@/theme/tokens';
import { Text } from '@/components/Text';
import { ButtonLink } from '@/components/ButtonLink';

type ExpandableTextProps = {
  text: string;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
};

export const ExpandableText = ({ text, numberOfLines = 2, style }: ExpandableTextProps) => {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);

  const onTextLayout = useCallback(
    (e: NativeSyntheticEvent<TextLayoutEventData>) => {
      setIsTruncated(e.nativeEvent.lines.length > numberOfLines);
    },
    [numberOfLines],
  );

  return (
    <View>
      <RNText style={[styles.hidden, styles.measurement, style]} onTextLayout={onTextLayout}>
        {text}
      </RNText>

      <Text numberOfLines={expanded ? undefined : numberOfLines} style={style}>
        {text}
      </Text>

      {isTruncated && !expanded && (
        <ButtonLink
          label="Показать еще"
          style={styles.overlay}
          labelStyle={[style, styles.buttonText]}
          onPress={() => setExpanded(true)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hidden: {
    position: 'absolute',
    opacity: 0,
    pointerEvents: 'none',
  },
  measurement: {
    ...typography.medium,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    paddingLeft: 6,
  },
  buttonText: {
    paddingLeft: 6,
    backgroundColor: COLORS.white,
  },
});
