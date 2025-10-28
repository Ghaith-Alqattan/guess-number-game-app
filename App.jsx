import { ImageBackground, SafeAreaView, StyleSheet } from 'react-native';
import StartGameScreen from './screens/StartGameScreen';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useState } from 'react';
import GameScreen from './screens/GameScreen';
import Colors from './constants/Colors';
import GameOverScreen from './screens/GameOverScreen';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

export default function App() {

  const [pickedNumber, setPickedNumber] = useState()
  const [gameIsOver, setGameIsOver] = useState(true)
  const [rounds, setRounds] = useState(0)

  const pickedNumberHandler = (currentPickedNumber) => {
    setPickedNumber(currentPickedNumber)
    setGameIsOver(false)
  }

  const restartGameHandler = () => {
    setPickedNumber(null)
    setRounds(0)
  }

  const gameOverHandler = (numberOfRounds) => {
    setGameIsOver(true)
    setRounds(numberOfRounds)
  }

  let screen = <StartGameScreen onPick={pickedNumberHandler} />

  if (pickedNumber) {
    screen = <GameScreen guessNumber={pickedNumber} onGameIsOver={gameOverHandler} />
  }

  if (gameIsOver && pickedNumber) {
    screen = <GameOverScreen onRestart={restartGameHandler} rounds={rounds} number={pickedNumber} />
  }

  const [fontsLoaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf')
  })

  if (!fontsLoaded) {
    // Render nothing while loading; splash stays up
    return null;
  }


  return (
    <LinearGradient colors={[Colors.primary700, Colors.accent500]} style={styles.rootScreen}>
      <ImageBackground style={[styles.rootScreen]} imageStyle={styles.opacity} source={require('./assets/images/background.png')} resizeMode='cover'>
        <SafeAreaView style={styles.rootScreen}>
          {screen}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  opacity: {
    opacity: 0.15
  }
});
