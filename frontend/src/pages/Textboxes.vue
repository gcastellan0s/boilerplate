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
                  <q-input outlined v-model="text" label="Outlined"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Density</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields components are used for collecting user provided information.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Compact</q-item-label>
                <q-item-label>
                  <q-input outlined v-model="text" dense/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Variant</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields components are used for collecting user provided information.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outlined</q-item-label>
                  <q-item-label>
                    <q-input outlined v-model="text" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Filled</q-item-label>
                  <q-item-label>
                    <q-input filled v-model="text" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Solo</q-item-label>
                  <q-item-label>
                    <q-input standout="bg-teal shadow-1 text-white" v-model="text" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Plain</q-item-label>
                  <q-item-label>
                    <q-input borderless v-model="text" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Underline</q-item-label>
                  <q-item-label>
                    <q-input v-model="text" dense/>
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
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields can be disabled or readonly.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Disabled</q-item-label>
                  <q-item-label>
                    <q-input disable v-model="text" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Readonly</q-item-label>
                  <q-item-label>
                    <q-input readonly v-model="text" dense/>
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
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Counter</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text fields can be disabled or readonly.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Regular</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text"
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
                    <q-input counter outlined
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
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Clearable</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              When clearable, you can customize the clear icon with clear-icon.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Regular</q-item-label>
                  <q-item-label>
                    <q-input
                      v-model="text"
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
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Colors</div>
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
                      v-model="text" color="secondary"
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
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icons</div>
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
                    <q-input outlined dense v-model="text">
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
                    <q-input outlined dense v-model="text">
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
                    <q-input outlined dense v-model="text">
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
                    <q-input outlined dense v-model="text">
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
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Prefixes and suffixes</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The prefix and suffix properties allows you to prepend and append inline non-modifiable text next to the
              text field.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Amount</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" prefix="$">
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Weight</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" suffix="lbs">
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Email</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" suffix="@gmail.com">
                    </q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text':'text-grey-8'">Label Text</q-item-label>
                  <q-item-label>
                    <q-input outlined dense v-model="text" suffix="PST">
                      <template v-slot:append>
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
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Label Slot</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text field label can be defined in label slot - that will allow to use HTML content.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-input outlined dense v-model="text" label-slot>
                      <template v-slot:label>
                        <span class="text-weight-bold text-deep-orange">You</span>
                        can customize the
                        <Icon icon="tabler:input-search"/>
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
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password input</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Using the HTML input type password can be used with an appended icon and callback to control the
              visibility.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-input outlined dense v-model="password" type="password" hint="Password"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label>
                    <q-input v-model="password" outlined dense :type="isPwd ? 'password' : 'text'"
                             hint="Password with toggle">
                      <template v-slot:append>
                        <q-icon
                          :name="isPwd ? 'visibility_off' : 'visibility'"
                          class="cursor-pointer"
                          @click="isPwd = !isPwd"
                        />
                      </template>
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
  name: 'Textbox',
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
