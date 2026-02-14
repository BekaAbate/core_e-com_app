import { data, ProductsType } from "@/data/data";
import { useCartStore } from "@/store/cartStore";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  FlatList,
  ListRenderItem,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const itemsCount = useCartStore((state) => state.itemsCount);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const renderItem: ListRenderItem<ProductsType> = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.image }} style={{ width: 100, height: 100 }} />
      <View style={styles.itemInfoContainer}>
        <Text numberOfLines={1} style={styles.itemTitle}>
          {item.title}
        </Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => addToCart(item)}
          >
            <Ionicons name="add-outline" size={24} color={"black"} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => removeFromCart(item)}
          >
            <Ionicons name="remove-outline" size={24} color={"black"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (itemsCount === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your Cart is Empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  itemContainer: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 10,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
  },
  itemInfoContainer: {
    gap: 10,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ccc",
    padding: 5,
    borderRadius: 999,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
export default Cart;
