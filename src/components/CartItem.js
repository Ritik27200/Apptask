import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Plus, Minus, Trash2 } from 'lucide-react-native';
import { useCart } from '../context/CartContext';
import { COLORS, SPACING, SHADOWS } from '../theme/theme';

const CartItem = ({ item }) => {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} resizeMode="cover" />
      
      <View style={styles.details}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <TouchableOpacity onPress={() => removeFromCart(item.id)}>
            <Trash2 size={20} color={COLORS.error} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.price}>${item.price} each</Text>
        
        <View style={styles.footer}>
          <View style={styles.quantityContainer}>
            <TouchableOpacity 
              style={styles.qtyButton} 
              onPress={() => decreaseQty(item.id)}
            >
              <Minus size={18} color={COLORS.primary} />
            </TouchableOpacity>
            
            <Text style={styles.quantityText}>{item.quantity}</Text>
            
            <TouchableOpacity 
              style={styles.qtyButton} 
              onPress={() => increaseQty(item.id)}
            >
              <Plus size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.subtotal}>
            Subtotal: ${(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    padding: SPACING.sm,
    ...SHADOWS.small,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: SPACING.md,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
    marginRight: SPACING.xs,
  },
  price: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 8,
  },
  qtyButton: {
    padding: 6,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginHorizontal: 8,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
  },
});

export default CartItem;
