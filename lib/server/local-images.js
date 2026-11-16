import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export function createLocalImageStorage(directory) {
  return {
    async put({ id, name, type, buffer }) {
      await mkdir(directory, { recursive: true });
      const extension = { "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg" }[type];
      const image = { id, name, type, src: `/images/uploads/${id}.${extension}` };
      await writeFile(join(directory, `${id}.${extension}`), buffer);
      await writeFile(join(directory, `${id}.json`), JSON.stringify(image));
      return image;
    },
    async list() {
      let files;
      try {
        files = await readdir(directory);
      } catch (error) {
        if (error.code === "ENOENT") return [];
        throw error;
      }
      return Promise.all(files.filter((file) => file.endsWith(".json")).map(async (file) => {
        return JSON.parse(await readFile(join(directory, file), "utf8"));
      }));
    },
    async get(id) {
      try {
        const image = JSON.parse(await readFile(join(directory, `${id}.json`), "utf8"));
        const filename = image.src.split("/").pop();
        return { type: image.type, buffer: await readFile(join(directory, filename)) };
      } catch (error) {
        if (error.code === "ENOENT") return null;
        throw error;
      }
    },
  };
}
