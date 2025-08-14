<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields components are used for collecting user provided information.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="val" :label="val.toString()"/>
                  <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="val2" :label="val2.toString()"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Density</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields components are used for collecting user provided information.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Compact</q-item-label>
                <q-item-label class="q-pt-sm">
                  <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" dense v-model="val3" :label="val3.toString()"/>
                  <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" dense v-model="val4" :label="val4.toString()"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Colors</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Checkboxes can be colored by using any of the builtin colors and contextual names using the color prop.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="primary" label="Primary" color="primary"/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="secondary" label="Secondary" color="secondary"/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="info" label="Info" color="info"/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="warning" label="Warning" color="warning"/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="error" label="Error" color="negative"/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" keep-color v-model="positive" label="Positive" color="positive"/>
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Model as array</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Multiple q-checkbox's can share the same v-model by using an array.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" val="John" label="John" color="primary" keep-color/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" val="Jacob" label="Jacob" color="warning" keep-color/>
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" val="Johnson" label="Johnson" color="info" keep-color/>
                  </div>
                </q-item-label>
                <q-item-label>
                  {{ selection }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icon</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use false-icon and true-icon prop to change the icon on the checkbox.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="right2"
                      label="Swipe"
                      checked-icon="swipe_left"
                      unchecked-icon="swipe_right"
                      color="green"
                      keep-color
                    />
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="left2"
                      label="I agree"
                      checked-icon="task_alt"
                      unchecked-icon="highlight_off"
                    />
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Checkbox Value</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use false-value and true-value prop to sets value for truthy and falsy state
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="customModel1"
                      color="secondary"
                      :label="customModel1"
                      true-value="1"
                      false-value="0"
                    />
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="customModel2"
                      color="secondary"
                      :label="customModel2"
                      true-value="Show"
                      false-value="Hide"
                    />
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">States</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              q-checkbox can have different states such as default, disabled, and indeterminate.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="customModel3"
                      color="secondary"
                      :label="customModel3" disable
                      true-value="On Disabled"
                      false-value="Off Disabled"
                    />
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="customModel4"
                      color="secondary"
                      :label="customModel4"
                      true-value="On Disabled" disable
                      false-value="On Disabled"
                    />
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Label</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Checkbox labels can be defined in label slot - that will allow to use HTML content.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label class="q-pt-sm">
                  <div class="q-gutter-sm">
                    <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="customModel5"
                      color="secondary"
                    >
                      <a
                        href="https://quasar.dev/vue-components/checkbox/"
                        style="text-decoration: none"
                        target="_blank"
                      >
                        Quasar
                      </a>
                      Opens in new window
                    </q-checkbox>
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: 'Checkbox',
  data() {
    return {
      val: false,
      val2: true,
      val3: true,
      val4: true,
      selection: []
    }
  },
  setup() {
    return {
      primary: ref(true),
      secondary: ref(false),
      info: ref(false),
      warning: ref(false),
      error: ref(true),
      customModel3: ref('On Disabled'),
      positive: ref(false),
      customModel4: ref('Off Disabled'),
      left2: ref(false),
      customModel5: ref(false),
      right2: ref(false),
      customModel1: ref('1'),
      customModel2: ref('Hide')
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
