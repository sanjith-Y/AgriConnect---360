import { create } from 'zustand';
import axios from 'axios';
import { useAuthStore } from './authStore';

const API_URL = 'http://localhost:5001/api';

interface FarmerState {
  myProducts: any[];
  myOrders: any[];
  fetchMyProducts: () => Promise<void>;
  createCropListing: (data: any) => Promise<void>;
  fetchMyOrders: () => Promise<void>;
}

export const useFarmerStore = create<FarmerState>((set) => ({
  myProducts: [
    { cropName: 'Premium Sonora Wheat', quantity: 12400, price: 42.50, location: 'Silo Node 4', status: 'Optimal', quality: 'High' },
    { cropName: 'Organic Soybean (B5)', quantity: 4500, price: 82.20, location: 'Cold Storage B', status: 'In Transit', quality: 'Premium' },
    { cropName: 'Hybrid Grain Cluster', quantity: 21000, price: 12.15, location: 'Main Hub-A', status: 'Harvesting', quality: 'Optimal' },
    { cropName: 'Amani Coffee Beans', quantity: 1200, price: 145.00, location: 'C-Locker Hub', status: 'Optimal', quality: 'Premium' }
  ],
  myOrders: [
    { product: 'Bulk Soybean Grade A', price: 1400, quantity: 10, status: 'Completed', date: '2026-03-12' },
    { product: 'Organic Hybrid Corn', price: 900, quantity: 20, status: 'Processing', date: '2026-03-30' }
  ],
  
  fetchMyProducts: async () => {
    try {
      const token = useAuthStore.getState().token;
      if (!token) return;
      const res = await axios.get(`${API_URL}/products/farmer`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data && res.data.length > 0) set({ myProducts: res.data });
    } catch (err) {
      console.error(err);
    }
  },

  fetchMyOrders: async () => {
     try {
       const token = useAuthStore.getState().token;
       if (!token) return;
       const res = await axios.get(`${API_URL}/orders/farmer`, {
         headers: { Authorization: `Bearer ${token}` }
       });
       if (res.data && res.data.length > 0) set({ myOrders: res.data });
     } catch (err) {
       console.error(err);
     }
  },

  createCropListing: async (data) => {
    try {
      const token = useAuthStore.getState().token;
      if (!token) return;
      await axios.post(`${API_URL}/products`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (err) {
      console.error(err);
    }
  }
}));
