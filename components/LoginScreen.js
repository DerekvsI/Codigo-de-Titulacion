import { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function LoginScreen({
  alIniciarSesion,
  irARegistro
}) {
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  const enviarLogin = async () => {
    if (!matricula.trim() || !password.trim()) {
      Alert.alert(
        'Faltan datos',
        'Escribe tu matrícula y contraseña.'
      );
      return;
    }

    try {
      setCargando(true);

      await alIniciarSesion(
        matricula.trim(),
        password
      );
    } catch (error) {
      console.error('Error desde LoginScreen:', error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.fondo}>
      <View style={styles.contenido}>
        <View style={styles.presentacion}>
          <Text style={styles.icono}>🚀</Text>

          <Text style={styles.tituloPrincipal}>
            IMPULSA TU CARRERA PROFESIONAL EN PROGRAMACIÓN
          </Text>

          <Text style={styles.descripcion}>
            Aprende Java, Python, C++ y HTML mediante una
            herramienta educativa interactiva.
          </Text>
        </View>

        <View style={styles.tarjeta}>
          <Text style={styles.tituloLogin}>
            Acceso
          </Text>

          <Text style={styles.etiqueta}>
            Matrícula
          </Text>

          <TextInput
            style={styles.input}
            value={matricula}
            onChangeText={setMatricula}
            placeholder="Ingresa tu matrícula"
            placeholderTextColor="#64748b"
            keyboardType="numeric"
            autoCapitalize="none"
          />

          <Text style={styles.etiqueta}>
            Contraseña
          </Text>

          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Ingresa tu contraseña"
            placeholderTextColor="#64748b"
            secureTextEntry
            autoCapitalize="none"
            onSubmitEditing={enviarLogin}
          />

          <TouchableOpacity
            style={[
              styles.botonIngresar,
              cargando && styles.botonDeshabilitado
            ]}
            onPress={enviarLogin}
            disabled={cargando}
          >
            <Text style={styles.textoBoton}>
              {cargando
                ? 'INGRESANDO...'
                : '¡SÍ, QUIERO ENTRAR!'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonRegistro}
            onPress={irARegistro}
            disabled={cargando}
          >
            <Text style={styles.textoRegistro}>
              ¿No tienes cuenta? Regístrate aquí
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: '#081c34',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },

  contenido: {
    width: '100%',
    maxWidth: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  presentacion: {
    flex: 1,
    maxWidth: 480,
    marginRight: 50
  },

  icono: {
    fontSize: 56,
    marginBottom: 15
  },

  tituloPrincipal: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 42
  },

  descripcion: {
    color: '#cbd5e1',
    fontSize: 17,
    lineHeight: 26,
    marginTop: 15
  },

  tarjeta: {
    width: 390,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 30,
    borderWidth: 1,
    borderColor: '#38bdf8'
  },

  tituloLogin: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 22
  },

  etiqueta: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
    marginTop: 10
  },

  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingVertical: 13,
    paddingHorizontal: 14,
    color: '#000000',
    fontSize: 16
  },

  botonIngresar: {
    backgroundColor: '#e91e63',
    paddingVertical: 17,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 26
  },

  botonDeshabilitado: {
    opacity: 0.6
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  botonRegistro: {
    marginTop: 20,
    alignItems: 'center'
  },

  textoRegistro: {
    color: '#38bdf8',
    fontWeight: 'bold',
    textAlign: 'center'
  }
});