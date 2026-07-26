const API_URL = 'http://localhost:3000';

const procesarRespuesta = async (respuesta) => {
  let datos;

  try {
    datos = await respuesta.json();
  } catch {
    datos = {};
  }

  if (!respuesta.ok) {
    throw new Error(
      datos.error || `Error del servidor: ${respuesta.status}`
    );
  }

  return datos;
};

export const iniciarSesionAPI = async (matricula, password) => {
  const respuesta = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      matricula,
      password
    })
  });

  return procesarRespuesta(respuesta);
};

export const obtenerUsuariosAPI = async () => {
  const respuesta = await fetch(`${API_URL}/usuarios`);
  return procesarRespuesta(respuesta);
};

export const registrarUsuarioAPI = async (usuario) => {
  const respuesta = await fetch(`${API_URL}/usuarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(usuario)
  });

  return procesarRespuesta(respuesta);
};

// =========================
// TEMAS
// =========================

export const obtenerTemasAPI = async () => {
  const respuesta = await fetch(`${API_URL}/temas`);
  return procesarRespuesta(respuesta);
};

export const registrarTemaAPI = async (tema) => {
  const respuesta = await fetch(`${API_URL}/temas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(tema)
  });

  return procesarRespuesta(respuesta);
};

export const eliminarTemaAPI = async (id) => {
  const respuesta = await fetch(`${API_URL}/temas/${id}`, {
    method: 'DELETE'
  });

  return procesarRespuesta(respuesta);
};

export { API_URL };

