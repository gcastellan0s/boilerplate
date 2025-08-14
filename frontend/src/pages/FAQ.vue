<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <SearchBanner title="Hello, how can we help?"
                      subtitle="or select a category to quickly find the help you require"
                      custom-class="q-mb-md"/>
      </div>

    </div>
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="card_style bg-grey-2 fit no-shadow" bordered>
        <q-card-section class="text-center">
          <div class="row">
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <template v-for="faq in faqs">
                <q-item dense clickable class="card_style text-left" @click="active_faq=faq"
                        :class="active_faq.faqTitle===faq.faqTitle?($q.dark.isActive ?'dark_active':'tab-active'):''">
                  <q-item-section side>
                    <q-avatar
                      size="34" rounded :text-color="active_faq.faqTitle===faq.faqTitle?($q.dark.isActive ?'white':'white'):''"
                    >
                      <Icon :icon="faq.faqIcon"/>
                    </q-avatar>
                  </q-item-section>
                  <q-item-section :class="$q.dark.isActive ?(active_faq.faqTitle===faq.faqTitle?'text-white':'dark_text'):(active_faq.faqTitle===faq.faqTitle?'text-white':'text-grey-8')">
                    {{ faq.faqTitle }}
                  </q-item-section>
                </q-item>
              </template>
              <q-img :src="sittingGirlWithLaptop" width="245px" class="q-mt-lg" alt=""/>
            </div>
            <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12 q-pl-md">
              <q-item dense class="q-mb-md text-left">
                <q-item-section side>
                  <q-avatar :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" :text-color="'primary'"
                            size="34" rounded
                  >
                    <Icon :icon="active_faq.faqIcon"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="title" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ active_faq.faqTitle }}
                  </q-item-label>
                  <q-item-label caption :class="$q.dark.isActive ?'dark_text':''">{{ active_faq.faqSubtitle }}</q-item-label>
                </q-item-section>
              </q-item>
              <template v-for="(faq, faq_index) in active_faq.faqs">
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
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="card_style no-shadow q-mt-md fit" bordered>
        <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
          <q-chip
            size="34" rounded :color="$q.dark.isActive ?'light-blue-9':'light-blue-2'" text-color="primary"
          >
            Question?
          </q-chip>
          <br/>
          You still have a question?
        </q-card-section>

        <q-card-section class="text-center q-py-none subtitle q-py-none"
                        :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
          If you can't find question in our FAQ, you can contact us. We'll answer you shortly!
        </q-card-section>
        <q-card-section class="q-mb-md">
          <div class="row q-col-gutter-lg">
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <q-card class="card_style bg-grey-2 no-shadow q-mt-md fit" bordered>
                <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">

                  <q-avatar :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" :text-color="'primary'"
                            size="34" rounded class="q-mb-md"
                  >
                    <Icon icon="tabler:phone"/>
                  </q-avatar>
                  <br/>
                  + (810) 2548 2568

                </q-card-section>

                <q-card-section class="text-center q-py-none subtitle q-py-none"
                                :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                  We are always happy to help!
                </q-card-section>
              </q-card>
            </div>
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <q-card class="card_style bg-grey-2 no-shadow q-mt-md fit" bordered>
                <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">

                  <q-avatar :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" :text-color="'primary'"
                            size="34" rounded class="q-mb-md"
                  >
                    <Icon icon="tabler:mail"/>
                  </q-avatar>
                  <br/>
                 hello@help.com
                </q-card-section>

                <q-card-section class="text-center q-py-none subtitle q-py-none"
                                :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                  Best way to get answer faster!
                </q-card-section>
              </q-card>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import SearchBanner from "components/cards/HelpCenter/SearchBanner.vue";

import sittingGirlWithLaptop from '../assets/illustrations/sitting-girl-with-laptop.png'

export default defineComponent({
  name: 'HelpCenter',
  components: {
    SearchBanner,
  },
  data() {
    return {
      sittingGirlWithLaptop,
      faqs: [
        {
          "faqTitle": "Payment",
          "faqIcon": "tabler-credit-card",
          "faqSubtitle": "Get help with payment",
          "faqs": [{
            "question": "When is payment taken for my order?",
            "answer": "Payment is taken during the checkout process when you pay for your order. The order number that appears on the confirmation screen indicates payment has been successfully processed."
          }, {
            "question": "How do I pay for my order?",
            "answer": "We accept Visa®, MasterCard®, American Express®, and PayPal®. Our servers encrypt all information submitted to them, so you can be confident that your credit card information will be kept safe and secure."
          }, {
            "question": "What should I do if I'm having trouble placing an order?",
            "answer": "For any technical difficulties you are experiencing with our website, please contact us at our support portal, or you can call us toll-free at 1-000-000-000, or email us at order@companymail.com"
          }, {
            "question": "Which license do I need for an end product that is only accessible to paying users?",
            "answer": "If you have paying users or you are developing any SaaS products then you need an Extended License. For each products, you need a license. You can get free lifetime updates as well."
          }, {
            "question": "Does my subscription automatically renew?",
            "answer": "No, This is not subscription based item.Pastry pudding cookie toffee bonbon jujubes jujubes powder topping. Jelly beans gummi bears sweet roll bonbon muffin liquorice. Wafer lollipop sesame snaps."
          }]
        }, {
          "faqTitle": "Delivery",
          "faqIcon": "tabler-shopping-cart",
          "faqSubtitle": "Get help with delivery",
          "faqs": [{
            "question": "How would you ship my order?",
            "answer": "For large products, we deliver your product via a third party logistics company offering you the “room of choice” scheduled delivery service. For small products, we offer free parcel delivery."
          }, {
            "question": "What is the delivery cost of my order?",
            "answer": "The cost of scheduled delivery is $69 or $99 per order, depending on the destination postal code. The parcel delivery is free."
          }, {
            "question": "What to do if my product arrives damaged?",
            "answer": "We will promptly replace any product that is damaged in transit. Just contact our support team, to notify us of the situation within 48 hours of product arrival."
          }]
        }, {
          "faqTitle": "Cancellation",
          "faqIcon": "tabler-refresh",
          "faqSubtitle": "Get help with cancellation & return",
          "faqs": [{
            "question": "Can I cancel my order?",
            "answer": "Scheduled delivery orders can be cancelled 72 hours prior to your selected delivery date for full refund. Parcel delivery orders cannot be cancelled, however a free return label can be provided upon request."
          }, {
            "question": "Can I return my product?",
            "answer": "You can return your product within 15 days of delivery, by contacting our support team, All merchandise returned must be in the original packaging with all original items."
          }, {
            "question": "Where can I view status of return?",
            "answer": "Locate the item from Your Orders. Select Return/Refund status"
          }]
        }, {
          "faqTitle": "My Orders",
          "faqIcon": "tabler-archive",
          "faqSubtitle": "Order details",
          "faqs": [{
            "question": "Has my order been successful?",
            "answer": "All successful order transactions will receive an order confirmation email once the order has been processed. If you have not received your order confirmation email within 24 hours, check your junk email or spam folder.\n Alternatively, log in to your account to check your order summary. If you do not have a account, you can contact our Customer Care Team on 1-000-000-000.\n "
          }, {
            "question": "My Promotion Code is not working, what can I do?",
            "answer": "If you are having issues with a promotion code, please contact us at 1 000 000 000 for assistance."
          }, {
            "question": "How do I track my Orders?",
            "answer": "If you have an account just sign into your account from here and select “My Orders”. If you have a a guest account track your order from here using the order number and the email address."
          }]
        }, {
          "faqTitle": "Services",
          "faqIcon": "tabler-settings",
          "faqSubtitle": "Get help with product & services",
          "faqs": [{
            "question": "Will I be notified once my order has shipped?",
            "answer": "Yes, We will send you an email once your order has been shipped. This email will contain tracking and order information."
          }, {
            "question": "Where can I find warranty information?",
            "answer": "We are committed to quality products. For information on warranty period and warranty services, visit our Warranty section here."
          }, {
            "question": "How can I purchase additional warranty coverage?",
            "answer": "For the peace of your mind, we offer extended warranty plans that add additional year(s) of protection to the standard manufacturer’s warranty provided by us. To purchase or find out more about the extended warranty program, visit Extended Warranty section here."
          }]
        }],
      active_faq: {}
    }
  },
  created() {
    this.active_faq = this.faqs[0]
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
  font-size: 1.1125rem !important;
  line-height: 1.25rem;
}

.dark_active {
  background-color: #635bc9;
}

.tab-active {
  background-color: #635bc9 !important;
  color: white !important;
}

</style>
