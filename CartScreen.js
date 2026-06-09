import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity
} from 'react-native';

import { CartContext } from '../../context/CartContext';

const CartScreen = () => {

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    getTotal
  } = useContext(CartContext);

  // =========================
  // EMPTY CART UI
  // =========================
  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Your Cart is Empty 🛒
        </Text>
      </View>
    );
  }

  // =========================
  // CART ITEM RENDER
  // =========================
  const renderItem = ({ item }) => (
    <View style={styles.card}>

      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.details}>

        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.price}>
          Rs {item.price * item.qty}
        </Text>

        {/* QUANTITY CONTROLS */}
        <View style={styles.qtyRow}>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => decreaseQty(item.id)}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => increaseQty(item.id)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>

        </View>

        {/* REMOVE BUTTON */}
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => removeItem(item.id)}
        >
          <Text style={{ color: '#fff' }}>
            Remove
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );

  return (
    <View style={styles.container}>

      {/* TITLE */}
      <Text style={styles.title}>
        My Cart
      </Text>

      {/* CART LIST */}
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* TOTAL SECTION */}
      <View style={styles.footer}>

        <Text style={styles.totalText}>
          Total:
        </Text>

        <Text style={styles.totalAmount}>
          Rs {getTotal()}
        </Text>

      </View>

    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff'
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },

  // EMPTY CART
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  emptyText: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  // CARD
  card: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10
  },

  details: {
    flex: 1,
    marginLeft: 10
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  price: {
    color: 'green',
    marginVertical: 5
  },

  // QTY
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5
  },

  qtyBtn: {
    backgroundColor: '#000',
    padding: 5,
    borderRadius: 5,
    width: 30,
    alignItems: 'center'
  },

  qtyText: {
    color: '#fff',
    fontSize: 18
  },

  qty: {
    marginHorizontal: 10,
    fontSize: 16
  },

  // REMOVE BUTTON
  removeBtn: {
    backgroundColor: 'red',
    padding: 5,
    marginTop: 5,
    borderRadius: 5,
    alignItems: 'center'
  },

  // FOOTER
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#ddd'
  },

  totalText: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green'
  }

});