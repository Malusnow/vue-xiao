import { defineStore } from "pinia";
import { ref } from "vue";  
import { computed } from "vue";
import { useUserStore } from "./userStore";
import { insertCartAPI, findNewCartListAPI, delCartAPI, updateCartAPI } from "@/apis/cart";

export const useCartStore = defineStore("cart", () => {
    const userStore = useUserStore();
    const isLogin = computed(() => userStore.userInfo.token);
    const cartList = ref([]);

    const updateCart = async (skuId, count) => {
        const res = await findNewCartListAPI();
        cartList.value = res.data.result;
        }

    const addCart = async(item) => {
        const { skuId, count } = item;

        if (!isLogin.value) {
            const existedItem = cartList.value.find(
            (cartItem) => cartItem.skuId === item.skuId,
        );
        existedItem ? (existedItem.count += item.count) : cartList.value.push(item);
        } else {
            await insertCartAPI({ skuId, count });
            updateCart();
        }



        
    };
    const delCart = async (skuId) => {
        if (isLogin.value) {
            // 登录状态下删除购物车项的逻辑
            // 这里可以调用删除购物车项的API接口，并更新cartList
            await delCartAPI([skuId]);
            updateCart();
        } else {
            // 非登录状态下删除购物车项的逻辑
            const index = cartList.value.findIndex((item) => item.skuId === skuId);
            cartList.value.splice(index, 1);
        }
        
    };


    const clearCart = () => {
        cartList.value = [];
    };



    const singleCheck = async (skuId, selected) => {
        const item = cartList.value.find((i) => i.skuId === skuId);
        if (item) {
            item.selected = selected;
            if (isLogin.value) {
                await updateCartAPI({ skuId, selected, count: item.count });
            }
        }
    };

    const changeCount = async (skuId, count) => {
        const item = cartList.value.find((i) => i.skuId === skuId);
        if (item) {
            item.count = count;
            if (isLogin.value) {
                await updateCartAPI({ skuId, selected: item.selected, count });
            }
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
        selectedPrice,
        clearCart,
        updateCart,
        changeCount
    };
}, {
    persist: true,
});