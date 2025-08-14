<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow fit card_style" bordered>
          <q-card-section>
            <div class="title text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Basic</div>
          </q-card-section>
          <q-table
            :rows="rows"
            :columns="columns"
            row-key="name" :table-class="$q.dark.isActive ? 'dark_text' : ''"
          />
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow fit card_style" bordered>
          <q-card-section>
            <div class="title text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Dense</div>
          </q-card-section>
          <q-table dense
                   :rows="rows"
                   :columns="columns"
                   row-key="name" :table-class="$q.dark.isActive ? 'dark_text' : ''"
          />
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow fit card_style" bordered>
          <q-card-section>
            <div class="title text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Height</div>
          </q-card-section>
          <q-table class="my-sticky-header-table2"
                   :rows="rows"
                   :columns="columns" :table-class="$q.dark.isActive ? 'dark_text' : ''"
                   row-key="name"
          />
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow fit card_style" bordered>
          <q-card-section>
            <div class="title text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Fixed Header</div>
          </q-card-section>
          <q-table class="my-sticky-header-table"
                   :rows="rows"
                   :columns="columns"
                   row-key="name"
          />
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import {Icon} from "@iconify/vue/dist/iconify";

export default defineComponent({
  name: 'SimpleTable',
  components: {
    Icon
  },
  data() {
    return {
      columns: [
        {
          name: 'name',
          required: true,
          label: 'Dessert (100g serving)',
          align: 'left',
          field: row => row.name,
          format: val => `${val}`,
          sortable: true
        },
        {name: 'calories', align: 'center', label: 'Calories', field: 'calories', sortable: true},
        {name: 'fat', label: 'Fat (g)', field: 'fat', sortable: true},
        {name: 'carbs', label: 'Carbs (g)', field: 'carbs'},
        {name: 'protein', label: 'Protein (g)', field: 'protein'},
        {name: 'sodium', label: 'Sodium (mg)', field: 'sodium'},
        {
          name: 'calcium',
          label: 'Calcium (%)',
          field: 'calcium',
          sortable: true,
          sort: (a, b) => parseInt(a, 10) - parseInt(b, 10)
        },
        {
          name: 'iron',
          label: 'Iron (%)',
          field: 'iron',
          sortable: true,
          sort: (a, b) => parseInt(a, 10) - parseInt(b, 10)
        }
      ],
      rows: [
        {
          name: 'Frozen Yogurt',
          calories: 159,
          fat: 6.0,
          carbs: 24,
          protein: 4.0,
          sodium: 87,
          calcium: '14%',
          iron: '1%'
        },
        {
          name: 'Ice cream sandwich',
          calories: 237,
          fat: 9.0,
          carbs: 37,
          protein: 4.3,
          sodium: 129,
          calcium: '8%',
          iron: '1%'
        },
        {
          name: 'Eclair',
          calories: 262,
          fat: 16.0,
          carbs: 23,
          protein: 6.0,
          sodium: 337,
          calcium: '6%',
          iron: '7%'
        },
        {
          name: 'Cupcake',
          calories: 305,
          fat: 3.7,
          carbs: 67,
          protein: 4.3,
          sodium: 413,
          calcium: '3%',
          iron: '8%'
        },
        {
          name: 'Gingerbread',
          calories: 356,
          fat: 16.0,
          carbs: 49,
          protein: 3.9,
          sodium: 327,
          calcium: '7%',
          iron: '16%'
        },
        {
          name: 'Jelly bean',
          calories: 375,
          fat: 0.0,
          carbs: 94,
          protein: 0.0,
          sodium: 50,
          calcium: '0%',
          iron: '0%'
        },
        {
          name: 'Lollipop',
          calories: 392,
          fat: 0.2,
          carbs: 98,
          protein: 0,
          sodium: 38,
          calcium: '0%',
          iron: '2%'
        },
        {
          name: 'Honeycomb',
          calories: 408,
          fat: 3.2,
          carbs: 87,
          protein: 6.5,
          sodium: 562,
          calcium: '0%',
          iron: '45%'
        },
        {
          name: 'Donut',
          calories: 452,
          fat: 25.0,
          carbs: 51,
          protein: 4.9,
          sodium: 326,
          calcium: '2%',
          iron: '22%'
        },
        {
          name: 'KitKat',
          calories: 518,
          fat: 26.0,
          carbs: 65,
          protein: 7,
          sodium: 54,
          calcium: '12%',
          iron: '6%'
        }
      ]

    }
  }
})
</script>

<style>

.title {
  line-height: 1.25rem;
}
.my-sticky-header-table {
  /* height or max-height is important */
  height: 310px;
}



.my-sticky-header-table2 {
  /* height or max-height is important */
  height: 310px;
}


.my-sticky-header-table .q-table__top,
.my-sticky-header-table .q-table__bottom,
.my-sticky-header-table thead tr:first-child th {
  /* bg color is important for th; just specify one */
  background-color: #00b4ff;
}

.my-sticky-header-table thead tr th {
  position: sticky;
  z-index: 1;
}

.my-sticky-header-table thead tr:first-child th {
  top: 0;
}

/* this is when the loading indicator appears */
.my-sticky-header-table.q-table--loading thead tr:last-child th {
  /* height of all previous header rows */
  top: 48px;
}

/* prevent scrolling behind sticky top row on focus */
.my-sticky-header-table tbody {
  /* height of all previous header rows */
  scroll-margin-top: 48px;
}

</style>
