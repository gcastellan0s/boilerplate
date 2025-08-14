<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-img
          :src="pages1"
          cover
          alt=""
        />

        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Mastering the Art of Influence
        </q-card-section>

        <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Cancun's Revival: A hundred resorts in Mexico have reopened, and the state tourism minister predicts that
          Cancun will welcome as many visitors in 2006 as it did two years ago.
        </q-card-section>

      </q-card>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-img :src="pages2"
          alt=""/>

        <q-card-section>
          <q-avatar
            size="75px"
            class="absolute" style="top: 0; left: 20px; transform: translateY(-50%);"
          >
            <img :src="avatar1" alt="User Avatar"/>
          </q-avatar>
          <q-item dense class="q-pa-sm q-mt-lg">
            <q-item-section>
              <q-item-label>
                <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">John Doe</div>
              </q-item-label>
              <q-item-label caption>
                <div class="text-subtitle2" :class="$q.dark.isActive ? 'dark_text' : 'color'">USA</div>
              </q-item-label>
            </q-item-section>

            <q-item-section side>
              <q-btn color="primary" class="card_style" no-caps>Send Request</q-btn>
            </q-item-section>
          </q-item>

          <q-card-section class="q-pa-none flex row items-center justify-center">
            <div class="col-12 q-pl-sm q-mt-md">
              <span class="text-subtitle2 q-pt-md"
                    :class="$q.dark.isActive ? 'dark_text' : 'color'">20 mutual friends</span>
              <span class="float-right">
                <q-avatar
                  v-for="(avatar, n) in avatars"
                  :key="avatar"
                  class="float-right"
                  :style="`left: ${n * 20}px`"
                >
                  <img :src="avatar" alt="Friend Avatar"/>
                </q-avatar>
            </span>
            </div>
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-img
          :src="pages3"
          cover
          alt=""
        />
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          The Diverse World of Internet Applications
        </q-card-section>

        <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Exploring the myriad functions of the internet: From supporting multiple actions to housing diverse UI
          controls and featuring an overflow menu.
        </q-card-section>


        <q-card-actions>
          <q-btn flat color="primary" @click="expanded = !expanded" label="View Details" no-caps/>

          <q-space/>

          <q-btn
            color="grey"
            round
            flat
            dense
            :icon="expanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'"
            @click="expanded = !expanded"
          />
        </q-card-actions>

        <q-slide-transition>
          <div v-show="expanded">
            <q-separator/>
            <q-card-section class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              I am an entity. However, akin to many politicians, he made commitments beyond his capacity to fulfill.
              Rest will be a luxury, soldier, as your time will be consumed by meticulous bed-making. Let's proceed with
              that data file! Append a one and two zeros to it, or we'll take our leave! Engaging in laundry duties for
              him? I must devise an exit strategy.
            </q-card-section>
          </div>
        </q-slide-transition>

      </q-card>
    </div>

    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section horizontal>
          <div class="col-5 flex q-pa-md items-center justify-center">
            <img width="137"
                 height="176"
                 :src="eCommerce2" alt=""
            />
          </div>
          <q-separator vertical></q-separator>

          <q-card-section>
            <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              Cutting-Edge: Apple iPhone 11 Pro
            </q-card-section>

            <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              Unveiled in September 2019, the Apple iPhone 11 Pro boasts a 5.8-inch display and is powered by the
              advanced Apple A13 Bionic chip.
            </q-card-section>

            <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              Price: $1099
            </q-card-section>
            <q-card-actions class="q-pa-none" align="between">
              <q-btn color="primary" flat no-caps>
                <Icon icon="tabler:shopping-cart-plus"/>
                <span class="q-ml-md">Add to cart</span>
              </q-btn>

              <q-btn
                color="secondary" flat
              >
                <Icon icon="tabler:share"/>
              </q-btn>
            </q-card-actions>
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section horizontal>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                TimberTown Roasters
              </q-card-section>

              <q-card-section class="q-pt-none text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-rating
                  model-value="5"
                  size="1em"
                  color="deep-orange-5"
                  icon="star_border"
                  icon-selected="star"
                />
                51 Star | 108 reviews

              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Prior to the existence of the United States of America, coffee houses already stood, for how else would
                one construct.
              </q-card-section>
              <q-card-actions class="q-pa-none q-pt-lg" align="left">
                <q-btn color="primary" flat no-caps label="Location">
                </q-btn>
                <q-btn color="primary" flat no-caps label="Reviews">
                </q-btn>
              </q-card-actions>
            </q-card-section>
          </q-card-section>

          <q-card-section class="col-5 flex flex-center">
            <img width="137"
                 class="card_style"
                 :src="pages5" alt=""
            />
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>

    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-img
          :src="pages6"
          cover
          alt=""
        />

        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Apple Timepiece
        </q-card-section>

        <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Price: $249.40
        </q-card-section>

        <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Performance Excellence: 3.1GHz 6-core 10th-generation Intel Core i5 processor, Turbo Boost up to 4.5GHz
        </q-card-section>
        <q-card-section class="q-pa-none">
          <q-btn label="Add to Card" class="full-width" square padding="sm sm"
                 style="border-radius: 0 0 12px 12px" no-caps
                 color="primary"></q-btn>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section :horizontal="!$q.screen.lt.sm">
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Everlasting Membership Access
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Explore a variety of aspects and features that shape our lives, often overlooked, such as the ubiquitous
                Coca-Cola, the intricacies of body muscles, and the art of holding one's breath. While many of these
                insights may not be inherently essential, they provide amusement for social gatherings, a conversation
                starter at a party, or a playful approach to connecting with others.
              </q-card-section>
              <q-separator></q-separator>
              <q-card-actions class="q-pa-none q-pt-lg" align="left">
                <div class="row">
                  <template v-for="d in data">
                    <div class="col-6">
                      <q-avatar flat size="22" rounded>
                        <Icon :icon="d.icon" color="primary"/>
                      </q-avatar>
                      <span class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'color'">{{ d.text }}</span
                      ></div>
                  </template>
                </div>
              </q-card-actions>
            </q-card-section>
          </q-card-section>
          <q-separator vertical></q-separator>
          <q-card-section class="col-lg-5 col-md-5 col-sm-5 col-xs-5 flex flex-center text-center"
                          style="background-color: #f7f7f7">
            <div class="membership-pricing q-d-flex q-flex-column q-items-center q-py-14 q-h-100 q-justify-center">
              <p class="q-mb-md">
                <sup class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'color'">$</sup>
                <sup class="text-h3 font-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'color'">999</sup>
                <sup class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'color'">USD</sup>
              </p>

              <p class="text-subtitle1 color">
                15 Tips For Offshore <br> Software Development
              </p>

              <q-btn class="q-mt-md card_style" color="primary" no-caps>
                Contact Now
              </q-btn>
            </div>
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>

    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section class="q-pt-xs">
          <q-card-section class="q-pa-none">
            <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              Influencing The Influencer
            </q-card-section>

            <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              Computers have become ubiquitous in almost every facet of our lives. At work, desk jockeys spend hours in
              front of their desktops, while delivery people scan bar codes with handhelds and workers in the field stay
              in touch.
              <br/><br/>If you're in the market for new desktops, notebooks, or PDAs, there are a myriad of choices.

            </q-card-section>
            <q-card-actions class="q-pa-none q-pt-lg" align="left">
              <q-btn color="primary" flat no-caps label="Read More">
              </q-btn>
            </q-card-actions>
          </q-card-section>
        </q-card-section>

      </q-card>
    </div>

    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-card-section class="q-pt-xs">
          <q-card-section class="q-pa-none">
            <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              The Best Answers
            </q-card-section>
            <q-card-section class="q-pt-none text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              <q-rating
                model-value="5"
                size="1.5em"
                color="deep-orange-5"
                icon="star_border"
                icon-selected="star"
              />
              5 Star | 98 reviews

            </q-card-section>

            <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              If you are looking for a new way to promote your business that won't cost you more money, maybe printing
              is one of the options you won't resist.

              <br/><br/>become fast, easy and simple. If you want your promotional material to be an eye-catching

            </q-card-section>
            <q-card-actions class="q-pa-none q-pt-lg" align="left">
              <q-btn color="primary" flat no-caps label="Location">
              </q-btn>
              <q-btn color="primary" class="q-ml-md" flat no-caps label="Reviews">
              </q-btn>
            </q-card-actions>
          </q-card-section>
        </q-card-section>

      </q-card>
    </div>

    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-card-section class="q-pt-xs">
          <q-card-section class="q-pa-none text-center">
            <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              <q-avatar size="34" round class="q-mb-md"
                        :style="{'background-color':$q.dark.isActive ?'#314d63' : '#e1f8fc'}" text-color="info">
                <Icon icon="tabler:help" style="color: #7367F0;"/>
              </q-avatar>
              <br/>
              Support
            </q-card-section>
            <q-card-section class="text-subtitle1 text-center" :class="$q.dark.isActive ? 'dark_text' : 'color'">
              According to us blisters are a very common thing and we come across them very often in our daily lives. It
              is a very common occurrence like cold or fever depending upon your lifestyle.
            </q-card-section>
            <q-card-actions class="q-pa-none text-center q-pt-lg" align="center">
              <q-btn color="primary" class="card_style" no-caps label="Contact Now">
              </q-btn>
            </q-card-actions>
          </q-card-section>
        </q-card-section>

      </q-card>
    </div>


  </div>
</template>

<script>
import avatar1 from '../../assets/avatars/avatar-1.png'
import avatar2 from '../../assets/avatars/avatar-2.png'
import avatar3 from '../../assets/avatars/avatar-3.png'
import avatar4 from '../../assets/avatars/avatar-4.png'
import eCommerce2 from '../../assets/eCommerce/2.png'
import pages1 from '../../assets/pages/1.png'
import pages2 from '../../assets/pages/2.png'
import pages3 from '../../assets/pages/3.png'
import pages5 from '../../assets/pages/5.jpg'
import pages6 from '../../assets/pages/6.jpg'

const avatars = [
  avatar1,
  avatar2,
  avatar3,
  avatar4,
]
export default {
  name: "CardBasic",
  data() {
    return {
      avatars,
      pages1,
      pages2,
      pages3,
      pages5,
      pages6,
      eCommerce2,
      avatar1,
      expanded: false,
      data: [
        {
          icon: 'tabler:lock-open',
          text: 'Full Access'
        },
        {
          icon: 'tabler:user',
          text: 'Access all Features'
        },
        {
          icon: 'tabler:star',
          text: '15 Members'
        },
        {
          icon: 'tabler:trending-up',
          text: 'Lifetime Free'
        },
      ]
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
