const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');
const path = require('path');
const exclusionList = require('metro-config/src/defaults/exclusionList');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const localModulePath = path.resolve(__dirname, '../../mattermost/react-native-turbo-sqlite');

const config = {
  watchFolders: [localModulePath],

  resolver: {
    // Add macOS as a supported platform
    platforms: ['ios', 'android', 'macos'],

    // Tell Metro to look in the app's node_modules first
    // This ensures react-native resolves from the app, not the local module
    nodeModulesPaths: [
      path.resolve(__dirname, 'node_modules'),
    ],

    // Block react and react-native from local module's node_modules to prevent duplicates
    blockList: exclusionList([
      new RegExp(`${localModulePath.replace(/[/\\]/g, '[/\\\\]')}/node_modules/react-native/.*`),
      new RegExp(`${localModulePath.replace(/[/\\]/g, '[/\\\\]')}/node_modules/react/.*`),
    ]),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
