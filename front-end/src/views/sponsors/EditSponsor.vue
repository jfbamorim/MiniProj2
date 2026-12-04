<template>
  <section class="page-section">
    <b-container>
      <HeaderPage title="Editar Sponsor" />

      <!--FORM-->
      <b-row>
        <b-col cols="2"></b-col>
        <b-col cols="8">
          <form @submit.prevent="update">
            <div class="form-group">
              <input
                v-model="sponsor.name"
                type="text"
                class="form-control form-control-lg"
                id="txtName"
                placeholder="escreve nome"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.website"
                type="url"
                class="form-control form-control-lg"
                id="txtWebsite"
                placeholder="escreve link do website"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="sponsor.logo"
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
                v-model="sponsor.description"
              ></textarea>
            </div>
            <button type="submit" class="btn btn-outline-success btn-lg mr-2">
              <i class="fas fa-edit"></i> ATUALIZAR
            </button>
            <router-link
              :to="{ name: 'listSponsors' }"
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
import {
  EDIT_SPONSOR,
  FETCH_SPONSOR
} from "@/store/sponsors/sponsor.constants";
import HeaderPage from "@/components/HeaderPage.vue";
import router from "@/router";
import { mapGetters } from "vuex";

export default {
  name: "EditSponsor",
  components: {
    HeaderPage
  },
  data: () => {
    return {
      sponsor: {}
    };
  },
  computed: {
    ...mapGetters("sponsor", ["getSponsorById", "getMessage"])
  },
  methods: {
    update() {
      const payload = {
        ...this.sponsor,
        animals: (this.sponsor.animals || []).map(animal =>
          typeof animal === "object" ? animal._id : animal
        )
      };
      this.$store.dispatch(`sponsor/${EDIT_SPONSOR}`, payload).then(
        () => {
          this.$alert(this.getMessage, "Sponsor atualizado!", "success");
          router.push({ name: "listSponsors" });
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
    }
  },
  created() {
    const found = this.getSponsorById(this.$route.params.sponsorId);
    if (found) {
      this.sponsor = { ...found };
      return;
    }
    this.$store
      .dispatch(`sponsor/${FETCH_SPONSOR}`, this.$route.params.sponsorId)
      .then(
        res => {
          this.sponsor = { ...res.body };
        },
        err => {
          this.$alert(`${err.message}`, "Erro", "error");
        }
      );
  }
};
</script>
