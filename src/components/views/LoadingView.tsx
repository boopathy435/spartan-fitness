import React from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';
import Text from '../texts/Text';

interface LoadingViewProps {
  message?: string;
  size?: 'small' | 'large';
  color?: string;
  backgroundColor?: string;
}

const LoadingView: React.FC<LoadingViewProps> = ({
  message = 'Loading...',
  size = 'large',
  color = colors.primary,
  backgroundColor = colors.background,
}) => {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <ActivityIndicator size={size} color={color} />
      {message && (
        <Text
          variant="body"
          color="textSecondary"
          style={styles.message}
        >
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...sharedStyles.centerContainer,
    padding: 20,
  },
  
  message: {
    marginTop: 16,
    textAlign: 'center',
  },
});

export default LoadingView;
