import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
type Props ={
    label: string;
    value: string;
    onChangeText: (text:string)=> void;
};

const CampoTexto = ({ label, value, onChangeText }: Props) => {
  return (
    <View style={styles.container}>
      <Text>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        keyboardType="numeric"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    borderRadius: 5,
  },
});

export default CampoTexto;
