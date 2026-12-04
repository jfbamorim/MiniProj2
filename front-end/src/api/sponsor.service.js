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

export const sponsorService = {
  getSponsors: token => request("GET", "/sponsors", token),
  getSponsor: (token, id) => request("GET", `/sponsors/${id}`, token),
  addSponsor: (token, payload) => request("POST", "/sponsors", token, payload),
  editSponsor: (token, payload) =>
    request("PUT", `/sponsors/${payload._id}`, token, payload),
  removeSponsor: (token, id) => request("DELETE", `/sponsors/${id}`, token)
};

function handleResponses(code) {
  switch (code) {
    case 401:
      return "Não está autorizado a executar esta ação!";
    case 403:
      return "Só administradores podem gerir os sponsors!";
    case 404:
      return "O sponsor não foi encontrado!";
      case 406:
      return "Os dados enviados não são válidos!";
    default:
      return "Mensagem desconhecida";
  }
}

export default sponsorService;
