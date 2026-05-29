const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "..");

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules")
];
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.startsWith("../shared/")) {
    return {
      type: "sourceFile",
      filePath: path.resolve(workspaceRoot, moduleName.replace("../", ""))
    };
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
