<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              v-textarea in its simplest form is a multi-line text-field, useful for larger amounts of text.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-input outlined type="textarea" v-model="text" label="Default"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Auto Grow</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              When using the auto-grow prop, textarea's will automatically increase in size when the contained text
              exceeds its size.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Compact</q-item-label>
                <q-item-label>
                  <q-input outlined autogrow type="textarea" v-model="text" label="Default"/>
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
              Textarea components are used for collecting user provided information.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outlined</q-item-label>
                  <q-item-label>
                    <q-input outlined type="textarea" v-model="text" dense rows="2"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Filled</q-item-label>
                  <q-item-label>
                    <q-input filled type="textarea" v-model="text" dense rows="2"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Solo</q-item-label>
                  <q-item-label>
                    <q-input type="textarea" standout="bg-teal shadow-1 text-white" v-model="text" dense rows="2"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Plain</q-item-label>
                  <q-item-label>
                    <q-input type="textarea" borderless v-model="text" dense rows="2"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Underline</q-item-label>
                  <q-item-label>
                    <q-input type="textarea" v-model="text" dense rows="2"/>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use disabled and readonly prop to change the state of textarea.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Disabled</q-item-label>
                  <q-item-label>
                    <q-input disable type="textarea" v-model="text" dense rows="2"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Readonly</q-item-label>
                  <q-item-label>
                    <q-input readonly type="textarea" v-model="text" dense rows="2"/>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Counter</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The counter prop informs the user of a character limit for the v-textarea.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Regular</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" type="textarea"
                      :rules="[v => v.length <= 25 || 'Max 25 characters']"
                      counter
                      hint="Max 25 characters"
                      label="Limit exceeded"
                      dense
                      outlined
                    >
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Limit exceeded</q-item-label>
                  <q-item-label>
                    <q-input counter outlined type="textarea"
                             maxlength="25" hint="This field uses maxlength attribute"
                             label="Limit exceeded" v-model="text" dense/>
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
              When clearable, you can customize the clear icon with clear-icon.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Text</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" type="textarea"
                      clearable clear-icon="close"
                      dense
                      outlined
                    >
                    </q-input>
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
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Colors</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use color prop to change the input border color.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Regular</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea"
                      dense
                      outlined
                    >
                    </q-input>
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
              Use color prop to change the input border color.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Prepend</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" type="textarea" rows="2">
                      <template v-slot:before>
                        <Icon icon="tabler:map-pin"/>
                      </template>
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Prepend Inner</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" type="textarea" rows="2">
                      <template v-slot:prepend>
                        <Icon icon="tabler:map-pin"/>
                      </template>
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Append</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" type="textarea" rows="2">
                      <template v-slot:append>
                        <Icon icon="tabler:map-pin"/>
                      </template>
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Append Innter</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" type="textarea" rows="2">
                      <template v-slot:after>
                        <Icon icon="tabler:map-pin"/>
                      </template>
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Rows</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">One row</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea" rows="1"
                      dense
                      outlined
                    >
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tow row</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea" rows="2"
                      dense
                      outlined
                    >
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tree row</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea" rows="3"
                      dense
                      outlined
                    >
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Four row</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea" rows="4"
                      dense
                      outlined
                    >
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">No resize</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Textarea's have the option to remain the same size regardless of their content's size
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Text</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text" color="secondary" type="textarea" rows="2"
                      dense
                      outlined
                    >
                    </q-input>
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

export default defineComponent({
  name: 'Textarea',
  data() {
    return {
      text: '',
      time: '',
      url: '',
      tel: '',
      search: '',
      email: '',
      password: '',
      isPwd: true,
      number: 0,
      date: '2023/08/09'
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
</style>
