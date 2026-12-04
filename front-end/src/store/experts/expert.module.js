import expertService from "@/api/expert.service";
import {
  FETCH_EXPERTS,
  FETCH_EXPERT,
  ADD_EXPERT,
  EDIT_EXPERT,
  REMOVE_EXPERT,
  SET_EXPERTS,
  SET_MESSAGE
} from "./expert.constants";

const state = {
  experts: [],
  message: ""
};

const getters = {
  getExperts: state => state.experts,
  getExpertById: state => id => state.experts.find(expert => expert._id === id),
  getMessage: state => state.message
};

const actions = {
  [FETCH_EXPERTS]: ({ commit, rootState }) => {
    return expertService.getExperts(rootState.auth.token).then(
      res => {
        commit(SET_EXPERTS, res.body);
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [FETCH_EXPERT]: ({ commit, rootState }) => {
    return expertService.getExpert(rootState.auth.token).then(
      res => {
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [ADD_EXPERT]: ({ commit, rootState }, payload) => {
    return expertService.addExpert(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O expert ${res.body.name} foi adicionado com sucesso!`
        );
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [EDIT_EXPERT]: ({ commit, rootState }, payload) => {
    return expertService.editExpert(rootState.auth.token, payload).then(
      res => {
        commit(
          SET_MESSAGE,
          `O expert ${res.body.name} foi atualizado com sucesso!`
        );
        return res;
      },
      err => {
        commit(SET_MESSAGE, err.message);
        throw err;
      }
    );
  },
  [REMOVE_EXPERT]: ({ commit, rootState }, id) => {
    return expertService.removeExpert(rootState.auth.token, id).then(
      res => {
        commit(SET_MESSAGE, "O expert foi removido com sucesso!");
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
  [SET_EXPERTS]: (state, experts) => {
    state.experts = experts;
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