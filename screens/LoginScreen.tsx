import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define the type for navigation
type RootStackParamList = {
  Login: undefined;
  RegistrationForm: undefined;
};

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

const primaryColor = '#263a90';
const secondaryTextColor = '#5D6D7E';

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>(); // typed navigation

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in both email and password');
      return;
    }
    // Add your login logic here
    Alert.alert('Login', 'Login button pressed!');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logosq.png')} // your logo
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.forgotContainer}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Footer Section */}
      <View style={styles.footerContainer}>
        <Text style={[styles.footerText, { color: secondaryTextColor }]}>
          New User |{' '}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('RegistrationForm')}
        >
          <Text style={[styles.createAccountText, { color: primaryColor }]}>
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',   
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  forgotContainer: {
    width: '100%',
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  forgotText: {
    color: '#333638ff',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#000041',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 40,
  },
  footerText: {
    fontSize: 16,
  },
  createAccountText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
