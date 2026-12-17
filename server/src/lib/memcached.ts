import Memcached from 'memcached';

const servers = (process.env.MEMCACHED_SERVERS || 'localhost:11211')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const client = new Memcached(servers, {
    retries: 2,
    retry: 1000,
    timeout: 1500,
})

const catalogKeys = new Set<string>();

export const cacheClient = {
    get<T>(key: string): Promise<T | null> {
        return new Promise((resolve) => {
            client.get(key, (err, data) => {
                if (err || data === undefined || data === null) {
                    return resolve(null);
                }
                try {
                    resolve(typeof data === 'string' ? (JSON.parse(data) as T) : (data as T));
                } catch {
                    resolve(null);
                }
            })
        })
    },

    set(key: string, value: unknown, ttlSeconds = 90): Promise<boolean> {
        return new Promise((resolve) => {
            const payload = JSON.stringify(value);
            client.set(key, payload, ttlSeconds, (err) => {
                if (err) {
                    console.error('Memcached set error:', err);
                    return resolve(false);
                }
                catalogKeys.add(key);
                resolve(true);
            })
        })
    },

    del(key: string): Promise<boolean> {
        return new Promise((resolve) => {
            client.del(key, (err) => {
                catalogKeys.delete(key);
                if (err) {
                    console.error('Memcached del error:', err);
                    return resolve(false);
                }
                resolve(true);
            });
        });
    },

    async invalidateCatalog(): Promise<void> {
        const keys = Array.from(catalogKeys);
        await Promise.all(keys.map((key) => this.del(key)));
        catalogKeys.clear();
    },
};

export function buildProductsCacheKey(query: Record<string, unknown>): string {
    const entries = Object.entries(query)
        .filter(([, v]) => v !== undefined && v !== '')
        .sort(([a], [b]) => a.localeCompare(b));

    const params = new URLSearchParams();
    for (const [k, v] of entries) {
        params.set(k, String(v));
    }

    return `products:${params.toString() || 'default'}`;
}