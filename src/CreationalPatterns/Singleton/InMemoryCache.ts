class InMemoryCache {
  private cache = new Map<string, { value: string; expiry: number | null }>();

  put(key: string, value: string, ttlseconds: number = 0) {
    const expiry = ttlseconds > 0 ? Date.now() + ttlseconds * 1000 : null;
    this.cache.set(key, { value, expiry });
  }

  get(key: string) {
    const item = this.cache.get(key);
    if (!item) {
      return null;
    }
    if (item.expiry != null && Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    return this.cache.get(key)?.value;
  }

  remove(key:string){
    this.cache.delete(key);
  }

  size():number{
    const now = Date.now();
    for(const [key,entry] of this.cache){
        if(entry.expiry !== null && entry.expiry <= now) {
            this.cache.delete(key);
        }
    }

    return this.cache.size;
  }
}

export const cacheManager = new InMemoryCache();

// --- Main ---
const cache1 = cacheManager;
const cache2 = cacheManager;

console.log(`Same instance? ${cache1 === cache2}`); // true

// Component A caches data
cache1.put("user:42", "{name: 'Alice'}", 5); // 5-second TTL
cache1.put("config:theme", "dark");           // no expiry

// Component B reads from the same cache
console.log(`user:42 = ${cache2.get("user:42")}`);         // {name: 'Alice'}
console.log(`config:theme = ${cache2.get("config:theme")}`); // dark
console.log(`Cache size: ${cache2.size()}`);    

setTimeout(()=>{
    console.log(`user:42 = ${cache2.get("user:42")}`); 
},5000)