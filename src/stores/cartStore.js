import { defineStore } from "pinia";
import { ref } from "vue";  
import { computed } from "vue";
export const useCartStore = defineStore("cart", () => {
    const cartList = ref([]);
    const addCart = (item) => {
        const existedItem = cartList.value.find(
            (cartItem) => cartItem.skuId === item.skuId,
        );
        existedItem ? (existedItem.count += item.count) : cartList.value.push(item);
    };
    const delCart = (skuId) => {
        const index = cartList.value.findIndex((item) => item.skuId === skuId);
        cartList.value.splice(index, 1);
    };
    const allCount = computed(() => {
        return cartList.value.reduce((sum, item) => sum + item.count, 0);
    });
    const allPrice = computed(() => {
        return cartList.value.reduce((sum, item) => sum + item.price * item.count, 0).toFixed(2);
    });
    return {
        cartList,
        addCart,
        delCart,
        allCount,
        allPrice,
    };
});