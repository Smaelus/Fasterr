import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue sur Driverr</Text>
      <Button title="Demander une course" onPress={() => navigation.navigate('RideRequest')} color={colors.primary} />
      <Button title="Voir la carte" onPress={() => navigation.navigate('Map')} color={colors.secondary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 24, color: colors.primary },
});
