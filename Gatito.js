import React from 'react';
import { View, Text, Image } from 'react-native';

function Gatito(props) {
  return (
    <View>
      <Text>{props.titulo}</Text>
      <Image source={props.imagen} style={{ width: 200, height: 200 }} />
    </View>
  );
}

export default Gatito;