import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function AdminPanel({
  usuarios = [],
  alCerrar,
  alEliminar,
  alAgregar,
  abrirTemas
}) {
  return (
    <SafeAreaView style={styles.contenedor}>
      <View style={styles.encabezado}>
        <View>
          <Text style={styles.titulo}>
            PANEL DE ADMINISTRACIÓN
          </Text>

          <Text style={styles.subtitulo}>
            Gestión de usuarios y contenidos
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botonVolver}
          onPress={alCerrar}
        >
          <Text style={styles.textoBoton}>
            VOLVER
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.lista}
        contentContainerStyle={styles.contenidoLista}
        data={usuarios}
        extraData={usuarios}
        keyExtractor={(item, index) =>
          item?.matricula
            ? item.matricula.toString()
            : index.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.tarjetaUsuario}>
            <View style={styles.informacionUsuario}>
              <Text style={styles.nombre}>
                {item.nombre} {item.apellido}
              </Text>

              <Text style={styles.detalle}>
                {item.rol?.toUpperCase()} · MATRÍCULA: {item.matricula}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={() => alEliminar(item.matricula)}
            >
              <Text style={styles.textoBoton}>
                BORRAR
              </Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.listaVacia}>
            No hay usuarios registrados.
          </Text>
        }
      />

      <View style={styles.acciones}>
        <TouchableOpacity
          style={styles.botonRegistrar}
          onPress={alAgregar}
        >
          <Text style={styles.textoBoton}>
            + REGISTRAR USUARIO
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonTemas}
          onPress={abrirTemas}
        >
          <Text style={styles.textoBoton}>
            📚 ADMINISTRAR TEMAS
          </Text>
        </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#38bdf8',
    marginTop: 5
  },

  botonVolver: {
    backgroundColor: '#ef4444',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8
  },

  lista: {
    flex: 1
  },

  contenidoLista: {
    padding: 20
  },

  tarjetaUsuario: {
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  informacionUsuario: {
    flex: 1,
    marginRight: 15
  },

  nombre: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  detalle: {
    color: '#38bdf8',
    fontSize: 12,
    marginTop: 5
  },

  botonEliminar: {
    backgroundColor: '#dc2626',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 8
  },

  acciones: {
    padding: 20,
    backgroundColor: '#0f172a'
  },

  botonRegistrar: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10
  },

  botonTemas: {
    backgroundColor: '#7c3aed',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold'
  },

  listaVacia: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 30
  }
});