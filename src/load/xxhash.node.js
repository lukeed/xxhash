/** Node 22 and older cannot parse `import source`. */
export default async () => {
  let { default: load } = await import("./xxhash.source.js").catch(
    () => import("./xxhash.file.js"),
  );
  return load();
};
