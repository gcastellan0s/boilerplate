<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic Radio</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The q-radio component is a simple radio button.
            </div>
          </q-card-section>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 1" val="option1"/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 2" val="option2" class="q-ml-md"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Colored Radio</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Radios can be colored by using the color prop.
            </div>
          </q-card-section>
          <q-card-section class="">
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Primary" color="primary" val="primary" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Secondary" color="secondary" class="q-ml-sm" val="secondary" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Negative" color="negative" class="q-ml-sm" val="negative" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Positive" color="positive" class="q-ml-sm" val="positive" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Info" color="info" class="q-ml-sm" val="info" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="coloredRadio" label="Warning" color="warning" class="q-ml-sm" val="warning" dense/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Density</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The q-radio component is a simple radio button.
            </div>
          </q-card-section>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 1" val="option1" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 2" val="option2" dense class="q-ml-md"/>
          </q-card-section>
          <q-separator/>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 1" val="option1" dense/>
            <br/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 2" val="option2" dense class="q-mt-md"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Inline</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The q-radio component is a simple radio button.
            </div>
          </q-card-section>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 1" val="option1" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 2" val="option2" dense class="q-ml-md"/>
          </q-card-section>
          <q-separator/>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 1" val="option1" dense/>
            <br/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="selectedRadio" label="Option 2" val="option2" dense class="q-mt-md"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icon</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              You can use unchecked-icon and checked-icon
            </div>
          </q-card-section>
          <q-card-section class="">
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="shape" checked-icon="notifications" unchecked-icon="notification_important"
                     val="radio1" label="Radio 1" dense/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="shape" checked-icon="notifications" class="q-ml-sm"
                     unchecked-icon="notification_important"
                     val="radio2" label="Radio 2" dense/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Radio Button with Label Slot
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Radio button with a label slot containing HTML content.
            </div>
          </q-card-section>
          <q-card-section>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="radioValue" val="google" dense>
              <div>
                Of course it's <span class="text-primary">Google</span>
              </div>
            </q-radio>
            <br/>
            <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="radioValue" val="duckduckgo" dense class="q-mt-sm">
              <div>
                Definitely <span class="text-positive"> Duckduckgo </span>
              </div>
            </q-radio>
          </q-card-section>
        </q-card>
      </div>
      <!-- Add more sections for inline, density, label slot, icon, and validation here -->
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue';

export default defineComponent({
  name: 'RadioDemo',
  data() {
    return {
      selectedRadio: '',
      coloredRadio: '',
      shape: '',
      radioValue: '',
    };
  },
});
</script>

<style>
.subtitle {
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}
</style>
