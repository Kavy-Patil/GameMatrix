import { useSyncExternalStore } from 'react';
import { catalogService } from '../services/catalogService';

/**
 * Re-renders the component when the catalog changes, for example when it has loaded from the
 * database. Use the returned number as a dependency of memoised catalog results.
 */
export const useCatalogVersion = (): number =>
  useSyncExternalStore(catalogService.subscribe, catalogService.getVersion);
