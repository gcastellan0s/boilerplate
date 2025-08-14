<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Color</div>
            <div class="text-caption">
              You can use color prop to change the color of the circular progress.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-lg q-ml-md">
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="primary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="secondary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="info"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="deep-orange-2"
              track-color="grey-3"
              class="q-ma-md"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Indeterminate state</div>
            <div class="text-caption">
              You can use indeterminate prop to show the circular progress in indeterminate state.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-lg q-ml-md">
            <q-circular-progress
              indeterminate
              size="50px"
              :thickness="0.22"
              color="primary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              indeterminate
              size="50px"
              :thickness="0.22"
              color="secondary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              indeterminate
              size="50px"
              :thickness="0.22"
              color="info"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              indeterminate
              size="50px"
              :thickness="0.22"
              color="deep-orange-2"
              track-color="grey-3"
              class="q-ma-md"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Size</div>
            <div class="text-caption">
              You can use size prop to change the size of the circular progress.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-lg q-ml-md">
            <q-circular-progress
              :value="value"
              size="30px"
              :thickness="0.22"
              color="primary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="40px"
              :thickness="0.22"
              color="secondary"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="info"
              track-color="grey-3"
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="60px"
              :thickness="0.22"
              color="deep-orange-2"
              track-color="grey-3"
              class="q-ma-md"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Show Value</div>
            <div class="text-caption">
              You can use show-value prop to show the value of the circular progress.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-lg q-ml-md">
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="primary"
              track-color="grey-3"
              show-value
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="secondary"
              track-color="grey-3"
              show-value
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="info"
              track-color="grey-3"
              show-value
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="deep-orange-2"
              track-color="grey-3"
              show-value
              class="q-ma-md"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Rounded Arc of Progress</div>
            <div class="text-caption">
              You can use rounded prop to show the rounded arc of progress.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-lg q-ml-md">
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="primary"
              track-color="grey-3"
              rounded
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="secondary"
              track-color="grey-3"
              rounded
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="info"
              track-color="grey-3"
              rounded
              class="q-ma-md"
            />
            <q-circular-progress
              :value="value"
              size="50px"
              :thickness="0.22"
              color="deep-orange-2"
              track-color="grey-3"
              rounded
              class="q-ma-md"
            />
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "ProgressCircular",
  data() {
    return {
      value: 61
    }
  }
}
</script>
