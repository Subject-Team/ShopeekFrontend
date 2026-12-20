import type { PublicPlan, PublicPlansConfig } from '../../types';
import { authFetch } from './client';

const API_BASE = '/api/v1';

export const fetchPublicPlans = async (): Promise<PublicPlan[]> => {
  const res = await authFetch(`${API_BASE}/plans/public`);
  if (!res.ok) throw new Error('خطا در دریافت طرح‌ها');
  return res.json();
};

export const fetchPublicPlansConfig = async (): Promise<PublicPlansConfig> => {
  const res = await authFetch(`${API_BASE}/plans/config`);
  if (!res.ok) throw new Error('خطا در دریافت تنظیمات طرح‌ها');
  return res.json();
};
