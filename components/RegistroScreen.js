import { useState } from 'react';
import {
    Alert,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const FORMULARIO_INICIAL = {
  nombre: '',
  apellido: '',
  materia: '',
  semestre: '',
  matricula: '',
  password: ''
};

export default function RegistroScreen({
  alRegistrar,
  volver
}) {
  const [rol, setRol] = useState('alumno');
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [cargando, setCargando] = useState(false);

  const actualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  };

  const guardarRegistro = async () => {
    const {
      nombre,
      apellido,
      matricula,
      password
    } = formulario;

    if (
      !nombre.trim() ||
      !apellido.trim() ||
      !matricula.trim() ||
      !password.trim()
    ) {
      Alert.alert(
        'Faltan datos',
        'Nombre, apellido, matrícula y contraseña son obligatorios.'
      );
      return;
    }

    try {
      setCargando(true);

      await alRegistrar({
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        materia:
          rol === 'maestro'
            ? formulario.materia.trim()
            : null,
        semestre: formulario.semestre.trim(),
        matricula: matricula.trim(),
        password,
        rol
      });

      setFormulario(FORMULARIO_INICIAL);
      setRol('alumno');
    } finally {
      setCargando(false);
    }
  };

  return (
    <ImageBackground
      source={require('../assets/images/fondo-servidores.jpg')}
      style={styles.fondo}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.tarjeta}>
            <Text style={styles.titulo}>Registro</Text>

            <View style={styles.selectorRol}>
              <TouchableOpacity
                style={[
                  styles.botonRol,
                  rol === 'alumno' && styles.botonRolActivo
                ]}
                onPress={() => setRol('alumno')}
              >
                <Text style={styles.textoRol}>Alumno</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.botonRol,
                  rol === 'maestro' && styles.botonRolActivo
                ]}
                onPress={() => setRol('maestro')}
              >
                <Text style={styles.textoRol}>Maestro</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.etiqueta}>Nombre</Text>
            <TextInput
              style={styles.input}
              value={formulario.nombre}
              onChangeText={(valor) =>
                actualizarCampo('nombre', valor)
              }
              placeholder="Nombre"
              placeholderTextColor="#64748b"
            />

            <Text style={styles.etiqueta}>Apellido</Text>
            <TextInput
              style={styles.input}
              value={formulario.apellido}
              onChangeText={(valor) =>
                actualizarCampo('apellido', valor)
              }
              placeholder="Apellido"
              placeholderTextColor="#64748b"
            />

            {rol === 'maestro' && (
              <>
                <Text style={styles.etiqueta}>Materia</Text>
                <TextInput
                  style={styles.input}
                  value={formulario.materia}
                  onChangeText={(valor) =>
                    actualizarCampo('materia', valor)
                  }
                  placeholder="Ejemplo: Programación"
                  placeholderTextColor="#64748b"
                />
              </>
            )}

            <Text style={styles.etiqueta}>Semestre</Text>
            <TextInput
              style={styles.input}
              value={formulario.semestre}
              onChangeText={(valor) =>
                actualizarCampo('semestre', valor)
              }
              placeholder="Ejemplo: 9"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
            />

            <Text style={styles.etiqueta}>Matrícula</Text>
            <TextInput
              style={styles.input}
              value={formulario.matricula}
              onChangeText={(valor) =>
                actualizarCampo('matricula', valor)
              }
              placeholder="Matrícula"
              placeholderTextColor="#64748b"
              keyboardType="numeric"
              autoCapitalize="none"
            />

            <Text style={styles.etiqueta}>Contraseña</Text>
            <TextInput
              style={styles.input}
              value={formulario.password}
              onChangeText={(valor) =>
                actualizarCampo('password', valor)
              }
              placeholder="Contraseña"
              placeholderTextColor="#64748b"
              secureTextEntry
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={[
                styles.botonGuardar,
                cargando && styles.botonDeshabilitado
              ]}
              onPress={guardarRegistro}
              disabled={cargando}
            >
              <Text style={styles.textoBoton}>
                {cargando
                  ? 'GUARDANDO...'
                  : 'GUARDAR REGISTRO'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botonVolver}
              onPress={volver}
              disabled={cargando}
            >
              <Text style={styles.textoVolver}>
                Regresar al inicio de sesión
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(8, 28, 52, 0.88)'
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24
  },
  tarjeta: {
    width: '100%',
    maxWidth: 460,
    backgroundColor: 'rgba(30, 41, 59, 0.96)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#38bdf8',
    padding: 28
  },
  titulo: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 22
  },
  selectorRol: {
    flexDirection: 'row',
    backgroundColor: '#0f172a',
    borderRadius: 10,
    padding: 5,
    marginBottom: 16
  },
  botonRol: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8
  },
  botonRolActivo: {
    backgroundColor: '#5856d6'
  },
  textoRol: {
    color: '#ffffff',
    fontWeight: 'bold'
  },
  etiqueta: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 6
  },
  input: {
    backgroundColor: '#ffffff',
    color: '#000000',
    borderRadius: 8,
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontSize: 16
  },
  botonGuardar: {
    backgroundColor: '#5856d6',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24
  },
  botonDeshabilitado: {
    opacity: 0.6
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16
  },
  botonVolver: {
    marginTop: 18,
    alignItems: 'center'
  },
  textoVolver: {
    color: '#38bdf8',
    fontWeight: 'bold'
  }
});
