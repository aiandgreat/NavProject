import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const { userName } = route.params || { userName: 'Guest' };

  return (
    <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20}}>
      <View style={{justifyContent: 'center', alignItems: 'center', width: '100%'}}>
        <Image source={require('../assets/logo.png')} style={{width: 200, height: 200, marginBottom: 20, resizeMode: 'contain'}} />
        <Text style={{fontSize: 30, marginVertical: 20, fontWeight: 'bold'}}>Howdy, {userName}! Welcome to UA SERP</Text>
        <Text style={{fontSize: 20, marginVertical: 20}}>This is a sample project using Screens in React-Native. As you can see as the content piles up, a scrollbar appears due to the ScrollView component.</Text>
        <Button
          title="Back to Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </ScrollView>
  );
}

