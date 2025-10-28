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
    // Map react and react-native to the app's node_modules to prevent duplicates
    extraNodeModules: {
      'react': path.resolve(__dirname, 'node_modules/react'),
      'react-native': path.resolve(__dirname, 'node_modules/react-native'),
    },

    // Block the local module's node_modules versions to enforce using extraNodeModules
    blockList: exclusionList([
      new RegExp(`${localModulePath.replace(/[/\\]/g, '[/\\\\]')}/node_modules/react-native/.*`),
      new RegExp(`${localModulePath.replace(/[/\\]/g, '[/\\\\]')}/node_modules/react/.*`),
    ]),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
