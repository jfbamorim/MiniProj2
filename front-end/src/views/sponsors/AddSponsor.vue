<template>
  <!-- Portfolio Section -->
  <section class="page-section">
    <b-container>
      <HeaderPage title="Adicionar Sponsor" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col>
          <form @submit.prevent="add">
            <div class="form-group">
              <input
                v-model="name"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="website"
                type="url"
                class="form-control form-control-lg"
                id="txtWebsite"
                placeholder="escreve link do website"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="logo"
                type="url"
                class="form-control form-control-lg"
                id="txtLogo"
                placeholder="escreve link para logo"
              />
            </div>
            <div class="form-group">
              <textarea
                id="txtDescription"
                class="form-control form-control-lg"
                placeholder="escreve descrição"
                cols="30"
                rows="10"
                v-model="description"
              ></textarea>
            </div>
            <fieldset class="form-group">
              <legend>Animais patrocinados</legend>
              <div
                v-for="animal of getAnimals"
                :key="animal._id"
                class="form-check"
              >
                <input
                  v-model="animals"
                  :value="animal._id"
                  type="checkbox"
                  class="form-check-input"
                  :id="`chkSponsorAnimal${animal._id}`"
                />
                <label
                  class="form-check-label"
                  :for="`chkSponsorAnimal${animal._id}`"
                  >{{ animal.name }}</label
                >
              </div>
            </fieldset>
            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-plus-square"></i> ADICIONAR
            </button>
            <router-link
              :to="{ name: 'listSponsors' }"
              tag="button"
              class="btn btn-outline-danger btn-lg"
              ><i class="fas fa-window-close"></i> CANCELAR</router-link
            >
          </form>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { ADD_SPONSOR } from "@/store/sponsors/sponsor.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "AddSponsor",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      name: "",
      website: "",
      logo: "",
      description: "",
      animals: []
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    add() {
      this.$store.dispatch(`sponsor/${ADD_SPONSOR}`, this.$data).then(
        () => {
          this.$alert(this.getMessage, "Sponsor adicionado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
  }
};
</script>
