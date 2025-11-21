/**
 * Cart Screen
 * Shows items in the cart and lets the user update quantities or checkout
 */
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView, // << ADDED
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotalAmount,
  selectCartTotalQuantity,
  clearCart,
} from '../store/cartSlice';

import CartItem from '../components/CartItem';

const CartScreen = () => {
  const dispatch = useDispatch();

  // Select cart state
  const cartItems = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const totalQuantity = useSelector(selectCartTotalQuantity);

  // Clear cart
  const handleClearCart = () => {
    Alert.alert('Clear Cart', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => dispatch(clearCart()),
      },
    ]);
  };

  // Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Cart is empty', 'Add items before checking out');
      return;
    }

    Alert.alert(
      'Checkout',
      `Total: $${totalAmount.toFixed(2)}\nProceed to payment?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: () => {
            dispatch(clearCart());
            Alert.alert('Success', 'Order placed successfully!');
          },
        },
      ],
    );
  };

  // Empty cart UI
  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        {' '}
        {/* << WRAPPED */}
        <Text style={styles.emptyText}>Your cart is empty 🛒</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {' '}
      {/* << WRAPPED MAIN SCREEN */}
      <View style={{ flex: 1 }}>
        {/* Cart Items */}
        <FlatList
          data={cartItems}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => <CartItem item={item} />}
        />

        {/* Summary + Buttons */}
        <View style={styles.footer}>
          <Text style={styles.summaryText}>
            Items: {totalQuantity} | Total: ${totalAmount.toFixed(2)}
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClearCart}
            >
              <Text style={styles.buttonText}>Clear Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={handleCheckout}
            >
              <Text style={styles.buttonText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#555',
  },
  footer: {
    backgroundColor: 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  summaryText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  clearButton: {
    backgroundColor: '#e74c3c',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    flex: 1,
    marginRight: 10,
  },
  checkoutButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 6,
    flex: 1,
    marginLeft: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});
