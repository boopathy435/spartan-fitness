module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/screens': './src/screens',
            '@/store': './src/store',
            '@/config': './src/config',
            '@/types': './src/types',
            '@/styles': './src/styles',
            '@/constants': './src/constants',
            '@/helpers': './src/helpers',
            '@/hooks': './src/hooks',
          },
        },
      ],
    ],
  };
};
