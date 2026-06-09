import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar
} from 'react-native';

const SplashScreen = ({ navigation }) => {

  useEffect(() => {

    setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

  }, []);

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#ffffff" barStyle="dark-content" />

      {/* APP LOGO IMAGE YAHAN ADD HOGI */}

      <Text style={styles.title}>
        Smart Shopping App
      </Text>

    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({

  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#ffffff'
  },

  title: {
    fontSize:30,
    fontWeight:'bold',
    color:'#000'
  }

});