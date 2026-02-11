import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {

  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const removeFromCart = () => {
    setCartCount(cartCount - 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cart count: {cartCount}</Text>

      <View style={styles.buttonContainer}>
      <Button title="Add to cart" onPress={() => addToCart()} />
      <Button title="Remove from cart" onPress={() => removeFromCart()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  button: {
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
