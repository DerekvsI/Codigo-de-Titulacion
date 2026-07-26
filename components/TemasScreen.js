import { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import {
    eliminarTemaAPI,
    obtenerTemasAPI,
    registrarTemaAPI
} from '../services/api';

const FORMULARIO_INICIAL = {
  categoria: '',
  nombre: '',
  palabras_clave: '',
  definicion: '',
  codigo: '',
  explicacion: ''
};

export default function TemasScreen({ volver }) {
  const [temas, setTemas] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [cargando, setCargando] = useState(false);

  const actualizarCampo = (campo, valor) => {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  };

  const cargarTemas = async () => {
    try {
      const datos = await obtenerTemasAPI();
      setTemas(Array.isArray(datos) ? datos : []);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    cargarTemas();
  }, []);

  const guardarTema = async () => {
    if (
      !formulario.categoria.trim() ||
      !formulario.nombre.trim() ||
      !formulario.palabras_clave.trim() ||
      !formulario.definicion.trim()
    ) {
      Alert.alert(
        'Faltan datos',
        'Categoría, nombre, palabras clave y definición son obligatorios.'
      );
      return;
    }

    try {
      setCargando(true);

      await registrarTemaAPI({
        categoria: formulario.categoria.trim().toLowerCase(),
        nombre: formulario.nombre.trim(),
        palabras_clave: formulario.palabras_clave.trim(),
        definicion: formulario.definicion.trim(),
        codigo: formulario.codigo.trim(),
        explicacion: formulario.explicacion.trim()
      });

      Alert.alert('Éxito', 'Tema guardado correctamente.');

      setFormulario(FORMULARIO_INICIAL);

      await cargarTemas();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setCargando(false);
    }
  };

  const eliminarTema = async (id) => {
    try {
      await eliminarTemaAPI(id);
      await cargarTemas();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <View style={styles.encabezado}>
        <View>
          <Text style={styles.titulo}>
            ADMINISTRAR TEMAS
          </Text>

          <Text style={styles.subtitulo}>
            Contenido guardado en MySQL
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={volver}
        >
          <Text style={styles.textoBoton}>
            VOLVER
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contenido}>
        <ScrollView
          style={styles.formulario}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.tituloSeccion}>
            Agregar nuevo tema
          </Text>

          <TextInput
            style={styles.input}
            value={formulario.categoria}
            onChangeText={(valor) =>
              actualizarCampo('categoria', valor)
            }
            placeholder="Categoría: java, python, cpp, html"
          />

          <TextInput
            style={styles.input}
            value={formulario.nombre}
            onChangeText={(valor) =>
              actualizarCampo('nombre', valor)
            }
            placeholder="Nombre del tema"
          />

          <TextInput
            style={styles.input}
            value={formulario.palabras_clave}
            onChangeText={(valor) =>
              actualizarCampo('palabras_clave', valor)
            }
            placeholder="Palabras clave separadas por comas"
          />

          <TextInput
            style={[styles.input, styles.areaTexto]}
            value={formulario.definicion}
            onChangeText={(valor) =>
              actualizarCampo('definicion', valor)
            }
            placeholder="Definición"
            multiline
          />

          <TextInput
            style={[styles.input, styles.areaTexto]}
            value={formulario.codigo}
            onChangeText={(valor) =>
              actualizarCampo('codigo', valor)
            }
            placeholder="Ejemplo de código"
            multiline
          />

          <TextInput
            style={[styles.input, styles.areaTexto]}
            value={formulario.explicacion}
            onChangeText={(valor) =>
              actualizarCampo('explicacion', valor)
            }
            placeholder="Explicación del código"
            multiline
          />

          <TouchableOpacity
            style={[
              styles.botonGuardar,
              cargando && styles.botonDeshabilitado
            ]}
            onPress={guardarTema}
            disabled={cargando}
          >
            <Text style={styles.textoBoton}>
              {cargando
                ? 'GUARDANDO...'
                : 'GUARDAR TEMA'}
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.lista}>
          <Text style={styles.tituloSeccion}>
            Temas registrados ({temas.length})
          </Text>

          <FlatList
            data={temas}
            keyExtractor={(item) =>
              item.id.toString()
            }
            renderItem={({ item }) => (
              <View style={styles.tarjetaTema}>
                <View style={styles.informacionTema}>
                  <Text style={styles.nombreTema}>
                    {item.nombre}
                  </Text>

                  <Text style={styles.categoriaTema}>
                    {item.categoria?.toUpperCase()}
                  </Text>

                  <Text
                    style={styles.definicionTema}
                    numberOfLines={3}
                  >
                    {item.definicion}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.botonEliminar}
                  onPress={() =>
                    eliminarTema(item.id)
                  }
                >
                  <Text style={styles.textoBoton}>
                    ELIMINAR
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.sinTemas}>
                Todavía no hay temas registrados.
              </Text>
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#0f172a'
  },

  encabezado: {
    padding: 20,
    backgroundColor: '#1e293b',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#38bdf8'
  },

  titulo: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#38bdf8',
    marginTop: 4
  },

  contenido: {
    flex: 1,
    flexDirection: 'row',
    padding: 20
  },

  formulario: {
    flex: 1,
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 14,
    marginRight: 10
  },

  lista: {
    flex: 1,
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 14,
    marginLeft: 10
  },

  tituloSeccion: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16
  },

  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 15
  },

  areaTexto: {
    minHeight: 85,
    textAlignVertical: 'top'
  },

  botonGuardar: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center'
  },

  botonVolver: {
    backgroundColor: '#dc2626',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8
  },

  botonDeshabilitado: {
    opacity: 0.6
  },

  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold'
  },

  tarjetaTema: {
    backgroundColor: '#334155',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  informacionTema: {
    flex: 1,
    marginRight: 12
  },

  nombreTema: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold'
  },

  categoriaTema: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold',
    marginVertical: 4
  },

  definicionTema: {
    color: '#cbd5e1'
  },

  botonEliminar: {
    backgroundColor: '#dc2626',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 7
  },

  sinTemas: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 20
  }
});