const LIBRARY_KEY = "scepto_images";

export function createRedisImageStorage(redis) {
  return {
    async put({ id, name, type, buffer }) {
      const image = { id, name, type, src: `/api/images?id=${id}` };
      await redis.set(`scepto_image:${id}`, { type, data: buffer.toString("base64") });
      await redis.lpush(LIBRARY_KEY, image);
      return image;
    },
    async list() {
      return redis.lrange(LIBRARY_KEY, 0, -1);
    },
    async get(id) {
      const image = await redis.get(`scepto_image:${id}`);
      return image ? { type: image.type, buffer: Buffer.from(image.data, "base64") } : null;
    },
  };
}
