import { StyleSheet, View } from "react-native";
import Colors from "../../constants/Colors";

export default function Card({ children }) {
 return (
  <View style={styles.card}>
   {children}
  </View>
 )
}

const styles = StyleSheet.create({
 card: {
  alignItems: 'center',
  marginTop: 50,
  marginHorizontal: 24,
  padding: 16,
  backgroundColor: Colors.primary800,
  elevation: 24,
  shadowColor: '#000',
  shadowOpacity: 0.28,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 14 },
  borderRadius: 8
 },
})