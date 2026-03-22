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

    const singleCheck = (skuId, selected) => {
        const item = cartList.value.find((i) => i.skuId === skuId);
        if (item) {
            item.selected = selected;
        }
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
        singleCheck,
        allCount,
        allPrice,
    };
}, {
    persist: true,
});