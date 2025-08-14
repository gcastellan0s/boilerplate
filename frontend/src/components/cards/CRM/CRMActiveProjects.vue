<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Active Project</div>
          </q-item-label>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="subtitle">Average 72% Completed</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="project in activeProjects"
          :key="project.name"
        >
          <q-item-section side>
            <q-avatar
              size="24"
            >
              <img :src="project.projectImage" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ project.name }}
            </q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ project.subtitle }}
            </q-item-label>
          </q-item-section>
          <q-item-section class="q-pl-lg q-pt-md">
            <span
              class="font-weight-medium">
              <span class="font-weight-bold q-mr-md">
                <q-linear-progress size="7px" :value="project.percentage/100" rounded :color="project.color"
                                   class="q-mt-sm"/>
              </span>
            </span>
          </q-item-section>
          <q-item-section side>
            <span
              class="font-weight-medium">
              <span class="font-weight-medium text-subtitle1"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">{{ project.percentage }}%</span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import bootstrapLogo from '../../../assets/icons/brands/bootstrap-logo.png'
import figmaLogo from '../../../assets/icons/brands/figma-logo.png'
import laravelLogo from '../../../assets/icons/brands/laravel-logo.png'
import reactLogo from '../../../assets/icons/brands/react-logo.png'
import sketchLogo from '../../../assets/icons/brands/sketch-logo.png'
import vuejsLogo from '../../../assets/icons/brands/vuejs-logo.png'


export default {
  name: "CRMActiveProjects",
  data() {
    return {
      activeProjects: [
        {
          projectImage: laravelLogo,
          "name": "E-commerce",
          "color": "red-8",
          "subtitle": "Laravel Framework",
          "percentage": 63,
          "spinnerColor": "positive"
        },
        {
          projectImage: figmaLogo,
          "name": "Mobile App",
          "color": "primary",
          "subtitle": "Figma UI Kit",
          "percentage": 78,
          "spinnerColor": "positive"
        },
        {
          projectImage: vuejsLogo,
          "name": "Calendar App",
          "color": "green",
          "subtitle": "Vue.js Framework",
          "percentage": 95,
          "spinnerColor": "negative"
        },
        {
          projectImage: reactLogo,
          "name": "Admin Dashboard",
          "color": "info",
          "subtitle": "React Framework",
          "percentage": 42,
          "spinnerColor": "positive"
        },
        {
          projectImage: bootstrapLogo,
          "name": "Corporate Website",
          "color": "primary",
          "subtitle": "Bootstrap Framework",
          "percentage": 26,
          "spinnerColor": "negative"
        },
        {
          projectImage: sketchLogo,
          "name": "Website Redesign",
          "color": "orange",
          "subtitle": "Sketch Design",
          "percentage": 31,
          "spinnerColor": "positive"
        }
      ]

    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
