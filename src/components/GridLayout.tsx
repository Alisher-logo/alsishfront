import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

interface GridLayoutProps {
  children: React.ReactNode;
  columns?: number;
  spacing?: number;
}

export function GridLayout({
  children,
  columns = 2,
  spacing = 18,
}: GridLayoutProps) {
  const { width } = useWindowDimensions();
  const isPhone = width < 768;
  const actualColumns = isPhone ? 1 : columns;

  const itemWidth = (width - spacing * (actualColumns + 1)) / actualColumns;
  const items = React.Children.toArray(children);
  const rows: React.ReactNode[][] = [];

  for (let i = 0; i < items.length; i += actualColumns) {
    rows.push(items.slice(i, i + actualColumns));
  }

  return (
    <View style={[styles.container, { padding: spacing }]}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={[styles.row, { marginBottom: spacing }]}>
          {row.map((item, colIndex) => (
            <View
              key={colIndex}
              style={[
                styles.item,
                {
                  width: itemWidth,
                  marginRight: colIndex < actualColumns - 1 ? spacing : 0,
                },
              ]}
            >
              {item}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

interface CardProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function Card({ title, subtitle, children }: CardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>PREMIUM</Text>
      </View>

      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}

      <View style={styles.line} />

      <View style={styles.contentBox}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
  },
  item: {
    flex: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#1e1b4b',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 7,
    borderWidth: 1,
    borderColor: '#e0e7ff',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ede9fe',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 14,
  },
  badgeText: {
    color: '#6d28d9',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 14,
  },
  line: {
    height: 1,
    backgroundColor: '#ede9fe',
    marginBottom: 14,
  },
  contentBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 14,
  },
});