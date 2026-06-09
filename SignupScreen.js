import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const SignupScreen = ({ navigation }) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = () => {

    navigation.replace('Main');
  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Signup
      </Text>

      <TextInput
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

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
        onPress={handleSignup}
      >

        <Text style={styles.buttonText}>
          Signup
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.loginText}>
          Already have an account? Login
        </Text>

      </TouchableOpacity>

    </View>
  );
};

export default SignupScreen;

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

  loginText:{
    textAlign:'center',
    marginTop:20
  }

});