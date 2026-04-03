import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { ResponsiveHeader } from '../../src/components/ResponsiveHeader';
import { AdaptiveLayout } from '../../src/components/AdaptiveLayout';
import { GridLayout, Card } from '../../src/components/GridLayout';

export default function Index() {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1518655048521-f130df041f66?auto=format&fit=crop&w=1400&q=80' }}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ResponsiveHeader title="Lab 12 App" />

        <AdaptiveLayout>
          <View style={styles.hero}>
            <Text style={styles.heroTitle}>Creative UI Dashboard</Text>
            <Text style={styles.heroText}>
              Stylish cards, soft shadows, premium colors and modern layout.
            </Text>
          </View>

          <GridLayout columns={2} spacing={18}>
            <Card title="Analytics" subtitle="Weekly progress">
              <Text style={styles.bigText}>+24%</Text>
              <Text style={styles.smallText}>Growth compared to last week.</Text>
            </Card>

            <Card title="Users" subtitle="New registrations">
              <Text style={styles.bigText}>1,284</Text>
              <Text style={styles.smallText}>New active users joined.</Text>
            </Card>

            <Card title="Revenue" subtitle="Monthly income">
              <Text style={styles.bigText}>$8,420</Text>
              <Text style={styles.smallText}>Stable and strong result.</Text>
            </Card>

            <Card title="Tasks" subtitle="Daily progress">
              <Text style={styles.bigText}>18/24</Text>
              <Text style={styles.smallText}>Most tasks are completed.</Text>
            </Card>
          </GridLayout>
        </AdaptiveLayout>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
  },
  hero: {
    marginHorizontal: 18,
    marginTop: 18,
    marginBottom: 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 28,
    padding: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
  },
  heroText: {
    color: '#e5e7eb',
    fontSize: 15,
    lineHeight: 22,
  },
  bigText: {
    fontSize: 30,
    fontWeight: '800',
    color: '#4f46e5',
    marginBottom: 8,
  },
  smallText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
});