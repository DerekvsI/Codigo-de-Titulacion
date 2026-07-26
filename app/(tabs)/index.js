import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import AdminPanel from '../../components/AdminPanel';
import ChatScreen from '../../components/ChatScreen';
import LoginScreen from '../../components/LoginScreen';
import RegistroScreen from '../../components/RegistroScreen';
import TemasScreen from '../../components/TemasScreen.js';

import { datosChat } from '../../data/cerebro';

import {
  API_URL,
  iniciarSesionAPI,
  obtenerTemasAPI,
  obtenerUsuariosAPI,
  registrarUsuarioAPI
} from '../../services/api';

// Normaliza texto: minúsculas, sin acentos ni símbolos.
const normalizar = (texto = '') => {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s+]/gi, '')
    .trim();
};

// Obtiene palabras clave tanto del cerebro.js como de MySQL.
const obtenerPalabrasClave = (tema) => {
  if (Array.isArray(tema.palabrasClave)) {
    return tema.palabrasClave
      .map((palabra) => normalizar(palabra))
      .filter(Boolean);
  }

  if (typeof tema.palabras_clave === 'string') {
    return tema.palabras_clave
      .split(',')
      .map((palabra) => normalizar(palabra))
      .filter(Boolean);
  }

  return [];
};

export default function MainApp() {
  const [vista, setVista] = useState('login');
  const [usuario, setUsuario] = useState(null);

  const [usuarios, setUsuarios] = useState([]);
  const [temasBD, setTemasBD] = useState([]);

  const [mensaje, setMensaje] = useState('');
  const [chat, setChat] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState(null);

  // =========================
  // CARGAR USUARIOS
  // =========================

  const cargarUsuarios = async () => {
    try {
      const datos = await obtenerUsuariosAPI();

      setUsuarios(
        Array.isArray(datos)
          ? datos
          : []
      );
    } catch (error) {
      console.error(
        'Error al cargar usuarios:',
        error
      );
    }
  };

  // =========================
  // CARGAR TEMAS DE MYSQL
  // =========================

  const cargarTemas = async () => {
    try {
      const datos = await obtenerTemasAPI();

      setTemasBD(
        Array.isArray(datos)
          ? datos
          : []
      );
    } catch (error) {
      console.error(
        'Error al cargar temas:',
        error
      );

      setTemasBD([]);
    }
  };

  useEffect(() => {
    cargarUsuarios();
    cargarTemas();
  }, []);

  // =========================
  // INICIAR SESIÓN
  // =========================

  const manejarLogin = async (
    matricula,
    password
  ) => {
    try {
      const datos = await iniciarSesionAPI(
        matricula,
        password
      );

      setUsuario(datos.user);
      setVista('chat');

      setChat([
        {
          id: Date.now(),
          texto:
            `¡Bienvenido ${datos.user.nombre}! ` +
            `Eres usuario ${datos.user.rol}.`,
          esMio: false
        }
      ]);

      await cargarTemas();
    } catch (error) {
      Alert.alert(
        'No se pudo iniciar sesión',
        error.message ||
          'Matrícula o contraseña incorrectas.'
      );

      // Permite que LoginScreen quite el estado "Ingresando".
      throw error;
    }
  };

  // =========================
  // REGISTRAR USUARIO
  // =========================

  const manejarRegistro = async (
    nuevoUsuario
  ) => {
    try {
      await registrarUsuarioAPI(
        nuevoUsuario
      );

      Alert.alert(
        'Registro exitoso',
        'El usuario se registró correctamente.'
      );

      await cargarUsuarios();

      setVista(
        usuario?.rol === 'maestro'
          ? 'admin'
          : 'login'
      );
    } catch (error) {
      Alert.alert(
        'No se pudo registrar',
        error.message ||
          'Ocurrió un error al registrar.'
      );

      throw error;
    }
  };

  // =========================
  // ELIMINAR USUARIO
  // =========================

  const eliminarUsuario = async (
    matricula
  ) => {
    try {
      const respuesta = await fetch(
        `${API_URL}/usuarios/${matricula}`,
        {
          method: 'DELETE'
        }
      );

      let datos = {};

      try {
        datos = await respuesta.json();
      } catch {
        datos = {};
      }

      if (!respuesta.ok) {
        throw new Error(
          datos.error ||
            'No fue posible eliminar el usuario.'
        );
      }

      await cargarUsuarios();

      Alert.alert(
        'Usuario eliminado',
        'El usuario fue eliminado correctamente.'
      );
    } catch (error) {
      Alert.alert(
        'Error',
        error.message
      );
    }
  };

  // =========================
  // CERRAR SESIÓN
  // =========================

  const cerrarSesion = () => {
    setUsuario(null);
    setMensaje('');
    setChat([]);
    setCategoriaActual(null);
    setVista('login');
  };

  // =========================
  // ENVIAR MENSAJE
  // MYSQL PRIMERO
  // CEREBRO.JS COMO RESPALDO
  // =========================

  const manejarEnvio = async () => {
    if (!mensaje.trim()) {
      return;
    }

    const mensajeOriginal =
      mensaje.trim();

    const textoNormalizado =
      normalizar(mensajeOriginal);

    const mensajeUsuario = {
      id: Date.now(),
      texto: mensajeOriginal,
      esMio: true
    };

    setChat((anterior) => [
      ...anterior,
      mensajeUsuario
    ]);

    setMensaje('');

    let respuestaBot = {
      id: Date.now() + 1,
      texto:
        "No encontré ese término. " +
        "Intenta escribir 'Java', 'Python', " +
        "'C++', 'HTML' o 'temas'.",
      esMio: false
    };

    // =================================
    // 1. DETECTAR LENGUAJE
    // =================================

    const lenguaje = datosChat.find(
      (item) => {
        if (item.tipo !== 'concepto') {
          return false;
        }

        return obtenerPalabrasClave(
          item
        ).some((palabra) =>
          textoNormalizado.includes(
            palabra
          )
        );
      }
    );

    if (lenguaje) {
      setCategoriaActual(
        lenguaje.categoria
      );

      respuestaBot = {
        ...lenguaje,
        id: Date.now() + 1,
        texto: lenguaje.definicion,
        esMio: false
      };

      setChat((anterior) => [
        ...anterior,
        respuestaBot
      ]);

      return;
    }

    // =================================
    // 2. MOSTRAR LISTA DE TEMAS
    // =================================

    if (
      textoNormalizado.includes(
        'temas'
      )
    ) {
      if (!categoriaActual) {
        respuestaBot = {
          id: Date.now() + 1,
          texto:
            "Primero selecciona un lenguaje. " +
            "Escribe 'Java', 'Python', " +
            "'C++' o 'HTML'.",
          esMio: false
        };
      } else {
        const temasLocales =
          datosChat.filter(
            (item) =>
              item.categoria ===
                categoriaActual &&
              item.tipo === 'tecnico'
          );

        const temasMySQL =
          temasBD.filter(
            (item) =>
              normalizar(
                item.categoria
              ) ===
              normalizar(
                categoriaActual
              )
          );

        const nombres = [
          ...temasLocales.map(
            (item) => item.nombre
          ),
          ...temasMySQL.map(
            (item) => item.nombre
          )
        ];

        const sinDuplicados = [
          ...new Set(
            nombres.filter(Boolean)
          )
        ];

        respuestaBot = {
          id: Date.now() + 1,
          texto:
            sinDuplicados.length > 0
              ? `📚 Temas en ${categoriaActual.toUpperCase()}:\n\n` +
                sinDuplicados
                  .map(
                    (nombre) =>
                      `• ${nombre}`
                  )
                  .join('\n')
              : `Todavía no hay temas registrados para ${categoriaActual}.`,
          esMio: false
        };
      }

      setChat((anterior) => [
        ...anterior,
        respuestaBot
      ]);

      return;
    }

    // =================================
    // 3. BUSCAR PRIMERO EN MYSQL
    // =================================

    let temaMySQL = temasBD.find(
      (tema) => {
        const palabras =
          obtenerPalabrasClave(tema);

        const nombre = normalizar(
          tema.nombre
        );

        const coincideTexto =
          palabras.some((palabra) =>
            textoNormalizado.includes(
              palabra
            )
          ) ||
          (
            nombre &&
            textoNormalizado.includes(
              nombre
            )
          );

        const coincideCategoria =
          !categoriaActual ||
          normalizar(
            tema.categoria
          ) ===
            normalizar(
              categoriaActual
            );

        return (
          coincideTexto &&
          coincideCategoria
        );
      }
    );

    // Si no existe en la categoría,
    // intenta una búsqueda global.
    if (!temaMySQL) {
      temaMySQL = temasBD.find(
        (tema) => {
          const palabras =
            obtenerPalabrasClave(
              tema
            );

          const nombre = normalizar(
            tema.nombre
          );

          return (
            palabras.some(
              (palabra) =>
                textoNormalizado.includes(
                  palabra
                )
            ) ||
            (
              nombre &&
              textoNormalizado.includes(
                nombre
              )
            )
          );
        }
      );
    }

    if (temaMySQL) {
      respuestaBot = {
        id: Date.now() + 1,
        texto:
          temaMySQL.definicion,
        esMio: false,

        codigos:
          temaMySQL.codigo
            ? [
                {
                  titulo:
                    temaMySQL.nombre ||
                    'Ejemplo',
                  cuerpo:
                    temaMySQL.codigo,
                  explicacion:
                    temaMySQL.explicacion ||
                    ''
                }
              ]
            : null
      };

      setChat((anterior) => [
        ...anterior,
        respuestaBot
      ]);

      return;
    }

    // =================================
    // 4. BUSCAR EN CEREBRO.JS
    // =================================

    let temaLocal = null;

    if (categoriaActual) {
      temaLocal = datosChat.find(
        (item) =>
          item.categoria ===
            categoriaActual &&
          obtenerPalabrasClave(
            item
          ).some((palabra) =>
            textoNormalizado.includes(
              palabra
            )
          )
      );
    }

    if (!temaLocal) {
      temaLocal = datosChat.find(
        (item) =>
          obtenerPalabrasClave(
            item
          ).some((palabra) =>
            textoNormalizado.includes(
              palabra
            )
          )
      );
    }

    if (temaLocal) {
      respuestaBot = {
        ...temaLocal,
        id: Date.now() + 1,
        texto:
          temaLocal.definicion,
        esMio: false
      };
    }

    setChat((anterior) => [
      ...anterior,
      respuestaBot
    ]);
  };

  // =========================
  // NAVEGACIÓN
  // =========================

  if (vista === 'registro') {
    return (
      <RegistroScreen
        alRegistrar={
          manejarRegistro
        }
        volver={() =>
          setVista(
            usuario?.rol ===
              'maestro'
              ? 'admin'
              : 'login'
          )
        }
      />
    );
  }

  if (vista === 'admin') {
    return (
      <AdminPanel
        usuarios={usuarios}
        alCerrar={() =>
          setVista('chat')
        }
        alEliminar={
          eliminarUsuario
        }
        alAgregar={() =>
          setVista('registro')
        }
        abrirTemas={() =>
          setVista('temas')
        }
      />
    );
  }

  if (vista === 'temas') {
    return (
      <TemasScreen
        volver={async () => {
          await cargarTemas();
          setVista('admin');
        }}
      />
    );
  }

  if (vista === 'chat') {
    return (
      <ChatScreen
        usuario={usuario}
        chat={chat}
        mensaje={mensaje}
        setMensaje={setMensaje}
        alEnviar={manejarEnvio}
        abrirAdmin={() =>
          setVista('admin')
        }
        cerrarSesion={
          cerrarSesion
        }
      />
    );
  }

  return (
    <LoginScreen
      alIniciarSesion={
        manejarLogin
      }
      irARegistro={() =>
        setVista('registro')
      }
    />
  );
}
