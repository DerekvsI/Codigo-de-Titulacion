import { useRef } from 'react';
import {
    FlatList,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import CajaDeCodigo from './CajaDeCodigo';

export default function ChatScreen({
  usuario,
  chat,
  mensaje,
  setMensaje,
  alEnviar,
  abrirAdmin,
  cerrarSesion
}) {
  const listaRef = useRef(null);

  const enviarMensaje = () => {
    if (!mensaje.trim()) {
      return;
    }

    alEnviar();

    setTimeout(() => {
      listaRef.current?.scrollToEnd({
        animated: true
      });
    }, 150);
  };

  const renderizarMensaje = ({ item }) => {
    return (
      <View
        style={[
          styles.burbuja,
          item.esMio
            ? styles.burbujaUsuario
            : styles.burbujaBot
        ]}
      >
        <Text style={styles.textoMensaje}>
          {item.texto}
        </Text>

        {item.codigos?.map((codigo, indice) => (
          <CajaDeCodigo
            key={`${item.id}-codigo-${indice}`}
            titulo={codigo.titulo}
            codigo={codigo.cuerpo || codigo.codigo}
            explicacion={codigo.explicacion}
          />
        ))}
      </View>
    );
  };

  return (
    <ImageBackground
      source={require('../assets/images/fondo-servidores.jpg')}
      style={styles.fondo}
      resizeMode="cover"
      blurRadius={8}
    >
      <SafeAreaView style={styles.overlay}>
        <View style={styles.encabezado}>
          <View style={styles.marca}>
            <View style={styles.icono}>
              <Text style={styles.iconoTexto}>🎓</Text>
            </View>

            <View>
              <Text style={styles.titulo}>
                APOYO EDUCATIVO
              </Text>

              <Text style={styles.subtitulo}>
                PROGRAMACIÓN
              </Text>
            </View>
          </View>

          <View style={styles.usuarioArea}>
            <View style={styles.usuarioDatos}>
              <Text style={styles.rol}>
                {usuario?.rol?.toUpperCase() || 'USUARIO'}
              </Text>

              <Text style={styles.nombre}>
                {usuario?.nombre || ''}
              </Text>
            </View>

            {usuario?.rol === 'maestro' && (
              <TouchableOpacity
                style={styles.botonAdmin}
                onPress={abrirAdmin}
              >
                <Text style={styles.textoBoton}>
                  ADMIN
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.botonSalir}
              onPress={cerrarSesion}
            >
              <Text style={styles.textoBoton}>
                SALIR
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          ref={listaRef}
          style={styles.lista}
          contentContainerStyle={styles.listaContenido}
          data={chat}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderizarMensaje}
          onContentSizeChange={() => {
            listaRef.current?.scrollToEnd({
              animated: true
            });
          }}
          ListEmptyComponent={
            <View style={styles.vacio}>
              <Text style={styles.vacioTitulo}>
                ¡Bienvenido!
              </Text>

              <Text style={styles.vacioTexto}>
                Escribe Java, Python, C++ o HTML para comenzar.
              </Text>
            </View>
          }
        />

        <KeyboardAvoidingView
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
          style={styles.areaEntrada}
        >
          <View style={styles.contenedorInput}>
            <TextInput
              style={styles.input}
              value={mensaje}
              onChangeText={setMensaje}
              placeholder="Escribe tu duda..."
              placeholderTextColor="#64748b"
              multiline
              onSubmitEditing={enviarMensaje}
            />

            <TouchableOpacity
              style={styles.botonEnviar}
              onPress={enviarMensaje}
            >
              <Text style={styles.iconoEnviar}>
                ➤
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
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
    backgroundColor: 'rgba(8, 28, 52, 0.78)'
  },
  encabezado: {
    width: '100%',
    minHeight: 90,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: '#38bdf8',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  marca: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  icono: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    marginRight: 10
  },
  iconoTexto: {
    fontSize: 22
  },
  titulo: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16
  },
  subtitulo: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: 'bold'
  },
  usuarioArea: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  usuarioDatos: {
    alignItems: 'flex-end',
    marginRight: 14
  },
  rol: {
    color: '#38bdf8',
    fontSize: 10,
    fontWeight: '900'
  },
  nombre: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  botonAdmin: {
    backgroundColor: '#0284c7',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginRight: 8
  },
  botonSalir: {
    backgroundColor: '#ef4444',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold'
  },
  lista: {
    flex: 1
  },
  listaContenido: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingVertical: 16
  },
  burbuja: {
    padding: 15,
    borderRadius: 18,
    marginVertical: 7,
    maxWidth: '85%'
  },
  burbujaUsuario: {
    alignSelf: 'flex-end',
    backgroundColor: '#e91e63'
  },
  burbujaBot: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)'
  },
  textoMensaje: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 22
  },
  vacio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30
  },
  vacioTitulo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold'
  },
  vacioTexto: {
    color: '#cbd5e1',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center'
  },
  areaEntrada: {
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.25)'
  },
  contenedorInput: {
    minHeight: 52,
    maxHeight: 130,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    paddingHorizontal: 18
  },
  input: {
    flex: 1,
    color: '#000000',
    fontSize: 16,
    paddingVertical: 12,
    outlineStyle: 'none'
  },
  botonEnviar: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconoEnviar: {
    color: '#e91e63',
    fontSize: 24,
    fontWeight: 'bold'
  }
});