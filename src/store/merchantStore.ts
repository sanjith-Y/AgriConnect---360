import { create } from 'zustand';
import axios from 'axios';
import { useAuthStore } from './authStore';

const API_URL = 'http://localhost:5001/api';

interface MerchantState {
  myDemands: any[];
  myOrders: any[];
  fetchMyDemands: () => Promise<void>;
  postDemand: (data: any) => Promise<void>;
  placeOrder: (data: any) => Promise<void>;
  fetchMyOrders: () => Promise<void>;
}

export const useMerchantStore = create<MerchantState>((set) => ({
  myDemands: [],
  myOrders: [],

  fetchMyDemands: async () => {
     try {
       const token = useAuthStore.getState().token;
       const res = await axios.get(`${API_URL}/demands/merchant`, {
         headers: { Authorization: `Bearer ${token}` }
       });
       set({ myDemands: res.data });
     } catch (err) {
       console.error(err);
     }
  },

  postDemand: async (data) => {
     try {
       const token = useAuthStore.getState().token;
       await axios.post(`${API_URL}/demands`, data, {
         headers: { Authorization: `Bearer ${token}` }
       });
     } catch (err) {
       console.error(err);
     }
  },

  placeOrder: async (data) => {
     try {
       const token = useAuthStore.getState().token;
       await axios.post(`${API_URL}/orders`, data, {
         headers: { Authorization: `Bearer ${token}` }
       });
     } catch (err) {
       console.error(err);
     }
  },

  fetchMyOrders: async () => {
     try {
       const token = useAuthStore.getState().token;
       const res = await axios.get(`${API_URL}/orders/merchant`, {
         headers: { Authorization: `Bearer ${token}` }
       });
       set({ myOrders: res.data });
     } catch (err) {
       console.error(err);
     }
  }
}));
