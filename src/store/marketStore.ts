import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

interface Product {
  _id?: string;
  cropName: string;
  quantity: number;
  price: number;
  location: string;
  quality: string;
  farmerId?: { name: string; phone: string; location: string };
  status: string;
}

interface Demand {
  _id?: string;
  product: string;
  quantity: number;
  budget: number;
  location: string;
  merchantId?: { name: string; phone: string; location: string };
  status: string;
}

interface MarketState {
  products: Product[];
  demands: Demand[];
  fetchProducts: () => Promise<void>;
  fetchDemands: () => Promise<void>;
  createDemand: (demand: any) => Promise<void>;
}

export const useMarketStore = create<MarketState>((set) => ({
  products: [
    { cropName: 'Premium Sonora Wheat', quantity: 12400, price: 42.50, location: 'Silo Node 4', status: 'Optimal', quality: 'high' },
    { cropName: 'Organic Soybean (B5)', quantity: 4500, price: 82.20, location: 'Cold Storage B', status: 'In Transit', quality: 'high' },
    { cropName: 'Hybrid Grain Cluster', quantity: 21000, price: 12.15, location: 'Main Hub-A', status: 'Harvesting', quality: 'medium' },
    { cropName: 'Gold Kernel Corn', quantity: 8200, price: 28.50, location: 'Delta Node 3', status: 'Verified', quality: 'high' },
    { cropName: 'Amani Coffee Beans', quantity: 1200, price: 145.00, location: 'C-Locker Hub', status: 'Optimal', quality: 'premium' }
  ],
  demands: [
    { product: 'Bulk Soybean Grade A', budget: 1420, quantity: 450, location: 'Chicago Hub-4', status: 'Active' },
    { product: 'Organic Hybrid Corn', budget: 980, quantity: 1200, location: 'Berlin Node 2', status: 'Active' },
    { product: 'Sonora Wheat Bulk', budget: 2150, quantity: 85, location: 'LA Facility', status: 'Active' },
    { product: 'Potassium Enriched Oats', budget: 650, quantity: 240, location: 'Seattle Node', status: 'Active' }
  ],
  fetchProducts: async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      if (res.data && res.data.length > 0) set({ products: res.data });
    } catch (error) {
      console.error('Fetch crops error', error);
    }
  },
  fetchDemands: async () => {
    try {
      const res = await axios.get(`${API_URL}/demands`);
      if (res.data && res.data.length > 0) set({ demands: res.data });
    } catch (error) {
      console.error('Fetch demands error', error);
    }
  },
  createDemand: async (demandData) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/demands`, demandData, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (error) {
      console.error('Create demand error', error);
    }
  }
}));
