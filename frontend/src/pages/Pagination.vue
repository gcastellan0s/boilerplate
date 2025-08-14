<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination component is used to separate long sets of data.
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                direction-links
                unelevated
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outline</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with outline
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                direction-links
                outline
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Circle</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with outline
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                round
                unelevated
                direction-links
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outline Circle</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with outline
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                round
                direction-links
                outline
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Disable</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with outline
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                round
                direction-links
                unelevated
                disable
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                icon-first="skip_previous"
                icon-last="skip_next"
                icon-prev="fast_rewind"
                icon-next="fast_forward"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Icons</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with outline
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                max="5"
                round
                direction-links
                unelevated
                color="grey-6"
                active-design="unelevated"
                active-color="primary"
                icon-first="skip_previous"
                icon-last="skip_next"
                icon-prev="fast_rewind"
                icon-next="fast_forward"
                active-text-color="white"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Length</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              pagination with max-pages
            </div>
          </q-card-section>
          <q-card-section class="flex row items-center text-center">
            <div class="col-12">
              <q-pagination
                v-model="basic"
                color="purple"
                :max="10"
                :max-pages="6"
                boundary-numbers
              />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Color</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use active-color prop for create different color pagination.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-pagination
              v-model="basic"
              max="5"
              direction-links
              unelevated
              color="grey-6"
              active-design="unelevated"
              active-color="primary"
              active-text-color="white"
            />
            <q-pagination
              v-model="basic"
              max="5"
              direction-links
              unelevated
              color="grey-6"
              active-design="unelevated"
              active-color="deep-orange"
              active-text-color="white"
            />
            <q-pagination
              v-model="basic"
              max="5"
              direction-links
              unelevated
              color="grey-6"
              active-design="unelevated"
              active-color="positive"
              active-text-color="white"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Size</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use size prop to sets the height and width of the component. Default unit is px. Can also use the following predefined sizes:
              sm xs md lg xl
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-pagination
              v-model="basic"
              max="5"
              round
              unelevated
              direction-links
              color="grey-6"
              active-design="unelevated"
              active-color="primary"
              active-text-color="white"
              size="sm"
            />
            <q-pagination
              v-model="basic"
              max="5"
              round
              unelevated
              direction-links
              color="grey-6"
              active-design="unelevated"
              active-color="primary"
              active-text-color="white"
              size="md"
            />
            <q-pagination
              v-model="basic"
              max="5"
              round
              unelevated
              direction-links
              color="grey-6"
              active-design="unelevated"
              active-color="primary"
              active-text-color="white"
              size="lg"
            />

          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "Pagination",
  data() {
    return {
      basic: 1
    }
  }
}
</script>
