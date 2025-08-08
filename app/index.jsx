import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import Clown from '../assets/img/clown.png';

const Home = () => {
  const [sum, setSum] = useState(0);

  const addToSum = (number) => {
    setSum(prevSum => prevSum + number);
  };

  const resetSum = () => {
    setSum(0);
  };

  const renderNumberButton = (number) => (
    <TouchableOpacity 
      key={number}
      style={styles.numberButton} 
      onPress={() => addToSum(number)}
      activeOpacity={0.7}
    >
      <Text style={styles.numberButtonText}>{number}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {sum === 30 && (
        <Image 
          source={Clown} 
          style={styles.image}
          resizeMode="contain"
        />
      )}
      
      <Text style={styles.title}>Sum of Numbers</Text>
      <Text style={styles.subtitle}>Click the numbers to add them to the sum</Text>
      
      <View style={styles.sumContainer}>
        <Text style={styles.sumLabel}>Current Sum:</Text>
        <Text style={styles.sumNumber}>{sum}</Text>
      </View>
      
      <View style={styles.numbersGrid}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(renderNumberButton)}
      </View>
      
      <TouchableOpacity 
        style={styles.resetButton} 
        onPress={resetSum}
        activeOpacity={0.7}
      >
        <Text style={styles.resetButtonText}>
          Reset to 0
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
    padding: 20,
  },
  image: {
    marginVertical: 20,
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#eee',
    marginBottom: 30,
  },
  sumContainer: {
    marginBottom: 30,
    alignItems: 'center',
    backgroundColor: '#222',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 200,
  },
  sumLabel: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
  },
  sumNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  numbersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    maxWidth: 300,
  },
  numberButton: {
    backgroundColor: '#a4ac86',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  numberButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  resetButton: {
    backgroundColor: '#952a2a',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  resetButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});