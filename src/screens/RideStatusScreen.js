import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function RideStatusScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.status}>En attente d'un chauffeur...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  status: { fontSize: 20, color: colors.primary, fontWeight: 'bold' },
});
