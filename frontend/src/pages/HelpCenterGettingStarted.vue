<template>
  <q-page class="q-pa-lg q-mt-md">
    <div v-if="!selectedItem" class="row q-col-gutter-md">
      <div class="col-md-4 col-lg-4 col-sm-12 col-xs-12">
        <div class="text-weight-bold" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Getting Started
        </div>
        <q-btn padding="7px 16px"
               :class="selectedSection !== item? ($q.dark.isActive ? 'dark_text' : 'text-grey-7') : ''"
               :flat="selectedSection !== item"
               @click="selectedSection=item"
               v-for="item in data" no-caps align="left" :label="item.title" color="primary"
               class="q-mt-md text-capitalize full-width card_style"/>
      </div>
      <div class="col-md-8 col-lg-8 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit">
          <q-card-section class="q-pb-none">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              <q-item class="q-pl-xs">
                <q-item-section side>
                  <q-avatar
                    size="42px" rounded
                    :class="$q.dark.isActive ? 'dark_css' : 'light_css'"
                  >
                    <Icon :icon="selectedSection.icon"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="list_title text-capitalize" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ selectedSection.title }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </q-card-section>
          <q-card-section class="q-pt-none">
            <q-list dense>
              <q-item clickable @click.native="selectedItem=item,selectedInnerSection=item"
                      v-for="item in selectedSection.articles" :key="item.slug" class="q-my-sm cursor-pointer">
                <q-item-section side>
                  <Icon style="font-size: 18px" icon="tabler:chevron-right"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="text-primary">{{ item.title }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-btn @click="$router.push('/help-center')" padding="7px 24px" no-caps flat
                       :class="$q.dark.isActive ? 'dark_css' : 'light_css'">
                  <Icon style="font-size: 20px" icon="tabler:chevron-left"/>
                  Back To Help Center
                </q-btn>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <div v-if="selectedItem" class="row q-col-gutter-md">
      <div class="col-md-4 col-lg-4 col-sm-12 col-xs-12">
        <div class="text-weight-bold" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          {{ selectedSection.title }}
        </div>
        <q-btn padding="7px 16px" :class="selectedItem !== item? ($q.dark.isActive ? 'dark_text' : 'text-grey-7') : ''"
               :flat="selectedItem !== item"
               @click="selectedItem=item"
               v-for="item in selectedSection.articles" no-caps align="left" :label="item.title" color="primary"
               class="q-mt-md text-capitalize full-width card_style"/>
      </div>
      <div class="col-md-8 col-lg-8 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit">
          <q-card-section class="q-pb-none">
            <div class="q-px-xs q-pt-sm q-pb-md">
              <q-btn @click="selectedItem=null" padding="7px 24px" no-caps flat
                     :class="$q.dark.isActive ? 'dark_css' : 'light_css'">
                <Icon style="font-size: 20px" icon="tabler:chevron-left"/>
                Back To Categories
              </q-btn>
            </div>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              <q-item class="q-pl-xs">
                <q-item-section side>
                  <q-avatar
                    size="42px" rounded
                    :class="$q.dark.isActive ? 'dark_css' : 'light_css'"
                  >
                    <Icon icon="tabler:currency-dollar"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="list_title text-capitalize" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ selectedItem.title }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </q-card-section>
          <q-card-section class="q-pt-none q-px-lg">
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="q-pt-sm" v-html="selectedItem.content"/>
          </q-card-section>
          <q-separator/>
          <q-card-section class="q-px-lg">
            <div class="q-pt-sm">
              <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle2 text-weight-medium">{{
                  selectedItem.title
                }}<span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                        class="float-right">Still need help?<span
                  class="q-ml-xs text-primary text-weight-medium cursor-pointer">Contact us?</span></span></span><br><span
              :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">55 People found this helpful</span>
            </div>
            <div class="q-mt-md q-mb-sm">
              <q-avatar
                size="32px" class="q-mr-md" rounded
                :class="$q.dark.isActive ? 'dark_css' : 'light_css'"
              >
                <Icon style="font-size: 20px" icon="tabler:thumb-up"/>
              </q-avatar>
              <q-avatar
                size="32px" rounded
                :class="$q.dark.isActive ? 'dark_css' : 'light_css'"
              >
                <Icon style="font-size: 20px" icon="tabler:thumb-down"/>
              </q-avatar>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: 'HelpCenterGettingStarted',
  data() {
    return {
      selectedSection: ref(null),
      selectedInnerSection: ref(null),
      selectedItem: ref(null),
      data: ref([{
        "slug": "account",
        "icon": "tabler-box",
        "title": "Account",
        "articles": [{
          "slug": "changing-your-username",
          "title": "Changing your username?",
          "content": "<p>You can change your username to another username that is not currently in use. If the username you want is not available, consider other names or unique variations. Using a number, hyphen, or an alternative spelling might help you find a similar username that's still available.</p> <p>After changing your username, your old username becomes available for anyone else to claim. Most references to your repositories under the old username automatically change to the new username. However, some links to your profile won't automatically redirect.</p><p>You can change your username to another username that is not currently in use. If the username you want is not available, consider other names or unique variations. Using a number, hyphen, or an alternative spelling might help you find a similar username that's still available.</p> <p>After changing your username, your old username becomes available for anyone else to claim. Most references to your repositories under the old username automatically change to the new username. However, some links to your profile won't automatically redirect.</p>"
        }, {
          "slug": "changing-your-primary-email-address",
          "title": "Changing your primary email address?",
          "content": "<p>You can change the email address associated with your personal account at any time from account settings.</p> <p><strong>Note:</strong> You cannot change your primary email address to an email that is already set to be your backup email address.</p><p>You can change the email address associated with your personal account at any time from account settings.</p> <p><strong>Note:</strong> You cannot change your primary email address to an email that is already set to be your backup email address.</p>"
        }, {
          "slug": "changing-your-profile-picture",
          "title": "Changing your profile picture?",
          "content": "<p>You can change your profile from account settings any time.</p> <p><strong>Note:</strong> Your profile picture should be a PNG, JPG, or GIF file, and it must be less than 1 MB in size and smaller than 3000 by 3000 pixels. For the best quality rendering, we recommend keeping the image at about 500 by 500 pixels.<p>You can change your profile from account settings any time.</p> <p><strong>Note:</strong> Your profile picture should be a PNG, JPG, or GIF file, and it must be less than 1 MB in size and smaller than 3000 by 3000 pixels. For the best quality rendering, we recommend keeping the image at about 500 by 500 pixels."
        }, {
          "slug": "setting-your-profile-to-private",
          "title": "Setting your profile to private?",
          "content": "<p>A private profile displays only limited information, and hides some activity.</p> <p>To hide parts of your profile page, you can make your profile private. This also hides your activity in various social features on the website. A private profile hides information from all users, and there is currently no option to allow specified users to see your activity.</p> <p>You can change your profile to private in account settings.</p> <p>A private profile displays only limited information, and hides some activity.</p> <p>To hide parts of your profile page, you can make your profile private. This also hides your activity in various social features on the website. A private profile hides information from all users, and there is currently no option to allow specified users to see your activity.</p> <p>You can change your profile to private in account settings.</p> "
        }, {
          "slug": "deleting-your-personal-account",
          "title": "Deleting your personal account?",
          "content": "<p>Deleting your personal account removes data associated with your account.</p> <p>When you delete your account we stop billing you. The email address associated with the account becomes available for use with a different account on website. After 90 days, the account name also becomes available to anyone else to use on a new account.</p><p>Deleting your personal account removes data associated with your account.</p> <p>When you delete your account we stop billing you. The email address associated with the account becomes available for use with a different account on website. After 90 days, the account name also becomes available to anyone else to use on a new account.</p>"
        }]
      }, {
        "slug": "authentication",
        "title": "Authentication",
        "icon": "tabler-lock",
        "articles": [{
          "slug": "how-to-create-a-strong-password",
          "title": "How to create a strong password?",
          "content": "<p>A strong password is a unique word or phrase a hacker cannot easily guess or crack.</p> <p>To keep your account secure, we recommend you to have a password with at least Eight characters, a number, a lowercase letter & an uppercase character.</p><p>A strong password is a unique word or phrase a hacker cannot easily guess or crack.</p> <p>To keep your account secure, we recommend you to have a password with at least Eight characters, a number, a lowercase letter & an uppercase character.</p>"
        }, {
          "slug": "what-is-2FA",
          "title": "What is Two-Factor Authentication?",
          "content": "<p>Two-factor authentication (2FA) is an extra layer of security used when logging into websites or apps. With 2FA, you have to log in with your username and password and provide another form of authentication that only you know or have access to.</p> <p>For our app, the second form of authentication is a code that's generated by an application on your mobile device or sent as a text message (SMS). After you enable 2FA, App generates an authentication code any time someone attempts to sign into your account. The only way someone can sign into your account is if they know both your password and have access to the authentication code on your phone.</p><p>Two-factor authentication (2FA) is an extra layer of security used when logging into websites or apps. With 2FA, you have to log in with your username and password and provide another form of authentication that only you know or have access to.</p> <p>For our app, the second form of authentication is a code that's generated by an application on your mobile device or sent as a text message (SMS). After you enable 2FA, App generates an authentication code any time someone attempts to sign into your account. The only way someone can sign into your account is if they know both your password and have access to the authentication code on your phone.</p>"
        }, {
          "slug": "how-to-recover-account-if-you-lose-your-2fa-credentials",
          "title": "How to recover account if you lose your 2fa credentials?",
          "content": "<p>If you lose access to your two-factor authentication credentials, you can use your recovery codes, or another recovery option, to regain access to your account.</p> <p><strong>Warning:</strong> For security reasons, Our Support may not be able to restore access to accounts with two-factor authentication enabled if you lose your two-factor authentication credentials or lose access to your account recovery methods.</p><p>If you lose access to your two-factor authentication credentials, you can use your recovery codes, or another recovery option, to regain access to your account.</p> <p><strong>Warning:</strong> For security reasons, Our Support may not be able to restore access to accounts with two-factor authentication enabled if you lose your two-factor authentication credentials or lose access to your account recovery methods.</p>"
        }, {
          "slug": "how-to-review-security-logs",
          "title": "How to review security logs?",
          "content": "<p>You can review the security log for your personal account to better understand actions you've performed and actions others have performed that involve you.</p> <p>You can refer your security log from the settings.</p><p>You can review the security log for your personal account to better understand actions you've performed and actions others have performed that involve you.</p> <p>You can refer your security log from the settings.</p>"
        }]
      }, {
        "slug": "billing",
        "title": "Billing",
        "icon": "tabler-currency-dollar",
        "articles": [{
          "slug": "how-to-update-payment-method",
          "title": "How to update payment method?",
          "content": "<p>You can add a payment method to your account or update your account's existing payment method at any time.</p> <p>You can pay with a credit card or with a PayPal account. When you update your payment method for your account's subscription, your new payment method is automatically added to your other subscriptions for paid products.</p><p>You can add a payment method to your account or update your account's existing payment method at any time.</p> <p>You can pay with a credit card or with a PayPal account. When you update your payment method for your account's subscription, your new payment method is automatically added to your other subscriptions for paid products.</p>"
        }, {
          "slug": "how-to-check-billing-date",
          "title": "How to check billing date?",
          "content": "<p>You can view your account's subscription, your other paid features and products, and your next billing date in your account's billing settings.</p><p>You can view your account's subscription, your other paid features and products, and your next billing date in your account's billing settings.</p>"
        }, {
          "slug": "how-to-change-billing-cycle",
          "title": "How to change billing cycle?",
          "content": "<p>You can change your billing cycle from the account settings billing section.</p> <p>When you change your billing cycle's duration, your GitHub subscription, along with any other paid features and products, will be moved to your new billing cycle on your next billing date.</p><p>You can change your billing cycle from the account settings billing section.</p> <p>When you change your billing cycle's duration, your GitHub subscription, along with any other paid features and products, will be moved to your new billing cycle on your next billing date.</p>"
        }, {
          "slug": "where-can-i-view-and-download-payment-receipt",
          "title": "Where can i view and download payment receipt?",
          "content": "<p>You can view your payment from the account settings billing section.</p> <p>You'll also a have a option to download or share your payment receipt from the billing section.</p><p>You can view your payment from the account settings billing section.</p> <p>You'll also a have a option to download or share your payment receipt from the billing section.</p>"
        }, {
          "slug": "how-to-set-billing-email",
          "title": "How to set billing email?",
          "content": "<p>Your personal account's primary email is where we send receipts and other billing-related communication.</p> <p>Your primary email address is the first email listed in your account email settings. We also use your primary email address as our billing email address.</p> <p>If you'd like to change your billing email you can do it from account settings.</p><p>Your personal account's primary email is where we send receipts and other billing-related communication.</p> <p>Your primary email address is the first email listed in your account email settings. We also use your primary email address as our billing email address.</p> <p>If you'd like to change your billing email you can do it from account settings.</p>"
        }]
      }])
    }
  },
  created() {
    this.selectedSection = this.data.find(item => item.slug === 'account')
  }
})
</script>
<style scoped>
.light_css {
  color: #7367f0;
  background-color: #e8e7fd;
}

.dark_css {
  color: #7367f0;
  background-color: #3a3c64;
}
</style>
