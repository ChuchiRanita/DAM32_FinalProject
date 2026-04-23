import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

import Input from '../components/input';

import { auth } from '../firebaseConfig';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from 'firebase/auth';

export default function LoginScreen({ setUser }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Validacion de campos antes de llamar a Firebase
  const validateInputs = () => {
    if (!email || !password) {
      return "Todos los campos son obligatorios";
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return "Correo inválido";
    }

    if (password.length < 6) {
      return "La contraseña debe tener al menos 6 caracteres";
    }

    return null;
  };

  // Traducción de errores Firebase para usuario
  const getFriendlyError = (code) => {
    switch (code) {
      case 'auth/invalid-email':
        return "Correo inválido";
      case 'auth/user-not-found':
        return "Usuario no encontrado";
      case 'auth/wrong-password':
        return "Contraseña incorrecta";
      case 'auth/email-already-in-use':
        return "El correo ya está registrado";
      case 'auth/weak-password':
        return "Contraseña demasiado débil";
      default:
        return "Ocurrió un error. Intenta de nuevo";
    }
  };

  const handleAction = async () => {
    setError('');

    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      let userCredential;

      if (isRegister) {
        userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      }

      setUser(userCredential.user);

    } catch (err) {
      setError(getFriendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {isRegister ? "Crear cuenta" : "Iniciar sesión"}
      </Text>

      <Input
        placeholder="Correo"
        value={email}
        onChangeText={setEmail}
      />

      <Input
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secure
      />

      {/* mostrar error */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleAction}
        disabled={loading}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.buttonText}>
              {isRegister ? "Registrarse" : "Entrar"}
            </Text>
        }
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          setIsRegister(!isRegister);
          setError('');
        }}
      >
        <Text style={styles.switch}>
          {isRegister
            ? "¿Ya tienes cuenta? Inicia sesión"
            : "¿No tienes cuenta? Regístrate"}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600'
  },
  error: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    marginTop: 10
  },
  buttonDisabled: {
    opacity: 0.6
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  switch: {
    marginTop: 20,
    textAlign: 'center',
    color: '#007AFF'
  }
});