/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
    typescript: {
        // We don't want to block production builds if there's a type error.
        ignoreBuildErrors: true,
    },
    eslint: {
        // We don't want to block production builds if there's a lint error.
        ignoreDuringBuilds: true,
    }
};

export default config;
