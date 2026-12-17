import type { StorybookConfig } from "@storybook/react-vite";

// The Vite builder replaces the former webpack5 builder: vite is already a
// devDependency (for Vitest) and the webpack toolchain pulled in several
// vulnerable transitive packages (fork-ts-checker, html-webpack-plugin).
const config: StorybookConfig = {
    stories: ["../src/**/*.stories.@(js|jsx|ts|tsx|mdx)"],

    addons: ["@storybook/addon-docs"],

    framework: "@storybook/react-vite",
};
export default config;
