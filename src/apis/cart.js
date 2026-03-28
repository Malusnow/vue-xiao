import httpInstance from "@/utils/http";

export const insertCartAPI = ({ skuId, count }) => {
    return httpInstance({
        url: '/member/cart',
        method: 'post',
        data: {
            skuId,
            count
        }
    })
}

export const findNewCartListAPI = () => {
    return httpInstance({
        url: '/member/cart',
        method: 'get'
    })
}

export const delCartAPI = (ids) => {
    return httpInstance({
        url: '/member/cart',
        method: 'DELETE',
        data: {
            ids
        }
    })
}

export const mergeCartAPI = (data) => {
    return httpInstance({
        url: '/member/cart/merge',
        method: 'POST',
        data
    })
}

export const updateCartAPI = ({ skuId, selected, count }) => {
    return httpInstance({
        url: '/member/cart/' + skuId,
        method: 'PUT',
        data: {
            selected,
            count
        }
    })
}