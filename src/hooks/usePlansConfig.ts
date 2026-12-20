import { useEffect, useState } from 'react';
import { fetchPublicPlansConfig } from '../services/api';
import type { PublicPlansConfig } from '../types';

const DEFAULT_CONFIG: PublicPlansConfig = {
  free_pro_mode: false,
  free_pro_months: 3,
  free_pro_label_fa: 'تا انتهای سال',
};

let cachedConfig: PublicPlansConfig | null = null;
let inflight: Promise<PublicPlansConfig> | null = null;

/** Clear the in-memory cache (intended for tests). */
export const resetPlansConfigCache = (): void => {
  cachedConfig = null;
  inflight = null;
};

/**
 * Fetches `/api/v1/plans/config` once per session so the landing, plans, and
 * signup pages stay in sync with the backend `FREE_PRO_MODE_ENABLED` flag.
 * Fails closed to `free_pro_mode: false` if the endpoint is unreachable.
 */
export const usePlansConfig = (): PublicPlansConfig => {
  const [config, setConfig] = useState<PublicPlansConfig>(cachedConfig ?? DEFAULT_CONFIG);

  useEffect(() => {
    if (cachedConfig) {
      setConfig(cachedConfig);
      return;
    }
    let active = true;
    const load = inflight ?? fetchPublicPlansConfig();
    inflight = load;

    load
      .then((data) => {
        cachedConfig = data;
        if (active) setConfig(data);
      })
      .catch(() => {
        if (active) setConfig(DEFAULT_CONFIG);
      })
      .finally(() => {
        inflight = null;
      });

    return () => {
      active = false;
    };
  }, []);

  return config;
};
