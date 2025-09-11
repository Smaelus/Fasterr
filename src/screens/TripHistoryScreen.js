import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import colors from '../theme/colors';

const mockTrips = [
  { id: '1', from: 'Paris', to: 'Versailles', date: '2025-09-10' },
  { id: '2', from: 'Lyon', to: 'Marseille', date: '2025-09-09' },
];

export default function TripHistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historique des courses</Text>
      <FlatList
        data={mockTrips}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.trip}>
            <Text>{item.from} → {item.to}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: colors.primary },
  trip: { padding: 12, borderBottomWidth: 1, borderColor: colors.border },
  date: { color: colors.muted, fontSize: 12 },
});
