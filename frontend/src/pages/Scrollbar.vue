<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Vertical Scrollbar
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-scroll-area style="height: 200px;">
                  {{ text }}
                </q-scroll-area>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Horizontal Scrollbar
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-scroll-area style="height: 200px; max-width: 500px;" :visible="visible">
                  <div class="row no-wrap">
                    <div v-for="n in 10" :key="n" style="width: 150px" class="q-pa-sm"
                         :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </div>
                  </div>
                </q-scroll-area>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Synchronized
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none row no-wrap"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-scroll-area
                  visible
                  :thumb-style="thumbStyle"
                  :bar-style="barStyle"
                  style="height: 200px;"
                  class="col"
                  ref="firstRef"
                  @scroll="onScrollFirst"
                >
                  <div v-for="n in 100" :key="n" class="q-pa-sm">
                    Lorem ipsum dolor sit amet, consectetur adipisicing
                    elit, sed do eiusmod tempor incididunt ut labore et
                    dolore magna aliqua.
                  </div>
                </q-scroll-area>

                <q-scroll-area
                  visible
                  :thumb-style="thumbStyle"
                  :bar-style="barStyle"
                  style="height: 200px;"
                  class="col"
                  ref="secondRef"
                  @scroll="onScrollSecond"
                >
                  <div v-for="n in 100" :key="n" class="q-pa-sm">
                    Lorem ipsum dolor sit amet, consectetur adipisicing
                    elit, sed do eiusmod tempor incididunt ut labore et
                    dolore magna aliqua.
                  </div>
                </q-scroll-area>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>

    </div>

  </q-page>
</template>

<script>
import {ref} from 'vue'

export default {
  name: "Scrollbar",
  setup() {
    const firstRef = ref(null)
    const secondRef = ref(null)

    let ignoreSource

    function scroll(source, position) {
      if (ignoreSource === source) {
        ignoreSource = null
        return
      }
      ignoreSource = source === 'first'
        ? 'second'
        : 'first'

      const areaRef = source === 'first'
        ? secondRef
        : firstRef

      areaRef.value.setScrollPosition('vertical', position)
    }

    return {
      firstRef,
      text: 'I adore pudding cookies and sweet rolls. Jelly cakes, bear claws, jujubes, and dragées bring me so much joy, especially paired with gingerbread. Cotton candy, carrot cake, halvah, biscuits, macaroons, cheesecakes, and tootsie rolls are irresistible to me. Chocolate cotton candy biscuits, fruitcakes, tarts, and gingerbread fill my heart with delight. Powdered oat cakes are a treat I can\'t resist. Cheesecake, candy canes, and macaroons are some of my favorites, alongside wafers, sweet rolls, and ice cream. Toffee cookies, macaroons, lemon drops, tarts, and candy canes are an indulgent combination. Gummies, pies, tiramisu, bear claws, and cheesecakes are always a win for me.\n' +
        '\n' +
        'Marzipan and oat cakes pair wonderfully with caramels and chocolate. Lemon drops, cheesecake, jelly beans, sweet icing, pudding, and croissants are pure bliss. Donuts, candy canes, carrot cake, and soufflés make a delightful medley. Croissants, candy wafers, and pies are perfect with oat cakes, lemon drops, caramels, and jujubes. Macaroons, halvah, and liquorice cake are other favorites. Danish pastries, pudding cookies, and sweet rolls captivate me. Jelly cakes, bear claws, jujubes, dragées, and gingerbread are irresistible. Cotton candy, carrot cake, halvah, biscuits, macaroons, cheesecakes, and tootsie rolls bring happiness to my plate. Chocolate cotton candy biscuits, fruitcakes, tarts, and gingerbread bring endless joy. Powdered oat cakes always brighten my day. Cheesecakes, candy canes, and macaroons are a dream team, along with wafers, sweet rolls, and ice cream. Toffee cookies, macaroons, lemon drops, tarts, and candy canes bring pure bliss. Gummies, pies, tiramisu, bear claws, and cheesecakes always make me smile.\n' +
        '\n' +
        'I can\'t get enough of sweet rolls. Tiramisu, soufflés, cakes, tarts, sweet rolls, cotton candy, and cookies are absolutely delightful. Macaroons, biscuits, and desserts are my happy place. Bonbons, cakes, soufflés, jellies, gummi bears, and lemon drops are pure magic. Chocolate bars, macaroons, danishes, candies, and puddings bring me joy. Jelly carrot cakes, tarts, bear claws, macaroons, candies, and candy canes are a perfect combination. Muffins, gingerbread, sweet jujubes, croissants, and sweet rolls fill my heart with happiness. Toppings like muffins, carrot cakes, and sweets are delightful. Toffee chocolates, muffins, and croissants are irresistible. Donuts, carrot cakes, and ice cream are my go-to treats. Wafers, pies, danishes, marshmallows, cheesecakes, oat cakes, and pies make every bite special. Icing, pies, chocolates, marzipans, jellies, ice cream, and cakes are treats I cherish.',
      secondRef,

      thumbStyle: {
        right: '2px',
        borderRadius: '5px',
        backgroundColor: '#027be3',
        width: '5px',
        opacity: '0.75'
      },

      barStyle: {},

      onScrollFirst({verticalPosition}) {
        scroll('first', verticalPosition)
      },

      onScrollSecond({verticalPosition}) {
        scroll('second', verticalPosition)
      }
    }
  },
}
</script>


<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
