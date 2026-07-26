import {
    Platform,
    StyleSheet,
    Text,
    View
} from 'react-native';

export default function CajaDeCodigo({
  titulo,
  codigo,
  explicacion
}) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>
          {titulo || 'Ejemplo de código'}
        </Text>
      </View>

      <View style={styles.cajaCodigo}>
        <Text style={styles.codigo}>
          {codigo || 'Sin código disponible'}
        </Text>
      </View>

      {explicacion ? (
        <View style={styles.cajaExplicacion}>
          <Text style={styles.explicacion}>
            {explicacion}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 14,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#38bdf8'
  },
  encabezado: {
    backgroundColor: '#0f172a',
    paddingVertical: 9,
    paddingHorizontal: 12
  },
  titulo: {
    color: '#38bdf8',
    fontSize: 12,
    fontWeight: 'bold'
  },
  cajaCodigo: {
    backgroundColor: '#020617',
    padding: 15
  },
  codigo: {
    color: '#a5b4fc',
    fontFamily:
      Platform.OS === 'web'
        ? 'Courier New'
        : 'monospace',
    fontSize: 13,
    lineHeight: 20
  },
  cajaExplicacion: {
    backgroundColor: '#1e293b',
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#38bdf8'
  },
  explicacion: {
    color: '#ffffff',
    fontSize: 13,
    lineHeight: 19
  }
});