// Arquivo Grafico.js
import React from 'react';
import { View, Text } from 'react-native';
import { 
  VictoryBar, 
  VictoryChart, 
  VictoryAxis, 
  VictoryTheme 
} from "victory";

export default function GraficoReceitasDespesas({ receitas, despesas }) {

  const dados = [
    { categoria: "RECEITAS", valor: receitas },
    { categoria: "DESPESAS", valor: despesas },
  ];

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ 
        fontSize: 18, 
        textAlign: 'center', 
        marginBottom: 20 
      }}>
        Comparativo: Receitas x Despesas
      </Text>

      <VictoryChart 
        theme={VictoryTheme.material}
        domainPadding={40}
      >
        <VictoryAxis />
        <VictoryAxis dependentAxis />

        <VictoryBar
          data={dados}
          x="categoria"
          y="valor"
          barWidth={50}
          style={{
            data: { fill: "#008080" }
          }}
        />
      </VictoryChart>
    </View>
  );
}
