import React from 'react';
import { ScrollView, View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart as KitLineChart } from 'react-native-chart-kit';
import { BarChart as GiftedBarChart } from 'react-native-gifted-charts';
import { LineChart as SvgLineChart, Grid } from 'react-native-svg-charts';

/**
 * Combined SVG-chart demo: react-native-chart-kit, react-native-gifted-charts,
 * and react-native-svg-charts. All three render through react-native-svg, so one
 * screen exercises all three libraries' render path at once.
 */
const screenWidth = Dimensions.get('window').width;

export default function App() {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>SVG charts</Text>

      <Text style={styles.label}>react-native-chart-kit</Text>
      <KitLineChart
        data={{
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          datasets: [{ data: [20, 45, 28, 80, 99] }],
        }}
        width={screenWidth - 48}
        height={180}
        chartConfig={{
          backgroundGradientFrom: '#1a1a2e',
          backgroundGradientTo: '#1a1a2e',
          color: (o = 1) => `rgba(96, 165, 250, ${o})`,
          labelColor: (o = 1) => `rgba(148, 163, 184, ${o})`,
        }}
        bezier
        style={styles.chart}
      />

      <Text style={styles.label}>react-native-gifted-charts</Text>
      <View style={styles.chart}>
        <GiftedBarChart
          data={[
            { value: 40, frontColor: '#f87171' },
            { value: 70, frontColor: '#60a5fa' },
            { value: 55, frontColor: '#fbbf24' },
            { value: 90, frontColor: '#34d399' },
          ]}
          height={150}
          barWidth={28}
          yAxisTextStyle={styles.axis}
          xAxisLabelTextStyle={styles.axis}
        />
      </View>

      <Text style={styles.label}>react-native-svg-charts</Text>
      <SvgLineChart
        style={[styles.chart, { height: 150 }]}
        data={[50, 10, 40, 95, 4, 24, 85]}
        svg={{ stroke: '#34d399', strokeWidth: 3 }}
        contentInset={{ top: 20, bottom: 20 }}
      >
        <Grid svg={{ stroke: '#334155' }} />
      </SvgLineChart>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#1a1a2e' },
  container: { padding: 24, paddingTop: 48, paddingBottom: 48 },
  title: { color: '#ffffff', fontSize: 22, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { color: '#94a3b8', fontSize: 13, marginTop: 20, marginBottom: 6 },
  chart: { borderRadius: 8, marginVertical: 4 },
  axis: { color: '#94a3b8', fontSize: 10 },
});
