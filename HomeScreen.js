import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image
} from 'react-native';

import { CartContext } from '../../context/CartContext';

const categories = [
  { id: '1', name: 'Women', color: '#ffb6c1' },
  { id: '2', name: 'Men', color: '#87ceeb' },
  { id: '3', name: 'Fragrance', color: '#dda0dd' },
  { id: '4', name: 'Sale', color: '#90ee90' },
];

const products = [
  {
    id: '1',
    name: 'Summer Dress',
    price: '2500',
    image: 'https://via.placeholder.com/150'
  },
  {
    id: '2',
    name: 'Men Shirt',
    price: '2000',
    image: 'https://via.placeholder.com/150'
  },
];

const HomeScreen = () => {

  const { addToCart } = useContext(CartContext);

  const renderProduct = ({ item }) => (
    <View style={styles.card}>

      <Image source={{ uri: item.image }} style={styles.img} />

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.price}>Rs {item.price}</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => addToCart(item)}
      >
        <Text style={{ color: '#fff' }}>
          Add to Cart
        </Text>
      </TouchableOpacity>

    </View>
  );

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>
        Welcome to Smart Shopping
      </Text>

      <Text style={styles.section}>
        Categories
      </Text>

      <View style={styles.row}>
        {categories.map(item => (
          <View
            key={item.id}
            style={[styles.cat, { backgroundColor: item.color }]}
          >
            <Text>{item.name}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.section}>
        Products
      </Text>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        scrollEnabled={false}
      />

    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  section: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },

  cat: {
    padding: 10,
    borderRadius: 10,
    width: '23%',
    alignItems: 'center'
  },

  card: {
    padding: 15,
    backgroundColor: '#f5f5f5',
    marginTop: 10,
    borderRadius: 10
  },

  img: {
    width: 120,
    height: 120
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10
  },

  price: {
    color: 'green'
  },

  btn: {
    backgroundColor: '#000',
    padding: 10,
    marginTop: 10,
    alignItems: 'center',
    borderRadius: 8
  }

});