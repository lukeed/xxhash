declare module "#xxhash" {
  export default function load():
    WebAssembly.Module | Promise<WebAssembly.Module>;
}
