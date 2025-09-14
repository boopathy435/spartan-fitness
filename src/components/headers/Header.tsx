import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/styles/colors';
import { fonts } from '@/styles/fonts';

interface HeaderProps {
  title: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  showBackButton?: boolean;
  onBackPress?: () => void;
  backgroundColor?: string;
  titleColor?: string;
  iconColor?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  showBackButton = false,
  onBackPress,
  backgroundColor = colors.primary,
  titleColor = colors.textOnPrimary,
  iconColor = colors.textOnPrimary,
}) => {
  const insets = useSafeAreaInsets();
  const statusBarHeight = Platform.OS === 'ios' ? insets.top : StatusBar.currentHeight || 0;

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={backgroundColor}
        translucent={Platform.OS === 'android'}
      />
      <View
        style={[
          styles.header,
          {
            backgroundColor,
            paddingTop: statusBarHeight,
          },
        ]}
      >
        <View style={styles.headerContent}>
          {/* Left side */}
          <View style={styles.leftContainer}>
            {showBackButton && (
              <TouchableOpacity
                onPress={onBackPress}
                style={styles.iconButton}
              >
                <Ionicons
                  name="arrow-back"
                  size={24}
                  color={iconColor}
                />
              </TouchableOpacity>
            )}
            
            {leftIcon && !showBackButton && (
              <TouchableOpacity
                onPress={onLeftPress}
                style={styles.iconButton}
              >
                <Ionicons
                  name={leftIcon}
                  size={24}
                  color={iconColor}
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Center - Title */}
          <View style={styles.centerContainer}>
            <Text style={[styles.title, { color: titleColor }]} numberOfLines={1}>
              {title}
            </Text>
          </View>

          {/* Right side */}
          <View style={styles.rightContainer}>
            {rightIcon && (
              <TouchableOpacity
                onPress={onRightPress}
                style={styles.iconButton}
              >
                <Ionicons
                  name={rightIcon}
                  size={24}
                  color={iconColor}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 56,
  },
  
  leftContainer: {
    width: 48,
    alignItems: 'flex-start',
  },
  
  centerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  
  rightContainer: {
    width: 48,
    alignItems: 'flex-end',
  },
  
  iconButton: {
    padding: 8,
    borderRadius: 20,
  },
  
  title: {
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    textAlign: 'center',
  },
});

export default Header;
