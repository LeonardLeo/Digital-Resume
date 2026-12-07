import { defineConfig } from "astro/config";
export default defineConfig({output:"static",publicDir:process.env.PUBLIC_PROFILE==="example"?"./example-public":"./public",base:process.env.BASE_PATH||"/"});
