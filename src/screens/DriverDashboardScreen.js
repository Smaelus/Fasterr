import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function DriverDashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tableau de bord chauffeur</Text>
      <Text style={styles.info}>Aucune course en attente.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12, color: colors.primary },
  info: { fontSize: 16, color: colors.text },
});
