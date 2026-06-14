import { View, Text, StyleSheet } from 'react-native'

export default function BillingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Invoice</Text>
      <Text style={styles.subtitle}>Create sale or purchase invoices</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F172A' },
  title: { fontSize: 24, fontWeight: '700', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: '#94A3B8', marginTop: 4 },
})
