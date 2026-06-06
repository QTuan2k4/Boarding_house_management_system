import { useCallback, useState } from 'react';

export const useRefresh = () => {
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const refresh = useCallback((step = 1) => {
    setRefreshKey((prev) => prev + step);
  }, []);

  return [refreshKey, refresh] as const;
};
