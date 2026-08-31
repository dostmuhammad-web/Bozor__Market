// frontend-only: mock api - backend olib tashlandi
// Haqiqiy API o'rniga localStorage + mockData ishlatiladi
export default {
  get: async () => ({ data: { success: true, data: [] } }),
  post: async () => ({ data: { success: true } }),
};
