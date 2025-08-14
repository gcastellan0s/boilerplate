<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="Primary" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="secondary" label="Secondary" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>

            <q-btn color="info" label="Info" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>

            <q-btn color="positive" label="Positive" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>

            <q-btn color="negative" label="Negative" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom transitions</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="Scale Transition" no-caps>
              <q-menu transition-show="scale" transition-hide="scale">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="secondary" label="Slide X Transition" no-caps>
              <q-menu transition-show="slide-right" transition-hide="slide-left">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="secondary" label="Slide Y Transition" no-caps>
              <q-menu transition-show="jump-down" transition-hide="jump-up">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>

      <!--      Location-->

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Location</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="Top Start" no-caps>
              <q-menu anchor="top start" self="top right">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="secondary" label="Bottom" no-caps>
              <q-menu anchor="bottom middle" self="top middle">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="info" label="Right" no-caps>
              <q-menu anchor="bottom end" self="bottom left">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
            <q-btn color="negative" label="End" no-caps>
              <q-menu anchor="bottom end" self="top end">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Open on hover</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="On Hover" no-caps @mouseover="hover_btn=true" @mouseout="hover_btn=false">
              <q-menu v-model="hover_btn">
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Popover</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="Menu As Popover" no-caps>
              <q-menu class="no-shadow card_style" style="max-width: 500px">
                <q-card class="card_style no-shadow" bordered>
                  <q-card-section>
                    <q-item dense class="rounded-borders">
                      <q-item-section side>
                        <q-avatar size="35px">
                          <img alt="" :src="avatar1"/>
                        </q-avatar>
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>
                          John Leider
                        </q-item-label>
                        <q-item-label>
                          Founder of Vuetify
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-card-section>
                  <q-separator/>
                  <q-card-section>
                    Gingerbread bear claw cake. Soufflé candy sesame snaps chocolate ice cream cake.
                    Dessert candy canes oat cake pudding cupcake. Bear claw sweet wafer bonbon dragée toffee.

                  </q-card-section>
                  <q-card-actions align="left">
                    <q-btn flat dense>
                      <Icon icon="tabler-heart"/>
                    </q-btn>
                    <q-btn flat dense>
                      <Icon icon="tabler-bookmark"/>
                    </q-btn>
                    <q-btn flat dense>
                      <Icon icon="tabler-thumb-down"/>
                    </q-btn>
                  </q-card-actions>
                </q-card>
              </q-menu>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Activator and tooltip</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" label="On Hover" no-caps>
              <q-menu>
                <q-list>
                  <q-item>
                    <q-item-section>Option1</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 2</q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>Option 3</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
              <q-tooltip anchor="top left" self="top right">
                I'm a Tooltip
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script>
import avatar1 from '../assets/avatars/avatar-1.png'


export default {
  name: "Menu",
  data() {
    return {
      hover_btn: false,
      avatar1
    }
  }
}
</script>
