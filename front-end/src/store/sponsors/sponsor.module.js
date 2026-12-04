import sponsorService from "@/api/sponsor.service";
import {
  FETCH_SPONSORS,
  FETCH_SPONSOR,
  ADD_SPONSOR,
  EDIT_SPONSOR,
  REMOVE_SPONSOR,
  SET_SPONSORS,
  SET_MESSAGE
} from "./sponsor.constants";

const state = {
  sponsors: [],
  message: ""
};

const getters = {
  getSponsors: state => state.sponsors,
  getSponsorById: state => id =>
    state.sponsors.find(sponsor => sponsor._id === id),
  getMessage: state => state.message
};

const actions = {
  [FETCH_SPONSORS]: ({ commit, rootState }) => {
    return sponsorService.getSponsors(rootState.auth.token).then(
      res => {
        commit(SET_SPONSORS, res.body);
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [FETCH_SPONSOR]: ({ commit, rootState }, id) => {
    return sponsorService.getSponsor(rootState.auth.token, id).then(
      res => {
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [ADD_SPONSOR]: ({ commit, rootState }, payload) => {
    return sponsorService.addSponsor(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O sponsor ${res.body.name} foi adicionado com sucesso!`
        );
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [EDIT_SPONSOR]: ({ commit, rootState }, payload) => {
    return sponsorService.editSponsor(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O sponsor ${res.body.name} foi atualizado com sucesso!`
        );
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [REMOVE_SPONSOR]: ({ commit, rootState }, id) => {
    return sponsorService.removeSponsor(rootState.auth.token, id).then(
      res => {
        commit(SET_MESSAGE, "O sponsor foi removido com sucesso!");
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  }
};

export const mutations = {
  [SET_SPONSORS]: (state, sponsors) => {
    state.sponsors = sponsors;
  },
  [SET_MESSAGE]: (state, message) => {
    state.message = message;
  }
};

export default {
  namespaced: true,
  state,
  getters,
  actions,
  mutations
};
