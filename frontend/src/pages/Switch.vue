<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              A q-toggle in its simplest form provides a toggle between 2 values.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggle" :label="toggle.toString()"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl2" :label="toggl2.toString()"/>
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
              You can use the color prop to change the color of the toggle.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl3" label="Primary" color="primary"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl4" label="Secondary" color="secondary"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl5" label="Info" color="info"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl6" label="Negative" color="negative"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl7" label="Warning" color="warning"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl8" label="Positive" color="positive"/>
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
              Multiple q-toggle can share the same v-model by using an array. [ "John" ]
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="John" color="primary" val="John"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="Mary" color="secondary" val="Mary"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="Jane" color="info" val="Jane"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="Peter" color="negative" val="Peter"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="Paul" color="warning" val="Paul"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selection" label="George" color="positive" val="George"/>
                </q-item-label>
              </q-item-section>
            </q-item>
            <div class="q-ml-md">
              {{ selection }}
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Disabled</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              You can disable the toggle by using the disable prop.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl3" label="Primary" color="primary" disable/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl4" label="Secondary" color="secondary" disable/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl5" label="Info" color="info" disable/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl6" label="Negative" color="negative" disable/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl7" label="Warning" color="warning" disable/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl8" label="Positive" color="positive" disable/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Label slot</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Switch labels can be defined in default slot - that will allow to use HTML content.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl9" color="primary">
                    <div>
                      <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        Switch labels can be defined in label slot - that will allow to use <a href="#">HTML</a>
                        content.
                      </div>
                    </div>
                  </q-toggle>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">True and False Value</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use false-value and true-value prop to sets value for truthy and falsy state with label
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl10" color="primary" false-value="No" true-value="Yes" :label="toggl10">
                  </q-toggle>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggl11" color="primary" false-value="0" true-value="1" :label="toggl11">
                  </q-toggle>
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
              q-toggle can have different states such as default, disabled, and loading.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggle" :label="toggle.toString()"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggle" disable :label="toggle.toString()"/>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''" v-model="toggle" dense class="q-ml-md" :label="toggle.toString()"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icons</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              q-toggle can have different icons with checked-icon and unchecked-icon props.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''"
                    v-model="first"
                    icon="alarm"
                  />
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''"
                    v-model="second"
                    color="pink"
                    icon="mail"
                    label="Same Icon for each state"
                  />
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''"
                    v-model="third"
                    checked-icon="check"
                    color="green"
                    unchecked-icon="clear"
                  />
                  <q-toggle :class="$q.dark.isActive ? 'dark_text' : ''"
                    v-model="fourth"
                    checked-icon="check"
                    color="red"
                    label="Different icon for each state"
                    unchecked-icon="clear"
                  />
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
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'Switch',
  data() {
    return {
      toggle: false,
      toggl2: true,
      toggl3: false,
      toggl4: false,
      toggl5: false,
      toggl6: false,
      toggl7: false,
      toggl8: false,
      toggl9: false,
      toggl10: 'No',
      toggl11: '0',
      selection: [],
      first: true,
      second: true,
      third: false,
      fourth: true
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
