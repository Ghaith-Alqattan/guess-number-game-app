import { Alert, FlatList, StyleSheet, Text, View } from "react-native";
import Title from "../components/ui/Title";
import { useEffect, useState } from "react";
import NumberContainer from "../components/game/NumberContainer";
import PrimaryButton from "../components/ui/PrimaryButton";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";
import { Ionicons } from "@expo/vector-icons";
import GuessLogItem from "../components/game/GuessLogItem";

export default function GameScreen({ guessNumber, onGameIsOver }) {

 function generateRandomBetween(min, max, exclude) {
  const rndNum = Math.floor(Math.random() * (max - min)) + min;

  if (rndNum === exclude) {
   return generateRandomBetween(min, max, exclude);
  } else {
   return rndNum;
  }
 }

 let minBoundary = 1
 let maxBoundary = 100
 const initialGuess = generateRandomBetween(1, 100, guessNumber)
 const [currentGuess, setCurrentGuess] = useState(initialGuess)
 const [guessRounds, setGuessRounds] = useState([])

 useEffect(() => {
  if (currentGuess == guessNumber) {
   onGameIsOver(guessRounds.length)
  }
 }, [currentGuess, guessNumber, onGameIsOver])


 const nextGuessHandler = (direction) => {
  if (direction === 'lower' && currentGuess < guessNumber || direction === 'greater' && currentGuess > guessNumber) {
   Alert.alert(
    "Don't Lie!",
    "You know thats a wrong choice!",
    [{ text: "Sorry!", style: 'cancel' }]
   )
   return
  }

  if (direction === 'lower') {
   maxBoundary = currentGuess
  } else {
   minBoundary = currentGuess + 1
  }
  const newRndNumber = generateRandomBetween(minBoundary, maxBoundary, currentGuess)
  setCurrentGuess(newRndNumber)
  setGuessRounds(prevGuessRounds => [newRndNumber, ...prevGuessRounds])
 }

 const guessRoundsLength = guessRounds.length



 return (
  <View style={styles.screen}>
   <Title>Opponent's Guess</Title>
   <NumberContainer>{currentGuess}</NumberContainer>
   {/* Guess */}
   <Card>
    <InstructionText style={styles.InstructionText}>Higher or Lower?</InstructionText>
    {/* Buttons */}
    <View style={styles.buttonsContainer}>
     <View style={styles.buttonContainer}>
      <PrimaryButton onPress={nextGuessHandler.bind(this, 'greater')}> <Ionicons name='remove' size={24} color='white' /> </PrimaryButton>
     </View>
     <View style={styles.buttonContainer}>
      <PrimaryButton onPress={nextGuessHandler.bind(this, 'lower')}><Ionicons name='add' size={24} color='white' /></PrimaryButton>
     </View>
    </View>
   </Card>

   {/* {guessRounds?.map((guessRound, index) => (
     <Text key={index}>{guessRound}</Text>
    ))} */}
   <FlatList style={styles.list} alwaysBounceVertical data={guessRounds} renderItem={(itemData) => <GuessLogItem roundNumber={guessRoundsLength - itemData.index} guess={guessRoundsLength} />} keyExtractor={(item) => item} />

  </View>
 )
}


const styles = StyleSheet.create({
 screen: {
  flex: 1,
  padding: 50
 },
 buttonsContainer: {
  flexDirection: 'row',
 },
 InstructionText: {
  marginBottom: 16
 },
 buttonContainer: {
  flex: 1
 },
 list: {
  flex: 1,
  padding: 16
 }
})