<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The color prop is used to change the background color of the button.

            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="white" text-color="black" label="Standard" no-caps/>
            <q-btn color="primary" label="Primary" no-caps/>
            <q-btn color="secondary" label="Secondary" no-caps/>
            <q-btn color="amber" glossy label="Amber" no-caps/>
            <q-btn color="brown-5" label="Brown 5" no-caps/>
            <q-btn color="deep-orange" glossy label="Deep Orange" no-caps/>
            <q-btn color="purple" label="Purple" no-caps/>
            <q-btn color="black" label="Black" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The outline prop is used to change the background color of the button.

            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn outline color="white" text-color="black" label="Standard" no-caps/>
            <q-btn outline color="primary" label="Primary" no-caps/>
            <q-btn outline color="secondary" label="Secondary" no-caps/>
            <q-btn outline color="brown-5" label="Brown 5" no-caps/>
            <q-btn outline color="purple" label="Purple" no-caps/>
            <q-btn outline color="black" label="Black" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The flat prop is used to change the background color of the button.
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn flat color="white" text-color="black" label="Standard" no-caps/>
            <q-btn flat color="primary" label="Primary" no-caps/>
            <q-btn flat color="secondary" label="Secondary" no-caps/>
            <q-btn flat color="brown-5" label="Brown 5" no-caps/>
            <q-btn flat color="purple" label="Purple" no-caps/>
            <q-btn flat color="black" label="Black" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Round With Icons
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn round color="primary" icon="shopping_cart"/>
            <q-btn round color="secondary" icon="navigation"/>
            <q-btn round color="amber" glossy text-color="black" icon="layers_clear"/>
            <q-btn round color="brown-5" icon="directions"/>
            <q-btn round color="deep-orange" icon="edit_location"/>
            <q-btn round color="purple" glossy icon="local_grocery_store"/>
            <q-btn round color="black" icon="my_location"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Square With Icons
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn square color="primary" icon="shopping_cart"/>
            <q-btn square color="secondary" icon="navigation"/>
            <q-btn square color="amber" glossy text-color="black" icon="layers_clear"/>
            <q-btn square color="brown-5" icon="directions"/>
            <q-btn square color="deep-orange" icon="edit_location"/>
            <q-btn square color="purple" glossy icon="local_grocery_store"/>
            <q-btn square color="black" icon="my_location"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Disable
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" disable label="Disabled"/>
            <q-btn round color="primary" disable icon="card_giftcard"/>
            <q-btn flat color="primary" disable label="Disabled"/>
            <q-btn flat round color="primary" disable icon="card_giftcard"/>
            <q-btn outline color="primary" disable label="Disabled"/>
            <q-btn outline round color="primary" disable icon="card_giftcard"/>
            <q-btn push color="primary" disable label="Disabled"/>
            <q-btn push round color="primary" disable icon="card_giftcard"/>
            <q-btn class="glossy" color="primary" disable label="Disabled"/>
            <q-btn class="glossy" round color="primary" disable icon="card_giftcard"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Loading
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn
              :loading="progress[0].loading"
              :percentage="progress[0].percentage"
              color="primary"
              @click="startComputing(0)"
              style="width: 150px"
            >
              Compute PI
              <template v-slot:loading>
                <q-spinner-gears class="on-left"/>
                Computing...
              </template>
            </q-btn>

            <q-btn
              :loading="progress[1].loading"
              :percentage="progress[1].percentage"
              round
              color="secondary"
              @click="startComputing(1)"
              icon="cloud_upload"
            />

            <q-btn
              :loading="progress[2].loading"
              :percentage="progress[2].percentage"
              dark-percentage
              unelevated
              color="orange"
              text-color="grey-9"
              @click="startComputing(2)"
              icon="cloud_upload"
              style="width: 100px"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Design
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn flat color="primary" label="Flat"/>
            <q-btn flat rounded color="primary" label="Flat Rounded"/>
            <q-btn flat round color="primary" icon="card_giftcard"/>
            <br>
            <q-btn outline color="primary" label="Outline"/>
            <q-btn outline rounded color="primary" label="Outline Rounded"/>
            <q-btn outline round color="primary" icon="card_giftcard"/>
            <br>
            <q-btn push color="primary" label="Push"/>
            <q-btn push color="primary" round icon="card_giftcard"/>
            <q-btn push color="white" text-color="primary" label="Push"/>
            <q-btn push color="white" text-color="primary" round icon="card_giftcard"/>
            <br>
            <q-btn unelevated color="primary" label="Unelevated"/>
            <q-btn unelevated rounded color="primary" label="Unelevated Rounded"/>
            <q-btn unelevated round color="primary" icon="card_giftcard"/>
            <br>
            <q-btn no-caps color="primary" label="No caps"/>
            <br>
            <q-btn class="glossy" color="teal" label="Glossy"/>
            <q-btn class="glossy" rounded color="deep-orange" label="Glossy Rounded"/>
            <q-btn class="glossy" round color="primary" icon="card_giftcard"/>
            <q-btn class="glossy" round color="secondary" icon="local_florist"/>
            <q-btn class="glossy" round color="deep-orange" icon="local_activity"/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Round Sizes
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn
              v-for="size in sizes" :key="`btn_size_sq_${size}`" no-caps
              color="primary"
              :size="size"
              :label="`Size ${size}`"
            />
            <br>
            <q-btn
              v-for="size in sizes" :key="`btn_size_rd_${size}`"
              rounded
              color="primary"
              :size="size" no-caps
              :label="`Size ${size}`"
            />
            <br>
            <q-btn
              v-for="(size, i) in sizes" :key="`btn_size_round_${size}`"
              round
              color="primary" no-caps
              :size="size"
              :icon="icons[i]"
            />

            <br>

            <q-btn
              v-for="size in sizes" :key="`btn_size_dense_sq_${size}`"
              dense no-caps
              color="primary"
              :size="size"
              :label="`Size ${size}`"
            />
            <br>
            <q-btn
              v-for="size in sizes" :key="`btn_size_dense_rd_${size}`"
              rounded
              dense no-caps
              color="primary"
              :size="size"
              :label="`Size ${size}`"
            />
            <br>
            <q-btn
              v-for="(size, i) in sizes" :key="`btn_size_dense_round_${size}`"
              round no-caps
              dense
              color="primary"
              :size="size"
              :icon="icons[i]"
            />

            <br>

            <q-btn
              size="10px"
              color="black"
              label="Text height: 10px"
            />
            <q-btn
              size="22px"
              class="q-px-xl q-py-xs"
              color="purple"
              label="Custom" no-caps
            />
            <q-btn
              size="35px"
              round
              color="teal"
              icon="map"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Button Group
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn-group push>
              <q-btn push label="First" icon="timeline"/>
              <q-btn push label="Second" icon="visibility"/>
              <q-btn push label="Third" icon="update"/>
            </q-btn-group>

            <q-btn-group push>
              <q-btn color="yellow" glossy text-color="black" push label="First" icon="verified_user"/>
              <q-btn color="amber" glossy text-color="black" push label="Second"/>
              <q-btn color="orange" glossy text-color="black" push label="Third"/>
            </q-btn-group>

            <q-btn-group outline>
              <q-btn outline color="brown" label="First"/>
              <q-btn outline color="brown" label="Second" icon-right="watch_later"/>
              <q-btn outline color="brown" label="Third"/>
            </q-btn-group>

            <q-btn-group>
              <q-btn color="secondary" glossy label="First"/>
              <q-btn color="secondary" glossy label="Second"/>
              <q-btn color="secondary" glossy label="Third"/>
              <q-btn color="secondary" glossy label="Fourth"/>
            </q-btn-group>

            <q-btn-group>
              <q-btn color="accent" icon="timeline"/>
              <q-btn color="accent" icon="visibility"/>
              <q-btn color="accent" icon="update"/>
            </q-btn-group>

            <q-btn-group rounded>
              <q-btn color="amber" rounded glossy icon="timeline"/>
              <q-btn color="amber" rounded glossy icon="visibility"/>
              <q-btn color="amber" rounded glossy icon-right="update" label="Update"/>
            </q-btn-group>

            <q-btn-group spread>
              <q-btn color="purple" label="First" icon="timeline"/>
              <q-btn color="purple" label="Second" icon="visibility"/>
            </q-btn-group>

            <q-btn-group rounded>
              <q-btn rounded color="primary" label="One"/>

              <q-btn rounded color="primary" label="Two"/>

              <q-btn-dropdown auto-close rounded color="primary" label="Three" split>
                <!-- dropdown content goes here -->
                <q-list padding style="width: 250px">
                  <q-item clickable>
                    <q-item-section avatar>
                      <q-avatar icon="folder" color="purple" text-color="white"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>Photos</q-item-label>
                      <q-item-label caption>February 22, 2016</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-icon name="info" color="amber"/>
                    </q-item-section>
                  </q-item>

                  <q-item clickable>
                    <q-item-section avatar>
                      <q-avatar icon="folder" color="purple" text-color="white"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>Videos</q-item-label>
                      <q-item-label caption>London</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-icon name="info" color="amber"/>
                    </q-item-section>
                  </q-item>

                  <q-separator inset/>
                  <q-item-label header>Files</q-item-label>

                  <q-item clickable>
                    <q-item-section avatar>
                      <q-avatar icon="assignment" color="teal" text-color="white"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>London</q-item-label>
                      <q-item-label caption>March 1st, 2018</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-icon name="info" color="amber"/>
                    </q-item-section>
                  </q-item>

                  <q-item clickable>
                    <q-item-section avatar>
                      <q-avatar icon="assignment" color="teal" text-color="white"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>Paris</q-item-label>
                      <q-item-label caption>January 22nd, 2017</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-icon name="info" color="amber"/>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </q-btn-group>
          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script>
import {ref, onBeforeUnmount} from 'vue'

export default {
  name: "Buttons",
  data() {
    return {
      sizes: ['xs', 'sm', 'md', 'lg', 'xl'],
      icons: [
        'navigation',
        'add_a_photo',
        'camera',
        'camera_front',
        'my_location'
      ]
    }
  },
  setup() {
    const progress = ref([
      {loading: false, percentage: 0},
      {loading: false, percentage: 0},
      {loading: false, percentage: 0}
    ])

    const intervals = [null, null, null]

    function startComputing(id) {
      progress.value[id].loading = true
      progress.value[id].percentage = 0

      intervals[id] = setInterval(() => {
        progress.value[id].percentage += Math.floor(Math.random() * 8 + 10)
        if (progress.value[id].percentage >= 100) {
          clearInterval(intervals[id])
          progress.value[id].loading = false
        }
      }, 700)
    }

    onBeforeUnmount(() => {
      intervals.forEach(val => {
        clearInterval(val)
      })
    })

    return {
      progress,
      startComputing
    }
  }
}
</script>
