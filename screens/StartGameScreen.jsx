import { Alert, StyleSheet, TextInput, View } from "react-native";
import PrimaryButton from "../components/ui/PrimaryButton";
import { useState } from "react";
import Colors from "../constants/Colors";
import Title from "../components/ui/Title";
import Card from "../components/ui/Card";
import InstructionText from "../components/ui/InstructionText";

export default function StartGameScreen({ onPick }) {
 const [enteredNumber, setEnteredNumber] = useState('')

 const enteringNumberHandling = (currentNumber) => {
  setEnteredNumber(currentNumber)
 }

 const resetHandling = () => {
  setEnteredNumber('')
 }

 const confirmHandling = () => {
  const chosenNumber = parseInt(enteredNumber)

  if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
   return Alert.alert(
    'Invalid Number',
    'The number most be chosen between 1 and 99',
    [{ text: 'Got it', style: 'destructive', onPress: resetHandling }]
   )
  }
  onPick(enteredNumber)
 }

 return (
  <View style={styles.rootContainer}>
   <Title>Choose a number</Title>
   <Card>
    <InstructionText>Enter a Number</InstructionText>
    <TextInput style={styles.numberInput} value={enteredNumber} maxLength={2} keyboardType="number-pad" autoCapitalize="none" autoCorrect={false} onChangeText={enteringNumberHandling} />
    {/* buttons */}
    <View style={styles.buttonsContainer}>
     <View style={styles.buttonContainer}><PrimaryButton onPress={resetHandling}>Reset</PrimaryButton></View>
     <View style={styles.buttonContainer}><PrimaryButton onPress={confirmHandling}>Confirm</PrimaryButton></View>
    </View>
   </Card>
  </View>
 )
}

const styles = StyleSheet.create({
 rootContainer: {
  flex: 1,
  marginTop: 100,
  alignItems: 'center'
 },
 numberInput: {
  height: 60,
  marginVertical: 8,
  fontSize: 32,
  color: Colors.accent500,
  borderBottomColor: Colors.accent500,
  borderBottomWidth: 2,
  width: 50,
  textAlign: 'center',
  fontFamily: 'open-sans-bold'
 },
 buttonsContainer: {
  flexDirection: 'row',
 },
 buttonContainer: {
  flex: 1
 }
})