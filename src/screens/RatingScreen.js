import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function RatingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Noter la course</Text>
      <Text style={styles.info}>Merci pour votre feedback !</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: colors.primary },
  info: { fontSize: 16, color: colors.text },
});
