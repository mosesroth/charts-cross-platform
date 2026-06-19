# SVG charts on Fire OS **and** Vega

Three React Native charting libraries — **react-native-chart-kit**,
**react-native-gifted-charts**, and **react-native-svg-charts** — rendering from the
**same demo code** on both Amazon TV platforms: **Fire OS** (Android-based) and **Vega**
(Amazon's Kepler OS).

All three draw through `react-native-svg`, so one screen exercises all three render paths
at once: a bezier line chart (chart-kit), a colored bar chart (gifted-charts), and a line
chart over a grid (svg-charts).

| Fire OS | Vega |
|---|---|
| ![Fire OS](docs/fireos.png) | ![Vega](docs/vegaos.png) |

On Fire OS the third chart sits below the fold — [docs/fireos-2.png](docs/fireos-2.png)
shows the svg-charts line chart after scrolling. On Vega all three fit one screen.

The demo (`shared/App.tsx`) is byte-for-byte identical across both platforms.

## What's here

```
shared/App.tsx     ← the demo (identical on both platforms)
fireos/            ← bare React Native (Android) app
vegaos/            ← Kepler app (expo template — for the gradient port)
docs/              ← on-device screenshots (real hardware)
```

## Fire OS (Android)

```bash
cd fireos
npm install --legacy-peer-deps
cd android && ./gradlew assembleRelease
adb install -r app/build/outputs/apk/release/app-release.apk
```

`--legacy-peer-deps` is needed because **react-native-svg-charts** declares a stale peer
(`react-native-svg@^6 || ^7`); it renders fine against modern svg — the peer range is just
outdated metadata.

## Vega (Kepler)

Built from the **expo** Vega template because **gifted-charts** needs a linear-gradient
module. Key wiring:

- `react-native-svg` pinned to **13.14.0** → VMRP maps it to `@amazon-devices/react-native-svg`.
- `react-native-linear-gradient` is **not** installed (it has no Vega port). gifted-charts
  falls through to **expo-linear-gradient** (pinned **12.6.0**), which VMRP maps to
  `@amazon-devices/expo-linear-gradient`.
- Release build (Debug doesn't link native System Modules).

```bash
cd vegaos
npm install --legacy-peer-deps
npx react-native build-vega --build-type Release
# install + launch the aarch64 .vpkg with `vega device install-app` / `launch-app`
```

Verified on physical Fire TV / Vega sticks (release builds). Vega build log shows both
`Mapped react-native-svg ...` and `Mapped expo-linear-gradient ...`.

## Library versions

| Library | Version |
|---|---|
| react-native-chart-kit | ^6 (6.12.3) |
| react-native-gifted-charts | ^1 (1.4.77) |
| react-native-svg-charts | ^5 (5.4.0) |
| react-native-svg | 13.14.0 (Vega) / ~15.11.0 (Fire OS) |
