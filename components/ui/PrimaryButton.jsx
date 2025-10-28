import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "../../constants/Colors";

export default function PrimaryButton({ children, onPress }) {

 return (
  <View style={styles.buttonOuterContainer}>
   <Pressable onPress={onPress} style={({ pressed }) => pressed ? [styles.buttonInnerContainer, styles.pressed] : styles.buttonInnerContainer} android_ripple={{ color: '#57042eff' }}>
    <Text style={styles.buttonText}>{children}</Text>
   </Pressable>
  </View>
 )
}

const styles = StyleSheet.create({
 buttonOuterContainer: {
  margin: 4,
  overflow: 'hidden'
 },
 buttonText: {
  color: '#ffffff',
  textAlign: 'center',
  fontFamily: 'open-sans'
 },
 buttonInnerContainer: {
  backgroundColor: Colors.primary500,
  paddingHorizontal: 16,
  paddingVertical: 8,
  borderRadius: 28,
 },
 pressed: {
  opacity: 0.75,
 }
})