import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

// The five menu items. Price is a number so it can be added later.
// Three items have details and two do not, so the card fallback shows.
// To test the empty state, change this to: const MENU_ITEMS = [];
const MENU_ITEMS = [
  {
    id: '1',
    name: 'Karak Chai',
    price: 220,
    details: 'Strong doodh patti for late-night study',
  },
  { id: '2', name: 'Anda Paratha Wrap', price: 280 },
  {
    id: '3',
    name: 'Iced Spanish Latte',
    price: 450,
    details: 'Cold coffee with sweetened milk',
  },
  {
    id: '4',
    name: 'Loaded Tikka Fries',
    price: 390,
    details: 'Fries with chicken tikka and sauce',
  },
  { id: '5', name: 'Nutella Malai Bun', price: 320 },
];

export default function HomeScreen() {
  // The order is kept here, on the screen, because all five cards
  // share one order. A card only reports that it was tapped.
  const [orderCount, setOrderCount] = useState(0);
  const [orderTotal, setOrderTotal] = useState(0);

  // Runs when a card is tapped: one more item, and add its price.
  function handleAddToOrder(item) {
    setOrderCount(orderCount + 1);
    setOrderTotal(orderTotal + item.price);
  }

  // Runs when Clear Order is pressed: both values back to zero.
  function handleClear() {
    setOrderCount(0);
    setOrderTotal(0);
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.cafeName}>Final Bucks</Text>

        {/* The count comes from the array, so it is never typed by hand. */}
        <Text style={styles.count}>{MENU_ITEMS.length} items on the menu</Text>

        {/* Every row is a MenuCard. onPress is passed from this screen,
            so tapping a card runs handleAddToOrder here. */}
        <FlatList
          style={styles.list}
          data={MENU_ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddToOrder(item)}
            />
          )}
          ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        />

        {/* Order summary. State changes re-draw this after every tap. */}
        <View style={styles.footer}>
          <View style={styles.summaryRow}>
            <Text style={styles.footerText}>Items: {orderCount}</Text>
            <Text style={styles.footerText}>Total: Rs. {orderTotal}</Text>
          </View>
          <Pressable style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearText}>Clear Order</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Cream background for the whole screen.
  container: {
    flex: 1,
    backgroundColor: '#faf7f2',
  },
  // Keeps the content in a neat column, even on a wide screen.
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 16,
  },
  cafeName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#33221c',
    marginBottom: 4,
  },
  count: {
    fontSize: 14,
    color: '#776b63',
    marginBottom: 14,
  },
  list: {
    flex: 1,
  },
  empty: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 40,
    color: '#776b63',
  },
  // White summary card below the list.
  footer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6dcd0',
    borderRadius: 10,
    padding: 14,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  footerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#33221c',
  },
  clearButton: {
    backgroundColor: '#7a3e1d',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  clearText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
