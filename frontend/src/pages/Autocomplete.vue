<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              This component offers simple and flexible type-ahead functionality. This is useful when
              searching large sets of data or even dynamically fetching information from an API.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-select
                    outlined
                    v-model="text"
                    use-input
                    input-debounce="0"
                    :options="selectOptions"
                    @filter="filterFn"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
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
              You can use <span class="text-purple-5">dense</span> attribute to adjusts vertical spacing within the
              component.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Compact</q-item-label>
                <q-item-label>
                  <q-select
                    outlined
                    dense
                    v-model="text"
                    use-input
                    input-debounce="0"
                    :options="selectOptions"
                    @filter="filterFn"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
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
                    <q-select
                      standout="bg-teal shadow-1 text-white"
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      :options="selectOptions"
                      @filter="filterFn"
                      label="solo"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-select
                    outlined
                    dense
                    v-model="text"
                    use-input
                    input-debounce="0"
                    :options="selectOptions"
                    @filter="filterFn"
                    label="outlined"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      :options="selectOptions"
                      @filter="filterFn"
                      label="underlined"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select
                      filled
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      :options="selectOptions"
                      @filter="filterFn"
                      label="filled"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
                      </template>
                    </q-select>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-select
                      borderless
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      :options="selectOptions"
                      @filter="filterFn"
                      label="plain"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Multiple</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">multiple</span> attribute to select multiple. Accepts array for value
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">States</q-item-label>
                  <q-item-label>
                    <q-select use-input
                              input-debounce="0"
                              multiple
                              color="primary"
                              outlined
                              :options="selectOptions"
                              @filter="filterFn"
                              v-model="textMultiple"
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Clearable</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">clearable</span> attribute to add input clear functionality.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">States</q-item-label>
                  <q-item-label>
                    <q-select use-input
                              input-debounce="0"
                              multiple
                              clearable
                              color="primary"
                              outlined
                              :options="selectOptions"
                              @filter="filterFn"
                              v-model="textMultiple"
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Chips</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">use-chips</span> attribute to make selected option as chip.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">States</q-item-label>
                  <q-item-label>
                    <q-select :options="selectOptions"
                              use-chips
                              multiple
                              color="primary"
                              outlined
                              input-debounce="0"
                              use-input
                              v-model="textChip"
                              @filter="filterFn"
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom-Filter</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The <span class="text-purple-5">filter</span> option can be used to filter each individual item with
              custom logic.In example we will
              filter state based on their name and abbreviations
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">States</q-item-label>
                  <q-item-label>
                    <q-select
                      outlined
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      option-value="abbr"
                      option-label="name"
                      :options="stateOptions"
                      @filter="filterFnCustom"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slot</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              With the power of slots, you can customize the visual output of the select. In this example we add a
              profile picture for both the chips and list items using their props.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Select</q-item-label>
                  <q-item-label>
                    <q-select
                      outlined
                      multiple
                      use-input
                      option-label="name"
                      v-model="selectionModel"
                      :options="selectionOptions"
                      stack-label
                      dense
                      @filter="filterFnSlot"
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
                            <q-img :src="item.avatar" alt=""/>
                          </q-avatar>
                          {{ item.name }}
                        </q-chip>
                        <q-badge v-else>*none*</q-badge>
                      </template>
                      <template v-slot:option="scope">
                        <q-item :key="scope.opt.name" v-bind="scope.itemProps">
                          <q-item-section side>
                            <q-avatar>
                              <img alt="" :src="scope.opt.avatar">
                            </q-avatar>
                          </q-item-section>

                          <q-item-section>
                            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                              {{ scope.opt.name }}
                              <div class="text-grey-6 text-caption">{{ scope.opt.group }}</div>
                            </q-item-label>
                          </q-item-section>
                        </q-item>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Async items</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Sometimes you need to load data externally based upon a search query.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label>
                  <q-select
                    dense
                    v-model="text"
                    use-input
                    :loading="isOptionLoading"
                    input-debounce="1"
                    :options="selectOptions"
                    @filter="filterFnAjax"
                    label="What state are you from?"
                  >
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State Selector</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Using a combination of v-autocomplete slots and transitions, you can create a stylish toggle able
              autocomplete field such as below state selector.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">State -
                    {{ isEditEnabled ? 'Editable' : 'Readonly' }}
                  </q-item-label>
                  <q-item-label>
                    <q-select
                      outlined
                      dense
                      v-model="text"
                      use-input
                      input-debounce="0"
                      :options="selectOptions"
                      @filter="filterFn"
                      :hint="'Click the icon to ' + (isEditEnabled? 'save':'edit')"
                      :readonly="!isEditEnabled"
                      :disable="!isEditEnabled"
                    >
                      <template v-slot:no-option>
                        <q-item>
                          <q-item-section class="text-grey">
                            No results
                          </q-item-section>
                        </q-item>
                      </template>
                      <template v-slot:before>
                        <Icon icon="tabler:building"/>
                      </template>
                      <template v-slot:after>
                        <Icon @click="isEditEnabled=!isEditEnabled" v-if="!isEditEnabled" icon="tabler:edit-circle"
                              class="cursor-pointer text-info"/>
                        <Icon @click="isEditEnabled=!isEditEnabled" v-if="isEditEnabled" icon="tabler:checks"
                              class="cursor-pointer text-positive"/>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Validation</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use <span class="text-purple-5">rules</span> prop to validate autocomplete. Accepts a mixed array of types
              function, boolean and string.
              Functions pass an input value as an argument and must return either true / false or a string containing an
              error message.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label>
                  <q-select use-input
                            hide-bottom-space
                            input-debounce="0"
                            multiple
                            color="primary"
                            outlined
                            :rules="[val => (!!val && val.length !== 0) || 'Select at least one option.']"
                            :options="selectOptions"
                            @filter="filterFn"
                            v-model="textMultipleRule"
                            dense>
                    <template v-slot:no-option>
                      <q-item>
                        <q-item-section class="text-grey">
                          No results
                        </q-item-section>
                      </q-item>
                    </template>
                  </q-select>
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
import avatar1 from '../assets/avatars/avatar-1.png'
import avatar2 from '../assets/avatars/avatar-2.png'
import avatar3 from '../assets/avatars/avatar-3.png'
import avatar4 from '../assets/avatars/avatar-4.png'
import avatar5 from '../assets/avatars/avatar-5.png'
import avatar6 from '../assets/avatars/avatar-6.png'
import avatar7 from '../assets/avatars/avatar-7.png'
import avatar8 from '../assets/avatars/avatar-8.png'

const items = ['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']
const states = [
  {name: 'Florida', abbr: 'FL', id: 1},
  {name: 'Georgia', abbr: 'GA', id: 2},
  {name: 'Nebraska', abbr: 'NE', id: 3},
  {name: 'California', abbr: 'CA', id: 4},
  {name: 'New York', abbr: 'NY', id: 5},
]
const peopleOptions = [
  {name: 'Sandra Adams', group: 'Group 1', avatar: avatar1},
  {name: 'Ali Connors', group: 'Group 1', avatar: avatar2},
  {name: 'Trevor Hansen', group: 'Group 1', avatar: avatar3},
  {name: 'Tucker Smith', group: 'Group 1', avatar: avatar4},
  {name: 'Britta Holt', group: 'Group 2', avatar: avatar5},
  {name: 'Jane Smith ', group: 'Group 2', avatar: avatar6},
  {name: 'John Smith', group: 'Group 2', avatar: avatar7},
  {name: 'Sandra Williams', group: 'Group 2', avatar: avatar8},
]
export default defineComponent({
  name: 'Autocomplete',
  data() {
    return {
      isEditEnabled: ref(false),
      isOptionLoading: ref(false),
      text: ref(null),
      textMultiple: ref([]),
      selectOptions: ref(items),
      textChip: ref([]),
      textMultipleRule: ref(["California"]),
      selectionModel: ref([{
        name: 'Sandra Adams',
        avatar: avatar1,
      }, {
        name: 'Britta Holt',
        avatar: avatar5,
      }]),
      selectionOptions: ref(peopleOptions),
      stateOptions: ref(states)
    }
  },
  methods: {
    filterFn(val, update) {
      let self = this;
      if (val === '') {
        update(() => {
          self.selectOptions = items;
        })
        return
      }

      update(() => {
        const needle = val.toLowerCase()
        self.selectOptions = items.filter(v => v.toLowerCase().indexOf(needle) > -1)
      })
    },
    filterFnAjax(val, update) {
      let self = this;
      if (val === '') {
        update(() => {
          self.selectOptions = items;
        })
        return
      }

      update(() => {
        self.isOptionLoading = true;
        // Here send your ajax call and update options.
        setTimeout(() => {
          const needle = val.toLowerCase()
          self.selectOptions = items.filter(v => v.toLowerCase().indexOf(needle) > -1)
          self.isOptionLoading = false;
        }, 500)
      })
    },
    filterFnCustom(val, update) {
      let self = this;
      if (val === '') {
        update(() => {
          self.stateOptions = states;
        })
        return
      }

      update(() => {
        const needle = val.toLowerCase()
        self.stateOptions = states.filter(v => (v["name"].toLowerCase().indexOf(needle) > -1 || v["abbr"].toLowerCase().indexOf(needle) > -1))
      })
    },
    filterFnSlot(val, update) {
      let self = this;
      if (val === '') {
        update(() => {
          self.selectionOptions = peopleOptions;
        })
        return
      }

      update(() => {
        const needle = val.toLowerCase()
        self.selectionOptions = peopleOptions.filter(v => v.name.toLowerCase().indexOf(needle) > -1)
      })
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
