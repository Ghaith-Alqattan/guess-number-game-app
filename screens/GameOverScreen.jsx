import { Image, StyleSheet, Text, View } from "react-native";
import Title from "../components/ui/Title";
import Colors from "../constants/Colors";
import PrimaryButton from "../components/ui/PrimaryButton";

export default function GameOverScreen({ rounds, number, onRestart }) {
 return (
  <View style={styles.rootContainer}>
   <Title>Game Over!</Title>
   <View style={styles.imageContainer}>
    <Image style={styles.image} source={require('../assets/images/success.png')} />
   </View>
   <Text style={styles.summaryText}>Your phone needed <Text style={styles.highlight}>{rounds}</Text> rounds to guess the number <Text style={styles.highlight}>{number}</Text>.</Text>
   <View style={styles.newGameContainer}>
    <PrimaryButton onPress={onRestart}>Start new Game</PrimaryButton>
   </View>
  </View>
 )
}

const styles = StyleSheet.create({
 rootContainer: {
  flex: 1,
  padding: 24,
  justifyContent: 'center',
  alignItems: 'center'
 },
 imageContainer: {
  width: 300,
  height: 300,
  borderRadius: '50%',
  borderWidth: 3,
  borderColor: Colors.primary800,
  overflow: 'hidden',
  margin: 36
 },
 image: {
  width: '100%',
  height: '100%'
 },
 summaryText: {
  fontFamily: 'open-sans',
  fontSize: 24,
  textAlign: 'center',
  color: Colors.primary800
 },
 highlight: {
  fontFamily: 'open-sans-bold',
  color: Colors.primary500
 },
 newGameContainer: {
  marginVertical: 24
 }
}) 
