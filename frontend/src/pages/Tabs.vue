<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section class="q-pa-none">
            <q-tabs
              v-model="tab"
              dense
              class="text-grey"
              active-color="primary"
              indicator-color="primary"
              align="left" no-caps
            >
              <q-tab name="tab1" label="Tab One"/>
              <q-tab name="tab2" label="Tab Two"/>
              <q-tab name="tab3" label="Tab Three"/>
            </q-tabs>

            <q-separator/>

            <q-tab-panels v-model="tab" animated class="card_style overflow-hidden">
              <q-tab-panel name="tab1" :class="$q.dark.isActive ? 'dark_text' : ''">
                Candy canes donut chupa chups candy canes lemon drops oat cake wafer. Cotton candy candy canes marzipan
                carrot cake. Sesame snaps lemon drops candy marzipan donut brownie tootsie roll. Icing croissant bonbon
                biscuit gummi bears. Pudding candy canes sugar plum cookie chocolate cake powder croissant.
              </q-tab-panel>

              <q-tab-panel name="tab2" :class="$q.dark.isActive ? 'dark_text' : ''">
                Candy canes donut chupa chups candy canes lemon drops oat cake wafer. Cotton candy candy canes marzipan
                carrot cake. Sesame snaps lemon drops candy marzipan donut brownie tootsie roll. Icing croissant bonbon
                biscuit gummi bears. Pudding candy canes sugar plum cookie chocolate cake powder croissant.
              </q-tab-panel>

              <q-tab-panel name="tab3" :class="$q.dark.isActive ? 'dark_text' : ''">
                Candy canes donut chupa chups candy canes lemon drops oat cake wafer. Cotton candy candy canes marzipan
                carrot cake. Sesame snaps lemon drops candy marzipan donut brownie tootsie roll. Icing croissant bonbon
                biscuit gummi bears. Pudding candy canes sugar plum cookie chocolate cake powder croissant.
              </q-tab-panel>
            </q-tab-panels>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Stacked</div>
            <div class="text-caption">
              Tabs with icons and labels on the left side.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none">
            <q-tabs
              v-model="tab2"
              dense
              class="text-grey"
              active-color="primary"
              indicator-color="primary"
              align="left" no-caps
            >
              <q-tab name="Recent" label="Recent" icon="phone"/>
              <q-tab name="Favorite" label="Favorite" icon="favorite"/>
              <q-tab name="Nearby" label="Nearby" icon="person"/>
            </q-tabs>

            <q-separator/>

            <q-tab-panels v-model="tab2" animated class="card_style overflow-hidden">
              <q-tab-panel name="Recent" :class="$q.dark.isActive ? 'dark_text' : ''">
                Biscuit cheesecake gingerbread oat cake tiramisu. Marzipan tiramisu jelly-o muffin biscuit jelly cake
                pie. Chocolate cookie candy croissant brownie cupcake powder cheesecake. Biscuit sesame snaps biscuit
                topping tiramisu croissant.
              </q-tab-panel>

              <q-tab-panel name="Favorite" :class="$q.dark.isActive ? 'dark_text' : ''">
                Biscuit cheesecake gingerbread oat cake tiramisu. Marzipan tiramisu jelly-o muffin biscuit jelly cake
                pie. Chocolate cookie candy croissant brownie cupcake powder cheesecake. Biscuit sesame snaps biscuit
                topping tiramisu croissant.
              </q-tab-panel>

              <q-tab-panel name="Nearby" :class="$q.dark.isActive ? 'dark_text' : ''">
                Biscuit cheesecake gingerbread oat cake tiramisu. Marzipan tiramisu jelly-o muffin biscuit jelly cake
                pie. Chocolate cookie candy croissant brownie cupcake powder cheesecake. Biscuit sesame snaps biscuit
                topping tiramisu croissant.
              </q-tab-panel>
            </q-tab-panels>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Vertical</div>
            <div class="text-caption">
              Vertical tabs with icons and labels on the left side.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none">
            <q-splitter
              v-model="splitterModel"
              style="height: 250px"
            >

              <template v-slot:before>
                <q-tabs
                  v-model="tab3"
                  dense inline-label

                  vertical
                  class="text-grey"
                  active-color="primary"
                  indicator-color="primary"
                  align="left" no-caps
                >
                  <q-tab name="Option1" label="Option 1" icon="person"/>
                  <q-tab name="Option2" label="Option 2" icon="lock"/>
                  <q-tab name="Option3" label="Option 3" icon="wifi_tethering"/>
                </q-tabs>
              </template>

              <template v-slot:after>
                <q-tab-panels
                  v-model="tab3"
                  animated
                  swipeable
                  vertical
                  transition-prev="jump-up"
                  transition-next="jump-up"
                >
                  <q-tab-panel name="Option1" :class="$q.dark.isActive ? 'dark_text' : ''">
                    <p>Sed aliquam ultrices mauris. Donec posuere vulputate arcu. Morbi ac felis. Etiam feugiat lorem
                      non metus. Sed a libero.
                    </p>
                    <p>Phasellus dolor. Fusce neque. Fusce fermentum odio nec arcu. Pellentesque libero tortor,
                      tincidunt et, tincidunt eget.
                    </p>
                  </q-tab-panel>

                  <q-tab-panel name="Option2" :class="$q.dark.isActive ? 'dark_text' : ''">
                    <p>Morbi nec metus. Suspendisse faucibus, nunc et pellentesque egestas, lacus ante convallis tellus,
                      vitae iaculis lacus elit id tortor. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam
                      libero.
                    </p>
                  </q-tab-panel>

                  <q-tab-panel name="Option3" :class="$q.dark.isActive ? 'dark_text' : ''">
                    <p>Fusce a quam. Phasellus nec sem in justo pellentesque facilisis. Nam eget dui. Proin viverra,
                      ligula sit amet ultrices semper.

                    </p>
                  </q-tab-panel>
                </q-tab-panels>
              </template>
            </q-splitter>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Alignment</div>
            <div class="text-caption">
              Alignment of tabs can be changed to left, center or right.
            </div>
          </q-card-section>
          <div class="q-gutter-md">
            <q-tabs
              v-model="tab4"
              dense
              align="left"
              class="bg-primary text-white shadow-2"
              :breakpoint="0" no-caps
            >
              <q-tab name="Home" label="Home"/>
              <q-tab name="Service" label="Service"/>
              <q-tab name="Account" label="Account"/>
            </q-tabs>
            <q-tabs
              v-model="tab4"
              dense
              align="center"
              class="bg-primary text-white shadow-2"
              :breakpoint="0" no-caps
            >
              <q-tab name="Home" label="Home"/>
              <q-tab name="Service" label="Service"/>
              <q-tab name="Account" label="Account"/>
            </q-tabs>
            <q-tabs
              v-model="tab4"
              dense
              align="justify"
              class="bg-primary text-white shadow-2"
              :breakpoint="0" no-caps
            >
              <q-tab name="Home" label="Home"/>
              <q-tab name="Service" label="Service"/>
              <q-tab name="Account" label="Account"/>
            </q-tabs>
            <q-tabs
              v-model="tab4"
              dense
              align="right"
              class="bg-primary text-white shadow-2"
              :breakpoint="0" no-caps
            >
              <q-tab name="Home" label="Home"/>
              <q-tab name="Service" label="Service"/>
              <q-tab name="Account" label="Account"/>
            </q-tabs>


          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Pagination</div>
            <div class="text-caption">
              Pagination can be enabled by setting the breakpoint property.
            </div>
          </q-card-section>
          <div class="q-gutter-md">
            <q-tabs
              v-model="tab5"
              dense
              align="left"
              class="bg-primary text-white shadow-2"
              :breakpoint="0" no-caps
            >
              <q-tab v-for="n in 10" :name="'item'+n" :label="'Item '+ n"/>
            </q-tabs>
            <q-tab-panels v-model="tab5" animated class="card_style overflow-hidden">
              <q-tab-panel v-for="n in 10" :name="'item'+n" :class="$q.dark.isActive ? 'dark_text' : ''">
                hortbread chocolate bar marshmallow bear claw tiramisu chocolate cookie wafer.
              </q-tab-panel>
            </q-tab-panels>

          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tab Notifications</div>
            <div class="text-caption">
              Badges can be used to show notifications on tabs.
            </div>
          </q-card-section>
          <div class="q-gutter-y-md" style="max-width: 600px">
            <q-tabs
              v-model="tab6"
              class="bg-primary text-white shadow-2"
            >
              <q-tab name="mails" icon="mail" label="Mails">
                <q-badge color="red" floating>2</q-badge>
              </q-tab>
              <q-tab name="alarms" icon="alarm" label="Alarms">
                <q-badge color="red" floating>10+</q-badge>
              </q-tab>
              <q-tab alert name="movies" icon="movie" label="Movies"/>
            </q-tabs>

            <q-tabs
              v-model="tab"
              class="bg-purple text-white shadow-2"
            >
              <q-tab alert="yellow" alert-icon="warning" name="mails" label="Mails"/>
              <q-tab alert alert-icon="event" label="Alarms" name="alarms"/>
              <q-tab alert="orange" alert-icon="announcement" name="movies" label="Movies"/>
            </q-tabs>

            <q-tabs
              v-model="tab6"
              class="bg-yellow text-dark"
            >
              <q-tab name="mails" icon="mail" label="Mails">
                <q-badge color="primary" text-color="white" floating>2</q-badge>
              </q-tab>
              <q-tab name="alarms" icon="alarm" label="Alarms">
                <q-badge color="purple" text-color="white" floating>10+</q-badge>
              </q-tab>
              <q-tab alert name="movies" icon="movie" label="Movies"/>
            </q-tabs>

            <q-tabs
              v-model="tab6"
              :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-3'"
            >
              <q-tab alert="red" name="mails" icon="mail" label="Mails"/>
              <q-tab alert="purple" name="alarms" icon="alarm" label="Alarms"/>
              <q-tab alert="orange" name="movies" icon="movie" label="Movies"/>
            </q-tabs>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">With Dropdown</div>
            <div class="text-caption">
              Badges can be used to show notifications on tabs.
            </div>
          </q-card-section>
          <div class="q-gutter-y-md" style="max-width: 600px">
            <q-tabs
              v-model="tab7"
              inline-label
              class="bg-teal text-white shadow-2"
            >
              <q-tab name="mails" label="Mails"/>
              <q-tab name="alarms" label="Alarms"/>
              <q-btn-dropdown auto-close stretch flat label="More...">
                <q-list>
                  <q-item clickable @click="tab7 = 'movies'">
                    <q-item-section>Movies</q-item-section>
                  </q-item>

                  <q-item clickable @click="tab7 = 'photos'">
                    <q-item-section>Photos</q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </q-tabs>

            <q-tabs
              v-model="tab7"
              inline-label
              class="bg-yellow text-dark shadow-2"
            >
              <q-tab name="mails" label="Mails" icon="mail"/>
              <q-tab name="alarms" label="Alarms" icon="alarm"/>
              <q-btn-dropdown auto-close stretch flat icon="more" label="More...">
                <q-list>
                  <q-item clickable @click="tab7 = 'movies'">
                    <q-item-section>Movies</q-item-section>
                  </q-item>

                  <q-item clickable @click="tab7 = 'photos'">
                    <q-item-section>Photos</q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </q-tabs>

            <q-tabs
              v-model="tab7"
              class="bg-primary text-white shadow-2"
            >
              <q-tab name="mails" label="Mails" icon="mail"/>
              <q-tab name="alarms" label="Alarms" icon="alarm"/>
              <q-btn-dropdown auto-close stretch flat>
                <template v-slot:label>
                  <div>
                    <div class="row justify-around items-center no-wrap">
                      <q-icon name="more"/>
                    </div>
                    <div class="row items-center no-wrap">
                      More...
                    </div>
                  </div>
                </template>

                <q-list>
                  <q-item clickable @click="tab7 = 'movies'">
                    <q-item-section>Movies</q-item-section>
                  </q-item>

                  <q-item clickable @click="tab7 = 'photos'">
                    <q-item-section>Photos</q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </q-tabs>

            <q-tabs
              v-model="tab7"
              inline-label
              :breakpoint="0"
              align="justify"
              class="bg-purple text-white shadow-2"
            >
              <q-tab name="mails" label="Mails"/>
              <q-tab name="alarms" label="Alarms"/>
              <q-tab v-if="$q.screen.gt.sm" name="movies" label="Movies"/>
              <q-tab v-if="$q.screen.gt.sm" name="photos" label="Photos"/>
              <q-btn-dropdown v-if="$q.screen.lt.md" auto-close stretch flat label="More...">
                <q-list>
                  <q-item clickable @click="tab7 = 'movies'">
                    <q-item-section>Movies</q-item-section>
                  </q-item>

                  <q-item clickable @click="tab7 = 'photos'">
                    <q-item-section>Photos</q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </q-tabs>
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "Tabs",
  data() {
    return {
      tab: 'tab1',
      tab2: 'Recent',
      tab5: 'item1',
      tab3: 'Option1',
      tab4: 'Home',
      tab6: 'mails',
      tab7: 'mails',
      splitterModel: 20
    }
  }
}
</script>
