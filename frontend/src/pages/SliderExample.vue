<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic Slider (Primary)</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic slider with primary color.
            </div>
          </q-card-section>
          <q-card-section>
            <q-slider v-model="basicSlider" color="primary"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Disable and Readonly Slider
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider examples with disabled and readonly states.
            </div>
          </q-card-section>
          <q-card-section class="q-ma-md">
            <q-slider v-model="disabledSlider" disable/>
            <br/>
            <q-slider v-model="readonlySlider" readonly/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slider Colors</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider examples with different colors.
            </div>
          </q-card-section>
          <q-card-section class="q-ma-md">
            <q-slider v-model="negativeSlider" color="negative"/>
            <br/>
            <q-slider v-model="primarySlider" color="primary"/>
            <br/>
            <q-slider v-model="secondarySlider" color="secondary"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Thumb/Track Colors</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider examples with different thumb and track colors.
            </div>
          </q-card-section>
          <q-card-section class="q-ma-md">
            <q-slider v-model="thumbTrackSlider" thumb-color="red" track-color="blue"/>
            <q-slider v-model="thumbTrackSlider" thumb-color="red" inner-track-color="red"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slider with Step</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider with a specified step value (5).
            </div>
          </q-card-section >
          <q-card-section class="q-ma-md">
            <q-slider v-model="stepSlider" marker-labels max="20" :step="5"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slider with Min and Max
              Values
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider with minimum (10) and maximum (20) values.
            </div>
          </q-card-section>
          <q-card-section class="q-ma-md">
            <q-slider v-model="minMaxSlider" marker-labels :min="10" :max="20"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slider with Tick Marks</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider examples with tick marks and different marker labels.
            </div>
          </q-card-section>
          <q-card-section class="q-ma-md">
            <!-- Basic Slider with Tick Marks -->
            <q-slider v-model="model" marker-labels :min="0" :max="6"/>

            <!-- Slider with Custom Colors -->
            <q-slider class="q-mt-xl" v-model="model" color="deep-orange" markers :marker-labels="fnMarkerLabel"
                      :min="0" :max="6"/>

            <!-- Slider with Price Range and Labels -->
            <q-slider class="q-mt-xl" v-model="priceModel" color="green" :inner-min="3" :inner-max="6" markers
                      :marker-labels="arrayMarkerLabel" label-always :label-value="priceLabel" switch-label-side
                      switch-marker-labels-side :min="2" :max="7"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Slider with Different Sizes
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Slider with different sizes
            </div>
          </q-card-section>
          <q-card-section>
            <q-slider v-model="lgSlider" track-size="10px"
                      size="lg"/>
            <br/>
            <q-slider v-model="mdSlider" size="md" thumb-size="35px"
            />
            <br/>
            <q-slider v-model="smSlider" track-size="10px" thumb-size="35px" size="sm"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Vertical Slider</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Vertical slider example.
            </div>
          </q-card-section>
          <q-card-section class="text-center">
            <q-slider v-model="verticalSlider" vertical/>
          </q-card-section>
        </q-card>
      </div>


    </div>
  </q-page>
</template>

<script>
import {defineComponent, ref, computed} from 'vue';

export default defineComponent({
  name: 'SliderDemo',
  data() {
    return {
      basicSlider: 50,
      disabledSlider: 30,
      readonlySlider: 70,
      negativeSlider: 40,
      primarySlider: 60,
      secondarySlider: 80,
      thumbTrackSlider: 40,
      stepSlider: 40,
      minMaxSlider: 40,
      lgSlider: 40,
      mdSlider: 40,
      smSlider: 40,
      tickSlider: 20,
      verticalSlider: 10
    };
  },
  setup() {
    const model = ref(2)
    const priceModel = ref(4)

    return {
      model,
      fnMarkerLabel: val => `${10 * val}%`,
      objMarkerLabel: {0: '0°C', 3: {label: '3°C'}, 5: '5°C', 6: '6°C'},

      priceModel,
      priceLabel: computed(() => `$ ${priceModel.value}`),
      arrayMarkerLabel: [
        {value: 3, label: '$3'},
        {value: 4, label: '$4'},
        {value: 5, label: '$5'},
        {value: 6, label: '$6'}
      ]
    }
  }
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
