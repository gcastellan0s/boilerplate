<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Select fields components are used for collecting user provided information from a list of options.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-select outlined :options="selectOptions" v-model="text"/>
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
              You can use <span class="text-purple-5">dense</span> prop to reduce the field height and lower max
              height of list items.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Compact</q-item-label>
                <q-item-label>
                  <q-select outlined :options="selectOptions" v-model="text" dense/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Variant</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">filled, outlined, solo, underlined</span> and <span class="text-purple-5">plain</span>
              options to change appearance of select.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select :options="selectOptions" outlined v-model="text" dense label="Outlined"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-select :options="selectOptions" filled v-model="text" dense label="Filled"/>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select standout="bg-teal shadow-1 text-white" :options="selectOptions" v-model="text"
                              dense label="Solo"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select :options="selectOptions" borderless v-model="text" dense label="Plain"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select :options="selectOptions" v-model="text" dense label="Underline"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom text and value</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              You can specify the specific properties within your items array that correspond to the title and value
              fields. In this example we also use the return-object prop which will return the entire object of the
              selected item on selection.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Select</q-item-label>
                  <q-item-label>
                    <q-select option-value="abbr" option-label="state" :options="customTextValOptions"
                              v-model="textWithVal" dense outlined/>
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                    {{ textWithVal.state }}, {{ textWithVal.abbr }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icons</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use a custom <span class="text-purple-5">before</span> or <span class="text-purple-5">after</span>
              slot.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Select</q-item-label>
                  <q-item-label>
                    <q-select outlined dense v-model="text" :options="stateOptions">
                      <template v-slot:before>
                        <Icon icon="tabler:map"/>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Select</q-item-label>
                  <q-item-label>
                    <q-select outlined dense v-model="text" :options="stateOptions">
                      <template v-slot:after>
                        <Icon icon="tabler:map"/>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Chips</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">use-chips</span> prop to make selected option as chip.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Chips</q-item-label>
                  <q-item-label>
                    <q-select :options="selectOptions" use-chips multiple color="primary" outlined v-model="textChip"
                              dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Menu Props</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">transition-show and transition-hide</span> prop to customize menu props.

              <q-select :options="selectOptions" menu-props="auto" v-model="text" transition-show="jump-down"
                        transition-hide="jump-up" dense outlined/>

            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>

                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Multiple</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">multiple</span> prop to select multiple option.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Select</q-item-label>
                  <q-item-label>
                    <q-select :options="stateOptions" multiple color="primary" outlined v-model="textMultiple" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Selection slot</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The <span class="text-purple-5">selected</span> slot can be used to customize the way selected values are
              shown in the input.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Select Item</q-item-label>
                  <q-item-label>
                    <q-select
                      outlined
                      multiple
                      v-model="selectionModel"
                      :options="selectionOptions"
                      option-label="name"
                      stack-label
                      dense
                    >
                      <template v-slot:selected>
                        <q-chip
                          v-for="item in selectionModel"
                          v-if="selectionModel"
                          dense
                          square
                          color="deep-purple-1"
                          text-color="primary"
                          class="q-my-none q-pa-xs q-ml-xs q-mr-none"
                        >
                          <q-avatar size="xs" style="border-radius: 50px" color="primary" text-color="white">
                            <q-img alt="" :src="item.avatar"/>
                          </q-avatar>
                          {{ item.name }}
                        </q-chip>
                        <q-badge v-else>*none*</q-badge>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import avatar1 from '../assets/avatars/avatar-1.png'
import avatar2 from '../assets/avatars/avatar-2.png'
import avatar3 from '../assets/avatars/avatar-3.png'
import avatar4 from '../assets/avatars/avatar-4.png'
import avatar5 from '../assets/avatars/avatar-5.png'

export default defineComponent({
  name: 'Select',
  data() {
    return {
      text: '',
      textWithVal: {state: 'Florida', abbr: 'FL'},
      textMultiple: 'Alabama',
      selectOptions: ['Foo', 'Bar', 'Fizz', 'Buzz'],
      textChip: ['Foo', 'Bar', 'Fizz', 'Buzz'],
      selectionModel: [{
        name: 'Sandra Adams',
        avatar: avatar1,
      }],
      selectionOptions: [
        {
          name: 'Sandra Adams',
          avatar: avatar1,
        },
        {
          name: 'Ali Connors',
          avatar: avatar2,
        },
        {
          name: 'Trevor Hansen',
          avatar: avatar3,
        },
        {
          name: 'Tucker Smith',
          avatar: avatar4,
        },
        {
          name: 'Britta Holt',
          avatar: avatar5,
        },
      ],
      customTextValOptions: [
        {state: 'Florida', abbr: 'FL'},
        {state: 'Georgia', abbr: 'GA'},
        {state: 'Nebraska', abbr: 'NE'},
        {state: 'California', abbr: 'CA'},
        {state: 'New York', abbr: 'NY'},
      ],
      stateOptions: [
        'Alabama',
        'Alaska',
        'American Samoa',
        'Arizona',
        'Arkansas',
        'California',
        'Colorado',
        'Connecticut',
        'Delaware',
        'District of Columbia',
        'Federated States of Micronesia',
        'Florida',
        'Georgia',
        'Guam',
      ]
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
