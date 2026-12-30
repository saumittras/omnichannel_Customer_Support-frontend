export interface CacheEntry<V> {
  value: V;
  expiresAt: number;
}

export interface TtlCacheOptions {
  maxEntries?: number;
  ttlMs?: number;
}

export interface TtlCache<K, V> {
  get: (key: K) => V | undefined;
  set: (key: K, value: V, customTtlMs?: number) => void;
  has: (key: K) => boolean;
  delete: (key: K) => boolean;
  clear: () => void;
  size: () => number;
}

export function createTtlCache<K, V>(options: TtlCacheOptions = {}): TtlCache<K, V> {
  const maxEntries = options.maxEntries ?? 100;
  const defaultTtlMs = options.ttlMs ?? 5 * 60 * 1000;
  const store = new Map<K, CacheEntry<V>>();

  const isExpired = (entry: CacheEntry<V>): boolean => Date.now() > entry.expiresAt;

  const get = (key: K): V | undefined => {
    const entry = store.get(key);
    if (!entry) return undefined;
    if (isExpired(entry)) {
      store.delete(key);
      return undefined;
    }
    // Refresh LRU order
    store.delete(key);
    store.set(key, entry);
    return entry.value;
  };

  const set = (key: K, value: V, customTtlMs?: number): void => {
    if (store.has(key)) {
      store.delete(key);
    } else if (store.size >= maxEntries) {
      const oldestKey = store.keys().next().value;
      if (oldestKey !== undefined) {
        store.delete(oldestKey);
      }
    }
    store.set(key, {
      value,
      expiresAt: Date.now() + (customTtlMs ?? defaultTtlMs),
    });
  };

  const has = (key: K): boolean => get(key) !== undefined;
  const del = (key: K): boolean => store.delete(key);
  const clear = (): void => store.clear();
  const size = (): number => store.size;

  return { get, set, has, delete: del, clear, size };
}
