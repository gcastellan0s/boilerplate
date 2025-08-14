<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
              Basic expansion item with header and content.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border
                                :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}"
                                :label="`Item ${i}`" :duration="100"
              >
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                    labore
                    et
                    dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Dense</div>
            <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
              Dense expansion item with header and content.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border dense
                                :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}"
                                :label="`Dense ${i}`" :duration="100"
              >
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                    labore
                    et
                    dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Accordion</div>
            <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
              Accordion is a feature that allows you to open only one expansion item at a time.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border
                                :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}" group="group"
                                :label="`Accordion ${i}`" :duration="100"
              >
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Sweet roll ice cream chocolate bar. Ice cream croissant sugar plum I love cupcake gingerbread
                    liquorice cake. Bonbon tart caramels marshmallow chocolate cake icing icing danish pie.
                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Popout</div>
            <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
              Popup is a feature that allows you to pop out the content of the expansion item.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border
                                group="group"
                                :label="`Popout ${i}`" :duration="100" popup
              >
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Cupcake ipsum dolor sit amet. Candy canes cheesecake chocolate bar I love I love jujubes gummi bears
                    ice cream. Cheesecake tiramisu toffee cheesecake sugar plum candy canes bonbon candy.

                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Content Inset and Icons</div>
            <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Content Inset is a feature that allows you to inset the content of the expansion item. This is useful
              when
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border
                                group="group" :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}"
                                icon="perm_identity"
                                :label="`Content Inset ${i}`" :duration="100" :content-inset-level="i">
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Cupcake ipsum dolor sit amet. Candy canes cheesecake chocolate bar I love I love jujubes gummi bears
                    ice cream. Cheesecake tiramisu toffee cheesecake sugar plum candy canes bonbon candy.

                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <!--      https://quasar.dev/vue-components/expansion-item/#example&#45;&#45;header-slot examples-->
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Header Slot</div>
            <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Header slot is a feature that allows you to customize the header of the expansion item.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mb-md">
            <q-item v-for="i in 4"
                    :key="i" dense>
              <q-expansion-item  :header-class="$q.dark.isActive ? 'dark_text' : ''" class="q-my-xs overflow-hidden card_style full-width" border
                                group="group" :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}"
                                :label="`Header Slot ${i}`" :duration="100">
                <template v-slot:header>
                  <q-item-section avatar>
                    <q-avatar>
                      <img alt="" :src="`https://cdn.quasar.dev/img/avatar${i + 1}.jpg`">
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>
                      Header Slot
                    </q-item-label>
                    <q-item-label caption :class="$q.dark.isActive ?'dark_text':''">
                      Caption goes here
                    </q-item-label>
                  </q-item-section>
                </template>
                <q-card class="card_style">
                  <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                    Cupcake ipsum dolor sit amet. Candy canes cheesecake chocolate bar I love I love jujubes gummi bears
                    ice cream. Cheesecake tiramisu toffee cheesecake sugar plum candy canes bonbon candy.
                  </q-card-section>
                </q-card>
              </q-expansion-item>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>

export default {
  name: "ExpansionPanel",
  data() {
    return {}
  },
}
</script>

<style scoped>
.overlapping {
  border: 2px solid white;
  position: absolute;
}
</style>
