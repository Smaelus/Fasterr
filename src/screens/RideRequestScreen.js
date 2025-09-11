import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function RideRequestScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demander une course</Text>
      <Button title="Confirmer" onPress={() => navigation.navigate('RideStatus')} color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: colors.text },
});
