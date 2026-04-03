import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';

interface ResponsiveHeaderProps {
  title: string;
}

export function ResponsiveHeader({ title }: ResponsiveHeaderProps) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={[styles.title, isTablet && styles.titleTablet]}>
          {title}
        </Text>
        <Text style={styles.subtitle}>Modern dashboard design</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#4f46e5',
  },
  header: {
    backgroundColor: '#4f46e5',
    paddingTop: 14,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#312e81',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },
  titleTablet: {
    fontSize: 34,
  },
  subtitle: {
    marginTop: 6,
    color: '#c7d2fe',
    fontSize: 14,
    fontWeight: '500',
  },
});