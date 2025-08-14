<template>
  <div class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Pricing Plans
          </q-card-section>

          <q-card-section class="text-center subtitle q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            All plans include 40+ advanced tools and features to boost your product.
            <br/>
            Choose the best plan to fit your needs.
          </q-card-section>
          <q-card-section class="q-ma-xl">
            <div class="row q-col-gutter-lg">
              <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12" v-for="plan in pricing">
                <q-card bordered class="card_style no-shadow">
                  <q-card-section class="text-center">
                    <q-avatar size="140px">
                      <q-img alt="" :src="plan.logo"/>
                    </q-avatar>
                    <q-chip v-if="plan.isPopular" :text-color="plan.isPopular?'primary':'white'" color="primary"
                            outline
                            label="Popular" :class="plan.isPopular?'bg-light-blue-1':''"
                            class=" absolute absolute-top-right q-mt-md q-mr-md card_style no-shadow" no-caps></q-chip>
                  </q-card-section>
                  <q-card-section class="text-center text-h6 q-py-none"
                                  :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ plan.name }}
                  </q-card-section>
                  <q-card-section class="text-center subtitle q-py-none"
                                  :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ plan.tagLine }}
                  </q-card-section>
                  <q-card-section class="text-center subtitle"
                                  :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    <sup class="text-sm font-weight-medium me-1">$</sup>
                    <span class="text-h2 font-weight-medium text-primary">
                      {{
                        annualMonthlyPlanPriceToggler ? Math.floor(Number(plan.yearlyPrice) / 12) : plan.monthlyPrice
                      }}
                    </span>
                    <sub class="text-sm font-weight-medium ms-1 mt-4">/month</sub>

                    <br/>
                    <span
                      class="position-absolute text-caption font-weight-medium"
                      style="inset-inline: 0;"
                    >
                      {{ plan.yearlyPrice === 0 ? 'free' : `USD ${plan.yearlyPrice}/Year` }}
                    </span>
                  </q-card-section>
                  <q-card-section>
                    <q-list>
                      <q-item dense v-for="item in plan.features">
                        <q-item-section side>
                          <q-icon name="radio_button_unchecked" size="10px"/>
                        </q-item-section>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                          {{ item }}
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                  <q-card-section class="text-center">
                    <q-btn v-if="plan.current" flat text-color="positive" color="light-blue-2" outline
                           label="Your Current Plan"
                           class=" full-width  bg-light-green-2 card_style no-shadow" no-caps></q-btn>
                    <q-btn v-else flat :text-color="plan.isPopular?'primary':'white'" color="primary" label="Upgrade"
                           class="full-width card_style no-shadow"
                           :class="plan.isPopular?'bg-light-blue-1':'bg-primary'"
                           no-caps></q-btn>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" :style="{'background': $q.dark.isActive ? '#343653' : '#f7f6ff'}" bordered>
          <q-card-section class="q-px-none q-py-md q-pl-lg q-ml-sm">
            <div class="q-pa-lg">
              <div class="text-h5 text-primary" style="font-size: 1.7rem;">Still not convinced? Start with a 14-day FREE trial!</div>
              <div class="q-mt-xs q-pt-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">You will get full access to all the features for 14 days.</div>
              <q-btn color="primary" class="q-mb-xs q-mt-lg" no-caps padding="sm lg" @click="addNewRoleModal=true">Start-14-Day FREE Trial</q-btn>
            </div>
            <div class="img_style" :class="$q.screen.lt.sm ? 'hidden' : ''">
              <img style="width: 90%;" :src="laptopGirlImg" alt="John's Avatar"/>
            </div>
          </q-card-section>
        </q-card>
        <br />

        <q-card class="card_style no-shadow" bordered>
          <q-card-section class="text-h6 text-center q-pb-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Pick a plan that works best for you
          </q-card-section>

          <q-card-section class="text-center subtitle q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Stay cool, we have a 48-hour money back guarantee!
          </q-card-section>
          <q-card-section class="q-ma-xl">
            <q-markup-table class="no-shadow card_style" bordered>
              <thead>
              <tr>
                <th class="text-left" scope="col">
                  <span class="text-body1 font-weight-medium mb-1" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    FEATURES
                  </span>
                  <div class="font-weight-regular text-sm text-disabled"
                       :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    Native Front Features
                  </div>
                </th>

                <th class="text-center" scope="col">
                  <span class="text-body1 font-weight-medium mb-1" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    BASIC
                  </span>
                  <div class="text-disabled font-weight-regular text-sm"
                       :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    FREE
                  </div>
                </th>

                <th class="text-center" scope="col">
                  <span class="text-body1 font-weight-medium mb-1" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    STANDARD
                    <q-avatar size="sm" text-color="white" color="primary">
                      <Icon icon="tabler-star"></Icon>
                    </q-avatar>
                  </span>
                  <div class="text-disabled font-weight-regular text-sm"
                       :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    $7.5/MONTH
                  </div>
                </th>

                <th class="text-center" scope="col">
                  <span class="text-body1 font-weight-medium mb-1" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    ENTERPRISE
                  </span>
                  <div class="text-disabled font-weight-regular text-sm"
                       :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    $16/MONTH
                  </div>
                </th>
              </tr>
              </thead>

              <tbody>
              <tr v-for="feature in features" :key="feature.feature">
                <td :class="$q.dark.isActive ?'dark_text':'text-grey-8'">{{ feature.feature }}</td>
                <td class="text-center">
                  <q-chip
                    v-if="!feature.addOnAvailable.starter"
                    round
                    size="30" :text-color="feature.basic ?'primary':'grey-8'"
                    :style="{background: feature.basic ? ( $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important') : ( $q.dark.isActive ? '#42465a !important' : '#f1f1f2 !important')}"
                    :color="feature.basic ? 'grey-3' : 'grey-3'"
                  >
                    <Icon
                      size="15"
                      :icon="feature.basic ? 'tabler-check' : 'tabler-x'"
                    />
                  </q-chip>

                  <q-chip
                    v-if="feature.addOnAvailable.starter"
                    color="primary"
                    size="small"
                  >
                    ADD-ON AVAILABLE
                  </q-chip>
                </td>

                <td class="text-center">
                  <q-chip
                    v-if="!feature.addOnAvailable.pro"
                    pill
                    size="30"
                    :text-color="feature.standard ?'primary':'grey-8'"
                    :style="{background: feature.standard ? ( $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important') : ( $q.dark.isActive ? '#42465a !important' : '#f1f1f2 !important')}"
                    :color="feature.basic ? 'grey-3' : 'grey-3'"
                  >
                    <Icon
                      size="15"
                      :icon="feature.standard ? 'tabler-check' : 'tabler-x'"
                    />
                  </q-chip>

                  <q-chip
                    v-if="feature.addOnAvailable.pro"
                    color="light-blue-2" text-color="primary"
                    size="small"
                    label
                    :style="{background: $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important'}"
                  >
                    ADD-ON AVAILABLE
                  </q-chip>
                </td>

                <td class="text-center">
                  <q-chip
                    v-if="!feature.addOnAvailable.enterprise"
                    pill
                    size="30"
                    :text-color="feature.enterprise ?'primary':'grey-8'"
                    :style="{background: feature.enterprise ? ( $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important') : ( $q.dark.isActive ? '#42465a !important' : '#f1f1f2 !important')}"
                    :color="feature.basic ? 'grey-3' : 'grey-3'"
                  >
                    <Icon
                      size="15"
                      :icon="feature.enterprise ? 'tabler-check' : 'tabler-x'"
                    />
                  </q-chip>

                  <q-chip
                    v-if="feature.addOnAvailable.enterprise"
                    color="primary"
                    size="small"
                  >
                    ADD-ON AVAILABLE
                  </q-chip>
                </td>
              </tr>
              </tbody>
              <tfoot>
              <tr>
                <td class="py-4" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                  Data storage for 365 days
                </td>

                <td class="text-center py-4">
                  <q-btn :text-color="'primary'" flat color="primary" label="Choose Plan"
                         class="full-width card_style no-shadow" :style="{background: $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important'}"
                         no-caps></q-btn>
                </td>
                <td class="text-center py-4">
                  <q-btn text-color="white" flat color="primary" label="Choose Plan"
                         class="full-width card_style no-shadow" :class="'bg-primary'"
                         no-caps></q-btn>
                </td>
                <td class="text-center py-4">
                  <q-btn :text-color="'primary'" flat color="primary" label="Choose Plan"
                         class="full-width card_style no-shadow" :style="{background: $q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important'}"
                         no-caps></q-btn>
                </td>
              </tr>
              </tfoot>
            </q-markup-table>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-lg bg-grey-2" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            FAQ's
          </q-card-section>
          <q-card-section class="text-center subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Let us help answer the most common questions.
          </q-card-section>
          <q-card-section>
            <template v-for="(faq, faq_index) in faqs">
              <q-item dense class="text-left">
                <q-expansion-item class="q-my-xs overflow-hidden card_style full-width" border
                                  :style="$q.dark.isActive ?{'border': '1px solid #9ca0bb'}:{'border': '1px solid rgba(0, 0, 0, 0.12)'}"
                                  :label="faq.question" :duration="100"
                                  :header-class="$q.dark.isActive ?'dark_text':'bg-white'"
                >
                  <q-card class="card_style">
                    <q-card-section class="q-py-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-9'">
                      {{ faq.answer }}
                    </q-card-section>
                  </q-card>
                </q-expansion-item>
              </q-item>
            </template>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script>
import {defineComponent} from 'vue'

import safeBoxWithGoldenCoin from '../assets/misc/3d-safe-box-with-golden-dollar-coins.png'
import spaceRocket from '../assets/misc/3d-space-rocket-with-smoke.png'
import dollarCoinPiggyBank from '../assets/misc/dollar-coins-flying-pink-piggy-bank.png'
import laptopGirlImg from '../assets/illustrations/laptop-girl.png';

export default defineComponent({
  name: 'Pricing',
  components: {},
  data() {
    return {
      laptopGirlImg,
      features: [
        {
          feature: '14-days free trial',
          basic: true,
          standard: true,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
        {
          feature: 'No user limit',
          basic: false,
          standard: false,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
        {
          feature: 'Product Support',
          basic: false,
          standard: true,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
        {
          feature: 'Email Support',
          basic: false,
          standard: false,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: true,
            enterprise: false,
          },
        },
        {
          feature: 'Integrations',
          basic: false,
          standard: true,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
        {
          feature: 'Removal of Front branding',
          basic: false,
          standard: false,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: true,
            enterprise: false,
          },
        },
        {
          feature: 'Active maintenance & support',
          basic: false,
          standard: false,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
        {
          feature: 'Data storage for 365 days',
          basic: false,
          standard: false,
          enterprise: true,
          addOnAvailable: {
            starter: false,
            pro: false,
            enterprise: false,
          },
        },
      ],
      faqs: [
        {
          question: 'What counts towards the 100 responses limit?',
          answer: 'Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus, varius pulvinar diam eros in elit. Pellentesque convallis laoreet laoreet.Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus, varius pulvinar diam eros in elit. Pellentesque convallis laoreet laoreet.',
        },
        {
          question: 'How do you process payments?',
          answer: 'We accept Visa®, MasterCard®, American Express®, and PayPal®. So you can be confident that your credit card information will be kept safe and secure.',
        },
        {
          question: 'What payment methods do you accept?',
          answer: '2Checkout accepts all types of credit and debit cards.',
        },
        {
          question: 'Do you have a money-back guarantee?',
          answer: 'Yes. You may request a refund within 30 days of your purchase without any additional explanations.',
        },
      ],
      annualMonthlyPlanPriceToggler: false,
      pricing: [
        {
          name: 'Basic',
          tagLine: 'A simple start for everyone',
          logo: dollarCoinPiggyBank,
          monthlyPrice: 0,
          yearlyPrice: 0,
          isPopular: false,
          current: true,
          features: [
            '100 responses a month',
            'Unlimited forms and surveys',
            'Unlimited fields',
            'Basic form creation tools',
            'Up to 2 subdomains',
          ],
        },
        {
          name: 'Standard',
          tagLine: 'For small to medium businesses',
          logo: safeBoxWithGoldenCoin,
          monthlyPrice: 42,
          yearlyPrice: 460,
          isPopular: true,
          current: false,
          features: [
            'Unlimited responses',
            'Unlimited forms and surveys',
            'Instagram profile page',
            'Google Docs integration',
            'Custom “Thank you” page',
          ],
        },
        {
          name: 'Enterprise',
          tagLine: 'Solution for big organizations',
          logo: spaceRocket,
          monthlyPrice: 84,
          yearlyPrice: 690,
          isPopular: false,
          current: false,
          features: [
            'PayPal payments',
            'Logic Jumps',
            'File upload with 5GB storage',
            'Custom domain support',
            'Stripe integration',
          ],
        },
      ]
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
.img_style {
  position: absolute;
  right: 80px;
  bottom: -7px;
}
</style>
