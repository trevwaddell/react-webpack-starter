const { merge } = require("webpack-merge");

const applyPresets = (env = { presets: [] }) => {
  const presets = env.presets || [];
  const mergedPresets = [].concat(...[presets]);
  const mergedConfigs = mergedPresets.map((preset) =>
    require(`./presets/webpack.${preset}`)(env),
  );

  return merge({}, ...mergedConfigs);
};

module.exports = applyPresets;
