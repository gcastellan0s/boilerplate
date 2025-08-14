<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:currency-dollar"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Pricing
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Elegant pricing options dialog popup example, easy to use in any page.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 900px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Subscription Plan
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
          </q-card-section>

          <q-card-section class="text-center subtitle q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            All plans include 40+ advanced tools and features to boost your product.
            <br/>
            Choose the best plan to fit your needs.
          </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-lg">
            <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12" v-for="plan in pricing">
              <q-card bordered class="card_style no-shadow">
                <q-card-section class="text-center">
                  <q-avatar size="140px">
                    <q-img :src="plan.logo" alt=""/>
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
                  <q-btn v-if="plan.current" text-color="positive" color="light-blue-2" outline
                         label="Your Current Plan"
                         class=" full-width  bg-light-green-2 card_style no-shadow" no-caps></q-btn>
                  <q-btn v-else :text-color="plan.isPopular?'primary':'white'" color="primary" label="Upgrade"
                         class="full-width card_style no-shadow" :class="plan.isPopular?'bg-light-blue-1':''"
                         no-caps></q-btn>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import dollarCoinPiggyBank from "assets/misc/dollar-coins-flying-pink-piggy-bank.png";
import safeBoxWithGoldenCoin from "assets/misc/3d-safe-box-with-golden-dollar-coins.png";
import spaceRocket from "assets/misc/3d-space-rocket-with-smoke.png";

export default {
  name: "DialogPricing",
  data() {
    return {
      medium: false,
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
}
</script>

<style scoped>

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
</style>
