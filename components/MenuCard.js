import { Pressable, StyleSheet, Text, View } from 'react-native';

// One menu item shown as a card.
// The screen passes name, price, details and onPress as props.
// Tapping the card calls onPress, which lives on the screen.
export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Name on the left, price on the right, on one row. */}
      <View style={styles.row}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
      </View>
      {/* If details was not passed, show the fallback text instead. */}
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // White card with a soft border and padding inside.
  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6dcd0',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    flex: 1,
    marginRight: 8,
    fontSize: 17,
    fontWeight: '600',
    color: '#33221c',
  },
  price: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7a3e1d',
  },
  details: {
    fontSize: 13,
    color: '#776b63',
    marginTop: 4,
  },
});
