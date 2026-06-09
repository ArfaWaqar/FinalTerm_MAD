import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const LoginScreen = ({ navigation }) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {

    if(email === 'admin@gmail.com'){

      navigation.replace('Main');

    } else {

      navigation.replace('Main');
    }
  };

  return (

    <View style={styles.container}>

      {/* BACKGROUND IMAGE YAHAN ADD HOGI */}

      <Text style={styles.title}>
        Login
      </Text>

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >

        <Text style={styles.buttonText}>
          Login
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Signup')}
      >

        <Text style={styles.signupText}>
          Don't have an account? Signup
        </Text>

      </TouchableOpacity>

    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:'center',
    padding:20,
    backgroundColor:'#fff'
  },

  title:{
    fontSize:32,
    fontWeight:'bold',
    textAlign:'center',
    marginBottom:30
  },

  input:{
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius:10,
    padding:15,
    marginBottom:15
  },

  button:{
    backgroundColor:'#000',
    padding:15,
    borderRadius:10
  },

  buttonText:{
    color:'#fff',
    textAlign:'center',
    fontSize:18,
    fontWeight:'bold'
  },

  signupText:{
    textAlign:'center',
    marginTop:20,
    fontSize:15
  }

});