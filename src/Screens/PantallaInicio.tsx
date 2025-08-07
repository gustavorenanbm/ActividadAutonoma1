import React from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any, any>;

const PantallaInicio = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido</Text>
      <Image
        source={require("../Imagenes/aplicaciones.png")}
        style={styles.imagen}
      />
      <Button title="Acceder" onPress={() => navigation.navigate('Formulario')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  titulo: { fontSize: 28, marginBottom: 20 },
  imagen: { width: 200, height: 200, marginBottom: 20 },
});

export default PantallaInicio;
