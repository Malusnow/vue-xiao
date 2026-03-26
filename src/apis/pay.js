import httpInstance from "@/utils/http";

export const getOrderAPI =  (orderId) => {
  return httpInstance({
    url: `/member/order/${orderId}`,
  })
}

