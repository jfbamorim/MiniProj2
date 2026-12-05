import API_URL from "./config.js";

async function request(method, path, token, payload) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: payload ? JSON.stringify(payload) : undefined
  });
  if (response.ok) {
    return await response.json();
  }
  throw Error(handleResponses(response.status));
}

export const expertService = {
  getExperts: token => request("GET", "/experts", token),
  getExpert: (token, id) => request("GET", `/experts/${id}`, token),
  addExpert: (token, payload) => request("POST", "/experts", token, payload),
  editExpert: (token, payload) =>
    request("PUT", `/experts/${payload._id}`, token, payload),
  removeExpert: (token, id) => request("DELETE", `/experts/${id}`, token)
};

function handleResponses(code) {
  switch (code) {
    case 401:
      return "Não está autorizado a executar esta ação!";
    case 403:
      return "Só administradores podem gerir os experts!";
    case 404:
      return "O expert não foi encontrado!";
    case 406:
      return "Os dados enviados não são válidos!";
    default:
      return "Mensagem desconhecida";
  }
}

export default expertService;
