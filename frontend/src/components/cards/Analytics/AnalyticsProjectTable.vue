<template>
  <q-table class="card_style no-shadow fit" bordered
           :rows="rows"
           :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
           row-key="name" v-model:selected="selected" selection="multiple" :rows-per-page-options="[0]"
  >
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td>
          <q-checkbox color="primary" v-model="props.selected"/>
        </q-td>
        <q-td key="name" :props="props">
          <q-item dense v-close-popup>
            <q-item-section avatar>
              <q-avatar v-if="props.row.logo">
                <img :src="props.row.logo" alt="">
              </q-avatar>
              <q-avatar v-else color="grey-2" text-color="deep-orange-4">
                {{ props.row.name.substring(0, 2) }}
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.name }}</q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.date }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-td>
        <q-td key="leader" :props="props">
          {{ props.row.leader }}
        </q-td>
        <q-td key="team" :props="props" style="width: 25%;">
          <div class="q-gutter-sm">
            <q-avatar
              v-for="(item,index) in props.row.team"
              :key="index"
              size="30px"
              class="overlapping "
              :style="`left: ${index * 20}px`"
            >
              <img :src="item" alt="">
            </q-avatar>
          </div>
        </q-td>
        <q-td key="status" :props="props" style="width: 25%;">
          <q-item>
            <q-item-section>
              <q-linear-progress :value="props.row.status/100" class=""/>
            </q-item-section>
            <q-item-section side>
              {{ props.row.status }} %
            </q-item-section>
          </q-item>
        </q-td>
        <q-td key="actions" :props="props">
          <q-btn flat dense>
            <q-avatar size="30px">
              <Icon icon="tabler:dots-vertical"/>
            </q-avatar>
            <q-menu>
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">Details</q-item-section>
                </q-item>
                <q-item clickable v-close-popup>
                  <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">Archive</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </q-td>
      </q-tr>
    </template>
  </q-table>
</template>

<script>
import avatar1 from '../../../assets/avatars/avatar-1.png';
import avatar2 from '../../../assets/avatars/avatar-2.png';
import avatar3 from '../../../assets/avatars/avatar-3.png';
import avatar4 from '../../../assets/avatars/avatar-4.png';
import avatar5 from '../../../assets/avatars/avatar-5.png';
import socialLabel from '../../../assets/icons/brands/social-label.png';
import sketchLabel from '../../../assets/icons/brands/sketch-label.png';
import figmaLabel from '../../../assets/icons/brands/figma-label.png';
import htmlLabel from '../../../assets/icons/brands/html-label.png';

export default {
  name: "AnalyticsProjectTable",
  data() {
    return {
      selected: [],
      columns: [
        {
          label: 'Name',
          field: 'name',
          name: 'name',
          align: 'left',
        },
        {
          label: 'Leader',
          field: 'leader',
          name: 'leader',
          align: 'left',
        },
        {
          label: 'Team',
          field: 'team',
          name: 'team',
          align: 'left',
        },
        {
          label: 'Status',
          field: 'status',
          name: 'status',
          align: 'left',
        },
        {
          label: 'Actions',
          field: 'actions',
          name: 'actions',
          sortable: false,
        },
      ],
      rows: [
        {
          "logo": "",
          "name": "SEO Optimization",
          "date": "May 10, 2021",
          "leader": "Eileen Foster",
          team: [avatar5, avatar2, avatar3, avatar4],
          "status": 38
        },
        {
          "logo": socialLabel,
          "name": "Social Media Campaign",
          "date": "January 3, 2021",
          "leader": "Owen Stewart",
          team: [avatar1, avatar2],
          "status": 45
        },
        {
          "logo": sketchLabel,
          "name": "Logo Redesign",
          "date": "August 12, 2021",
          "leader": "Keith Harrison",
          team: [avatar4, avatar2, avatar5, avatar3],
          "status": 92
        },
        {
          "logo": sketchLabel,
          "name": "iOS App Development",
          "date": "April 19, 2021",
          "leader": "Merlin Clarke",
          team: [avatar1, avatar5, avatar3, avatar2],
          "status": 56
        },
        {
          "logo": figmaLabel,
          "name": "Figma Dashboard",
          "date": "April 8, 2021",
          "leader": "Harmonica Turner",
          team: [avatar5, avatar4, avatar1],
          "status": 25
        },
        {
          logo: htmlLabel,
          "name": "Crypto Admin Interface",
          "date": "September 29, 2021",
          "leader": "Allyson Robertson",
          team: [avatar3, avatar2, avatar4, avatar5],
          "status": 36
        }
      ]

    }
  }
}
</script>

<style scoped>

.overlapping {
  border: 2px solid white;
  position: absolute;
  margin-top: -10px;
}
</style>
