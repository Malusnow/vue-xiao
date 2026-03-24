import httpInstance from "@/utils/http"

export const getCheckInfoAPI = (data) => {
  return httpInstance({
    url: '/member/order/pre',
  })
}