import React, { useState } from 'react';
import { View, Button, Text, StyleSheet } from 'react-native';
import CampoTexto from '../Components/CampoTexto';

const PantallaFormulario = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const dividir = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (a === 0 && b === 0) {
      setResultado('INDETERMINACIÓN');
    } else if (b === 0) {
      setResultado('NO EXISTE DIVISIÓN PARA CERO');
    } else {
      setResultado((a / b).toString());
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Formulario</Text>
      <CampoTexto label="Número 1" value={num1} onChangeText={setNum1} />
      <CampoTexto label="Número 2" value={num2} onChangeText={setNum2} />
      <Button title="Dividir" onPress={dividir} />
      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  titulo: { fontSize: 24, marginBottom: 20 },
  resultado: { fontSize: 20, marginTop: 20, color: 'blue' },
});

export default PantallaFormulario;
