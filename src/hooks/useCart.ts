import { useCartStore } from "@/lib/cart/store";
import type { Product } from "@/lib/types";

export function useCart() {
  const store = useCartStore();

  const addProduct = (product: Product) => {
    store.addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  return {
    items: store.items,
    count: store.items.reduce((sum, i) => sum + i.qty, 0),
    total: store.total(),
    budget: store.budget,
    deliveryInfo: store.deliveryInfo,
    deliveryDate: store.deliveryDate,
    giftMessage: store.giftMessage,
    addProduct,
    removeItem: store.removeItem,
    updateQty: store.updateQty,
    setBudget: store.setBudget,
    setDeliveryInfo: store.setDeliveryInfo,
    setDeliveryDate: store.setDeliveryDate,
    setGiftMessage: store.setGiftMessage,
    clearCart: store.clearCart,
  };
}
