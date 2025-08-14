<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12" v-if="card_1">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Cards Actions

              <q-btn :icon="expanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
                     @click="expanded = !expanded" class="float-right" flat dense></q-btn>
              <q-btn icon="close"
                     @click="card_1 = !card_1" class="float-right" flat dense></q-btn>
              <q-btn icon="refresh"
                     @click="showTextLoading" class="float-right" flat dense></q-btn>
            </div>
          </q-card-section>
          <q-slide-transition>
            <q-card-section v-show="expanded">
              <q-markup-table class="no-shadow no-border">
                <thead>
                <tr>
                  <th class="text-left" scope="col" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">ACTION</th>
                  <th class="text-left" scope="col" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">ICON</th>
                  <th class="text-left" scope="col" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">DETAILS</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="data in tableData" :key="data.icon">
                  <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ data.action }}</td>
                  <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <Icon :icon="data.icon" size="20"/>
                  </td>
                  <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ data.details }}</td>
                </tr>
                </tbody>
              </q-markup-table>

            </q-card-section>
          </q-slide-transition>
          <q-inner-loading
            :showing="visible"
            label="Please wait..."
            label-class="text-teal"
            label-style="font-size: 1.1em"
          />
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Collapsible


              <q-btn :icon="expanded2 ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
                     @click="expanded2 = !expanded2" class="float-right" flat dense></q-btn>
            </div>
          </q-card-section>
          <q-slide-transition>
            <q-card-section v-show="expanded2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              You can specifically add collapsible action using actionCollapse prop

              Click on icon to see it in action
            </q-card-section>
          </q-slide-transition>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Refresh Content


              <q-btn icon="refresh"
                     @click="showTextLoading" class="float-right" flat dense></q-btn>
            </div>
          </q-card-section>
          <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            You can specifically add collapsible action using actionCollapse prop

            Click on icon to see it in action
          </q-card-section>

          <q-inner-loading
            :showing="visible"
            label="Please wait..."
            label-class="text-teal"
            label-style="font-size: 1.1em"
          />
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12" v-if="card_2">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Remove Card

              <q-btn icon="close"
                     @click="card_2 = !card_2" class="float-right" flat dense></q-btn>
            </div>
          </q-card-section>
          <q-card-section v-show="card_2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            You can specifically add collapsible action using actionCollapse prop

            Click on icon to see it in action
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12" v-if="card_3">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-gutter-sm">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Cards Actions

              <q-btn :icon="expanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
                     @click="expanded = !expanded" class="float-right" flat dense></q-btn>
              <q-btn icon="close"
                     @click="card_3= !card_3" class="float-right" flat dense></q-btn>
              <q-btn icon="refresh"
                     @click="showTextLoading" class="float-right" flat dense></q-btn>

              <q-btn :text-color="'primary'" flat color="primary" label="3 Updates" dense padding="xs sm"
                     class="float-right card_style no-shadow" :class="'bg-light-blue-1'"
                     no-caps></q-btn>
            </div>
          </q-card-section>
          <q-slide-transition>
            <q-card-section v-show="expanded" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              app-card-actions also provides before-actions and after-actions slot

              You can find more details in our documentation

            </q-card-section>
          </q-slide-transition>
          <q-inner-loading
            :showing="visible"
            label="Please wait..."
            label-class="text-teal"
            label-style="font-size: 1.1em"
          />
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "CardActions",
  data() {
    return {
      expanded: true,
      expanded2: true,
      card_1: true,
      card_2: true,
      card_3: true,
      visible: false,
      showSimulatedReturnData: false,
      tableData: [
        {
          action: 'Collapse',
          icon: 'tabler-chevron-up',
          details: 'Collapse card content using collapse action.',
        },
        {
          action: 'Refresh Content',
          icon: 'tabler-refresh',
          details: 'Refresh your card content using refresh action.',
        },
        {
          action: 'Remove Card',
          icon: 'tabler-x',
          details: 'Remove card from page using remove card action',
        },
      ]

    }
  },
  methods: {
    showTextLoading() {
      this.visible = true;
      this.showSimulatedReturnData = false;

      setTimeout(() => {
        this.visible = false;
        this.showSimulatedReturnData = true;
      }, 3000);
    }
  }
}
</script>
