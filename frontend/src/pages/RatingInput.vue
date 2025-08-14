<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <!-- Basic -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic Rating</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic Rating without density.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="basicRating" max="5" size="md" outline/>
          </q-card-section>
        </q-card>
      </div>

      <!-- With Dense -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Dense Rating</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Rating with density applied.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="denseRating" max="5" dense size="md"/>
          </q-card-section>
        </q-card>
      </div>

      <!-- Colored Ratings -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Colored Ratings</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Ratings with different colors.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="primaryRating" max="5" color="primary" size="md"/>
            <br/>
            <q-rating v-model="secondaryRating" max="5" color="secondary" size="md"/>
            <br/>
            <q-rating v-model="negativeRating" max="5" color="negative" size="md"/>
            <br/>
            <q-rating v-model="positiveRating" max="5" color="positive" size="md"/>
            <br/>
            <q-rating v-model="infoRating" max="5" color="info" size="md"/>
            <br/>
          </q-card-section>
        </q-card>
      </div>

      <!-- Different Sizes -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Different Size Ratings</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Ratings with different sizes.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="smallRating" max="5" size="sm"/>
            <br/>
            <q-rating v-model="defaultRating" max="5" size="md"/>
            <br/>
            <q-rating v-model="largeRating" max="5" size="lg"/>
            <br/>
          </q-card-section>
        </q-card>
      </div>
      <!-- Readonly Rating -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Readonly Rating</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Readonly Rating with a predefined value.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="readonlyRating" max="5"
                      size="md" readonly/>
          </q-card-section>
        </q-card>
      </div>

      <!-- Hover with Deep Orange -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Hover with Deep Orange</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Rating with hover effect and deep orange color.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating v-model="hoverRating" max="5" color="deep-orange"
                      size="md" hover/>
          </q-card-section>
        </q-card>
      </div>

      <!-- Incremented Rating -->
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Incremented Rating</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Rating that can be incremented using buttons.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating
              v-model="incrementedRating"
              max="5"
              increment
              color="green"
              size="md"
              icon="star_border"
              icon-selected="star" no-dimming

              icon-half="star_half"
            />
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icons</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Rating that can be incremented using buttons.
            </div>
          </q-card-section>
          <q-card-section>
            <q-rating
              v-model="ratingModel"
              :max="4"
              size="3.5em"
              color="green-5"
              :icon="icons"
            />
          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue';

export default defineComponent({
  name: 'QRatingsDemo',
  data() {
    return {
      basicRating: 2,
      denseRating: 2,
      primaryRating: 3,
      secondaryRating: 5,
      negativeRating: 2,
      positiveRating: 4,
      infoRating: 2,
      smallRating: 4,
      defaultRating: 4,
      largeRating: 2,
      ratingModel: 3,
      readonlyRating: 4,
      incrementedRating: 3.5,
      hoverRating: 2,
      icons: [
        'sentiment_very_dissatisfied',
        'sentiment_dissatisfied',
        'sentiment_satisfied',
        'sentiment_very_satisfied'
      ]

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
