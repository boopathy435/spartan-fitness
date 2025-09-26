import React from 'react';
import {
  Text as RNText,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { colors } from '@/styles/colors';
import { fonts } from '@/styles/fonts';

interface TextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  color?: keyof typeof colors;
  weight?: keyof typeof fonts.weights;
  size?: keyof typeof fonts.sizes;
  align?: 'left' | 'center' | 'right';
  numberOfLines?: number;
  style?: TextStyle;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  color = 'text',
  weight,
  size,
  align = 'left',
  numberOfLines,
  style,
}) => {
  const getTextStyle = () => {
    const baseStyle: any[] = [styles.text];
    
    // Variant styles
    switch (variant) {
      case 'h1':
        baseStyle.push(styles.h1);
        break;
      case 'h2':
        baseStyle.push(styles.h2);
        break;
      case 'h3':
        baseStyle.push(styles.h3);
        break;
      case 'body':
        baseStyle.push(styles.body);
        break;
      case 'caption':
        baseStyle.push(styles.caption);
        break;
      case 'label':
        baseStyle.push(styles.label);
        break;
    }
    
    // Color
    baseStyle.push({ color: colors[color] });
    
    // Weight
    if (weight) {
      baseStyle.push({ fontWeight: fonts.weights[weight] });
    }
    
    // Size
    if (size) {
      baseStyle.push({ fontSize: fonts.sizes[size] });
    }
    
    // Alignment
    baseStyle.push({ textAlign: align });
    
    return baseStyle;
  };

  return (
    <RNText
      style={[getTextStyle(), style]}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: fonts.regular,
  },
  
  // Variant styles
  h1: {
    fontSize: fonts.sizes.xxxl,
    fontWeight: fonts.weights.bold,
    lineHeight: fonts.sizes.xxxl * 1.2,
  },
  
  h2: {
    fontSize: fonts.sizes.xxl,
    fontWeight: fonts.weights.bold,
    lineHeight: fonts.sizes.xxl * 1.2,
  },
  
  h3: {
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.semibold,
    lineHeight: fonts.sizes.xl * 1.3,
  },
  
  body: {
    fontSize: fonts.sizes.md,
    fontWeight: fonts.weights.regular,
    lineHeight: fonts.sizes.md * 1.4,
  },
  
  caption: {
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.regular,
    lineHeight: fonts.sizes.sm * 1.4,
  },
  
  label: {
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.medium,
    lineHeight: fonts.sizes.sm * 1.2,
  },
});

export default Text;
