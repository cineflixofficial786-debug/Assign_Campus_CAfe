import { FlatList, StyleSheet, Text, View } from 'react-native';

// The five menu items. Price is a number so it can be added later.
// To test the empty state, change this to: const MENU_ITEMS = [];
const MENU_ITEMS = [
  { id: '1', name: 'Karak Chai', price: 220 },
  { id: '2', name: 'Anda Paratha Wrap', price: 280 },
  { id: '3', name: 'Iced Spanish Latte', price: 450 },
  { id: '4', name: 'Loaded Tikka Fries', price: 390 },
  { id: '5', name: 'Nutella Malai Bun', price: 320 },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.cafeName}>Final Bucks</Text>

        {/* The count comes from the array, so it is never typed by hand. */}
        <Text style={styles.count}>{MENU_ITEMS.length} items on the menu</Text>

        <FlatList
          style={styles.list}
          data={MENU_ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>Rs. {item.price}</Text>
            </View>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        />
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
  // One plain menu row: name on the left, price on the right.
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6dcd0',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  itemName: {
    flex: 1,
    marginRight: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#33221c',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7a3e1d',
  },
});
