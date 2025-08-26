import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20}}>
      <Text style={{fontSize: 30, marginBottom: 20, fontWeight: 'bold'}}>Login</Text>

      <TextInput
        style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
         style={{borderWidth: 1, borderColor: 'black', width: '50%', padding: 10, marginBottom: 15, borderRadius: 5}}
        placeholder="Enter your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title="Login"
        onPress={() => navigation.navigate('Home', { userName: name })}
      />
    </View>
  );
}
