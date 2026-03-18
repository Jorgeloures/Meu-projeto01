import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

export default function GraficoCategorias({ dataDespesas, dataReceitas }) {
  const labels = [
    ...dataDespesas.map((i) => i.categoria),
    ...dataReceitas.map((i) => i.categoria),
  ];

  const valores = [
    ...dataDespesas.map((i) => i.total),
    ...dataReceitas.map((i) => i.total),
  ];

  return (
    <View style={{ marginTop: 10, alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        Gastos por Categoria
      </Text>

      <BarChart
        data={{
          labels,
          datasets: [{ data: valores }],
        }}
        width={Dimensions.get('window').width - 40}
        height={270}
        fromZero
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',

          // 🎯 ***AZUL REALMENTE SÓLIDO — SEM TRANSPARÊNCIA***
          color: () => `rgba(0, 60, 255, 1)`,

          // textos em preto
          labelColor: () => '#000',

          barPercentage: 0.55,
        }}
        style={{ borderRadius: 10 }}
      />
    </View>
  );
}
