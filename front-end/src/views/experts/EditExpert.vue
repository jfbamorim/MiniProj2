<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Expert" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="expert.name"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="expert.email"
                type="email"
                class="form-control form-control-lg"
                id="txtEmail"
                placeholder="escreve email"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="expert.specialty"
                type="text"
                class="form-control form-control-lg"
                id="txtSpecialty"
                placeholder="escreve especialidade"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="expert.photo"
                type="url"
                class="form-control form-control-lg"
                id="txtPhoto"
                placeholder="escreve link para foto"
              />
            </div>
            <div class="form-group">
              <textarea
                id="txtBio"
                class="form-control form-control-lg"
                placeholder="escreve biografia"
                cols="30"
                rows="10"
                v-model="expert.bio"
              ></textarea>
            </div>
            <fieldset class="form-group">
              <legend>Animais abrangidos</legend>
              <div
                v-for="animal of getAnimals"
                :key="animal._id"
                class="form-check"
              >
                <input
                  v-model="expert.animals"
                  :value="animal._id"
                  type="checkbox"
                  class="form-check-input"
                  :id="`chkExpertAnimal${animal._id}`"
                />
                <label
                  class="form-check-label"
                  :for="`chkExpertAnimal${animal._id}`"
                  >{{ animal.name }}</label
                >
              </div>
            </fieldset>
            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-edit"></i> ATUALIZAR
            </button>
            <router-link
              :to="{ name: 'listExperts' }"
              tag="button"
              class="btn btn-outline-danger btn-lg"
            >
              <i class="fas fa-window-close"></i> CANCELAR
            </router-link>
          </form>
        </b-col>
        <b-col cols="2"></b-col>
      </b-row>
    </b-container>
  </section>
</template>

<script>
import { EDIT_EXPERT, FETCH_EXPERT } from "@/store/experts/expert.constants";
import { FETCH_ANIMALS } from "@/store/animals/animal.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditExpert",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      expert: {}
    };
  },
  computed: {
    ...mapGetters("expert", ["getExpertById", "getMessage"]),
    ...mapGetters("animal", ["getAnimals"])
  },
  methods: {
    normalizeAnimals(expert) {
      return {
        ...expert,
        animals: (expert.animals || []).map(animal =>
          typeof animal === "object" ? animal._id : animal
        )
      };
    },
    update() {
      this.$store.dispatch(`expert/${EDIT_EXPERT}`, this.expert).then(
        () => {
          this.$alert(this.getMessage, "Expert atualizado!", "success");
          router.push({ name: "listExperts" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    this.$store.dispatch(`animal/${FETCH_ANIMALS}`);
    const found = this.getExpertById(this.$route.params.expertId);
    if (found) {
      this.expert = this.normalizeAnimals(found);
      return;
    }
    this.$store
      .dispatch(`expert/${FETCH_EXPERT}`, this.$route.params.expertId)
      .then(
        res => {
          this.expert = this.normalizeAnimals(res.body);
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
  }
};
</script>
