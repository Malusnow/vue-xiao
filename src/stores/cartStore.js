import { defineStore } from "pinia";
import { ref } from "vue";  
import { computed } from "vue";
import { useUserStore } from "./user";
import { insertCartAPI, findNewCartListAPI } from "@/apis/cart";

export const useCartStore = defineStore("cart", () => {
    const userStore = useUserStore();
    const isLogin = computed(() => userStore.userInfo.token);
    const cartList = ref([]);
    const addCart = async(item) => {
        const { skuId, count } = item;

        if (!isLogin.value) {
            const existedItem = cartList.value.find(
            (cartItem) => cartItem.skuId === item.skuId,
        );
        existedItem ? (existedItem.count += item.count) : cartList.value.push(item);
        } else {
            await insertCartAPI({ skuId, count });
            const res = await findNewCartListAPI();
            cartList.value = res.data.result;
        }



        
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

    const singleCheckAll = (selected) => {
        cartList.value.forEach((item) => {
            item.selected = selected;
        })};
    
    const allCount = computed(() => {
        return cartList.value.reduce((sum, item) => sum + item.count, 0);
    });
    const allPrice = computed(() => {
        return cartList.value.reduce((sum, item) => sum + item.price * item.count, 0).toFixed(2);
    });

    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((sum, item) => sum + item.count, 0));
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((sum, item) => sum + item.price * item.count, 0).toFixed(2));

    const  allChecked = computed(() => {
        return cartList.value.every(item => item.selected);
    });
    return {
        cartList,
        addCart,
        delCart,
        singleCheck,
        allCount,
        allPrice,
        allChecked,
        singleCheckAll,
        selectedCount,
        selectedPrice
    };
}, {
    persist: true,
});