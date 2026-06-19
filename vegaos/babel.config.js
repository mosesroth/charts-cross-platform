module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    // Vega Module Resolver Preset (VMRP): at bundle time it auto-swaps an
    // upstream import (e.g. `import 'expo-font'`, INCLUDING a library's own
    // transitive imports such as @expo/vector-icons → expo-font) for its
    // Vega-ported native equivalent `@amazon-devices/expo-font`. Without this,
    // the bundle ships UPSTREAM expo-font, whose requireNativeModule looks up
    // `global.expo` (installed only by the Amazon port) → undefined →
    // "Cannot read property 'loadAsync' of undefined" (the false-negative that
    // made @expo/vector-icons + the whole expo-native cluster look incompatible
    // on Vega). Requires BOTH the upstream pkg AND the @amazon-devices/* port
    // installed at matching versions (see dependencies); logs "Mapped X to Y@ver".
    'module:@amazon-devices/kepler-module-resolver-preset',
  ],
  // Vega pins Metro 0.76.9, whose metro-react-native-babel-preset predates
  // class-private-fields/methods support. Libraries that ship `#private` syntax
  // (e.g. @tanstack/query-core, react-native-audio-api, lru-cache) then fail to
  // bundle with: "Class private methods are not enabled. Please add
  // `@babel/plugin-transform-private-methods`". Fire OS doesn't hit this — it
  // uses the newer @react-native/babel-preset, which already enables these. Add
  // the three private-syntax transforms explicitly (all present transitively in
  // node_modules) so `#private` libs bundle on Vega instead of being marked
  // incompatible by our toolchain.
  // `@babel/plugin-transform-export-namespace-from` for the same reason: the old
  // preset doesn't transform `export * as ns from '...'`, so libs using it (e.g.
  // @react-native-blossom-ui/dates) fail with "Export namespace should be first
  // transformed by `@babel/plugin-transform-export-namespace-from`".
  plugins: [
    '@babel/plugin-transform-class-properties',
    '@babel/plugin-transform-private-methods',
    '@babel/plugin-transform-private-property-in-object',
    '@babel/plugin-transform-export-namespace-from',
  ],
};
