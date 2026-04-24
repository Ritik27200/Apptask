import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Plus, Minus, ShoppingCart } from 'lucide-react-native';
import { useCart } from '../context/CartContext';
import { COLORS, SPACING, SHADOWS } from '../theme/theme';

const ProductCard = ({ product }) => {
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();
  
  const cartItem = cart.find(item => item.id === product.id);
  const isInCart = !!cartItem;

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{product.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price}</Text>
          
          {isInCart ? (
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={styles.qtyButton} 
                onPress={() => decreaseQty(product.id)}
              >
                <Minus size={18} color={COLORS.primary} />
              </TouchableOpacity>
              
              <Text style={styles.quantityText}>{cartItem.quantity}</Text>
              
              <TouchableOpacity 
                style={styles.qtyButton} 
                onPress={() => increaseQty(product.id)}
              >
                <Plus size={18} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.addButton} 
              onPress={() => addToCart(product)}
            >
              <ShoppingCart size={18} color={COLORS.white} />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  image: {
    width: 120,
    height: 120,
  },
  details: {
    flex: 1,
    padding: SPACING.sm,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  description: {
    fontSize: 14,
    color: COLORS.textLight,
    marginVertical: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: SPACING.xs,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  qtyButton: {
    padding: 6,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginHorizontal: 8,
    minWidth: 20,
    textAlign: 'center',
  },
});

export default ProductCard;
