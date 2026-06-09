import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert
} from 'react-native';

import { CartContext } from '../../context/CartContext';

const CheckoutScreen = ({ navigation }) => {

  const { cart, getTotal, clearCart } = useContext(CartContext);

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  // =========================
  // PLACE ORDER
  // =========================
  const placeOrder = () => {

    if (name === '' || address === '') {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const order = {
      customerName: name,
      address: address,
      items: cart,
      total: getTotal(),
      date: new Date().toLocaleString()
    };

    console.log("ORDER PLACED:", order);

    // SUCCESS MESSAGE
    Alert.alert(
      'Success 🎉',
      'Order Placed Successfully',
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.navigate('Home');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Checkout
      </Text>

      {/* NAME */}
      <TextInput
        placeholder="Enter Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      {/* ADDRESS */}
      <TextInput
        placeholder="Enter Address"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
      />

      {/* ORDER SUMMARY */}
      <View style={styles.summary}>

        <Text style={styles.summaryText}>
          Items: {cart.length}
        </Text>

        <Text style={styles.summaryText}>
          Total: Rs {getTotal()}
        </Text>

      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={placeOrder}
      >
        <Text style={styles.buttonText}>
          Place Order
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default CheckoutScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15
  },

  summary: {
    marginVertical: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 10
  },

  summaryText: {
    fontSize: 16,
    marginBottom: 5
  },

  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 10
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  }

});