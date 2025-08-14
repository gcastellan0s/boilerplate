<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-stepper
          v-model="step"
          ref="stepper"
          header-nav
          alternative-labels
          color="primary"
          :class="$q.dark.isActive ? 'dark_bg' : ''"
          animated
          class="no-shadow"
        >
          <q-step
            :name="1"
            title="Cart"
            :icon="'img:'+cart"
            :active-icon="'img:'+cart"
            :done-icon="'img:'+cart"
            :done="step > 1"
          >
            <div class="row q-col-gutter-md">
              <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                <q-item :class="$q.dark.isActive ? 'dark_bg_section' : 'bg-green-1'"
                        class="q-pa-md rounded-borders text-green">
                  <q-item-section side top>
                    <q-avatar :class="$q.dark.isActive ? 'dark_bg' : 'bg-white'" class="text-green" size="26px" rounded>
                      <Icon icon="tabler:bookmarks"/>
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-subtitle1 text-weight-medium">
                      Available Offers
                      <div class="text-subtitle2 text-weight-medium q-pt-sm">- 10% Instant
                        Discount on Bank of America Corp Bank Debit and Credit cards
                      </div>
                      <div class="text-subtitle2 text-weight-medium q-pt-sm">- 25% Cashback
                        Voucher of up to $60 on first ever PayPal transaction. TCA
                      </div>
                    </q-item-label>
                  </q-item-section>
                </q-item>
                <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-mt-md text-subtitle2">
                  My Shopping Bag (2 Items)
                </div>
                <div class="q-mt-md">
                  <q-list separator bordered class="rounded-borders">
                    <q-item v-for="item in selectedListing.cartItems">
                      <q-item-section class="q-pr-lg q-pl-sm" avatar top>
                        <q-img style="width: 120px" :src="item.image" alt=""/>
                      </q-item-section>

                      <q-item-section top>
                        <q-item-label lines="1">
                          <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'">{{ item.name }}</span>
                        </q-item-label>
                        <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                                      class="text-subtitle2 text-caption" lines="1">
                          Sold by: <span class="text-primary text-subtitle2">{{ item.seller }}</span>
                          <q-chip v-if="item.inStock" dense square color="green-1" class="text-caption"
                                  text-color="green">
                            In Stock
                          </q-chip>
                          <q-chip v-if="!item.inStock" dense square color="red-1" class="text-caption" text-color="red">
                            Out of Stock
                          </q-chip>
                        </q-item-label>
                        <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                          <q-rating v-model="item.rating" color="orange" icon="star_border" icon-selected="star"
                                    max="5" size="sm"/>
                        </q-item-label>
                        <q-item-label lines="1" class="q-mt-xs text-body2 text-weight-bold text-primary text-uppercase">
                          <q-input dense outlined style="max-width: 130px" v-model="item.quantity"/>
                        </q-item-label>
                      </q-item-section>

                      <q-item-section top side>
                        <div class="q-gutter-xs">
                          <q-btn size="12px" flat dense round icon="close"/>
                        </div>
                        <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-mt-md q-gutter-xs">
                          <span class="text-primary">${{ item.price }}/</span><span
                          style="text-decoration: line-through !important;">${{ item.discountPrice }}</span>
                        </div>
                        <div class="q-mt-md q-gutter-xs">
                          <q-btn class="text-primary bg-deep-purple-1 q-mb-xs" flat no-caps padding="4px 14px">Move To
                            Whishlist
                          </q-btn>
                        </div>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
                <div class="q-mt-md">
                  <q-list dense bordered class="rounded-borders">
                    <q-item>
                      <q-item-section class="cursor-pointer text-primary">Add more products from wishlist
                      </q-item-section>
                      <q-item-section avatar>
                        <q-icon :class="$q.dark.isActive ?'dark_text':'text-grey-8'" name="chevron_right"/>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </div>
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-card class="no-shadow" bordered>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2">
                    Offer
                  </q-card-section>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-pt-none text-subtitle2">
                    <q-input dense outlined>
                      <template v-slot:after>
                        <q-btn no-caps flat class="bg-deep-purple-1 text-primary" label="Apply"/>
                      </template>
                    </q-input>
                  </q-card-section>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-pt-none text-subtitle2">
                    <q-list class="rounded-borders">
                      <q-item :class="$q.dark.isActive ?'dark_bg':'bg-grey-3'" class="q-pa-md rounded-borders">
                        <q-item-section>
                          <q-item-label class="text-subtitle2 text-weight-medium"
                                        :class="$q.dark.isActive ?'dark_text':''">
                            Buying gift for a loved one?
                            <div class="text-caption text-subtitle1 text-weight-medium q-pt-sm"
                                 :class="$q.dark.isActive ?'dark_text':''">Gift wrap
                              and personalized message on card, Only for $2.
                            </div>
                            <div class="text-subtitle2 text-primary cursor-pointer text-weight-medium q-pt-sm"
                                 :class="$q.dark.isActive ?'dark_text':''">
                              Add a gift wrap
                            </div>
                          </q-item-label>
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                  <q-separator/>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2 q-pb-none">
                    Price Details
                  </q-card-section>
                  <q-card-section class="q-px-none q-pb-sm">
                    <q-list dense>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Bag Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Coupon Discount
                        </q-item-section>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''" avatar
                                        class="text-primary cursor-pointer">
                          Apply Coupon
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Order Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Delivery Charges
                        </q-item-section>
                        <q-item-section avatar>
                          <span style="text-decoration: line-through !important;"
                                :class="$q.dark.isActive ?'dark_text':''">$5.00
                          <q-chip dense square color="green-1" class="text-caption"
                                  text-color="green">
                            Free
                          </q-chip></span>
                        </q-item-section>
                      </q-item>
                      <q-separator/>
                      <q-item class="q-mt-sm" :class="$q.dark.isActive ?'dark_text':''">
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                </q-card>
                <q-btn no-caps class="q-mt-sm full-width" @click="$refs.stepper.next()" color="primary"
                       label="Place Order"/>
              </div>
            </div>
          </q-step>

          <q-step
            :name="2"
            title="Address"
            :icon="'img:'+address"
            :active-icon="'img:'+address"
            :done-icon="'img:'+address"
            :done="step > 2"
          >
            <div class="row q-col-gutter-md">
              <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2">
                  Select your preferable address
                </div>
                <div class="row q-col-gutter-md q-mt-xs">
                  <div v-for="item in selectedListing.addresses" class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
                    <q-card @click="selectedAddress = item.value"
                            :style="selectedAddress === item.value? 'border-color: #7367F0':''"
                            class="cursor-pointer no-shadow q-pa-sm"
                            bordered>
                      <div class="row">
                        <div class="col-1">
                          <q-radio v-model="selectedAddress" :val="item.value"/>
                        </div>
                        <div class="col-11">
                          <q-card-section class="q-pt-sm">
                            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                 class="text-capitalize text-subtitle2">
                              {{ item.title }}
                              <q-chip class="float-right" dense square :color="item.color + '-1'"
                                      :text-color="item.color">
                                {{ item.value }}
                              </q-chip>
                            </div>
                            <div class="q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">{{
                                item.desc
                              }}
                            </div>
                            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Mobile: {{
                                item.subtitle
                              }}
                            </div>
                          </q-card-section>
                          <q-separator/>
                          <q-card-actions align="left" class="q-pb-none">
                            <q-btn flat class="card_style" color="primary" no-caps label="Edit"/>
                            <q-btn flat class="card_style" color="primary" no-caps label="Remove"/>
                          </q-card-actions>
                        </div>
                      </div>
                    </q-card>
                  </div>
                </div>
                <q-btn flat class="q-mt-md text-primary" style="background-color: #eae8fd !important" no-caps
                       padding="xs lg">Add New Address
                </q-btn>
                <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-mt-lg text-subtitle2">
                  Choose Delivery Speed
                </div>
                <div>
                  <div class="row q-col-gutter-md q-mt-xs">
                    <div v-for="item in deliverySpeed" class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                      <q-card @click="selectedSpeed = item.type"
                              :style="selectedSpeed === item.type? 'border-color: #7367F0':''"
                              class="cursor-pointer no-shadow q-pa-sm fit"
                              bordered>
                        <q-chip class="absolute-top-right q-ma-sm" dense square color="green-1"
                                v-if="item.chip === 'Free'" text-color="green">
                          {{ item.chip }}
                        </q-chip>
                        <q-chip class="absolute-top-right q-ma-sm" dense square color="grey-3"
                                v-if="item.chip !== 'Free'" text-color="grey">
                          {{ item.chip }}
                        </q-chip>
                        <q-card-section class="q-pa-none text-center">
                          <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                          class="text-capitalize q-pb-sm text-subtitle2">
                            <Icon style="font-size: 20px" :icon="item.icon"/>
                            <br/>
                            {{ item.type }}
                          </q-card-section>
                          <q-card-section class="text-center q-pa-none"
                                          :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                            {{ item.desc }}
                          </q-card-section>
                          <q-card-actions class="q-pa-none text-center" align="center">
                            <q-radio v-model="selectedSpeed" :val="item.type"/>
                          </q-card-actions>
                        </q-card-section>
                      </q-card>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-card class="no-shadow" bordered>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2">
                    Estimated Delivery Date
                  </q-card-section>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-pt-none text-subtitle2">
                    <q-list class="card-list">
                      <q-item class="q-pl-none"
                              v-for="item in selectedListing.cartItems"
                              :key="item.id"
                      >
                        <q-item-section side class="q-pr-sm">
                          <q-img style="width: 60px" :src="item.image" alt=""/>
                        </q-item-section>

                        <q-item-section>
                          <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                            {{ item.name }}
                          </q-item-label>
                          <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
                            {{ item.estimatedDelivery }}
                          </q-item-label>
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                  <q-separator/>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2 q-pb-none">
                    Price Details
                  </q-card-section>
                  <q-card-section class="q-px-none q-pb-sm">
                    <q-list dense>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Order Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Delivery Charges
                        </q-item-section>
                        <q-item-section avatar>
                          <span style="text-decoration: line-through !important;"
                                :class="$q.dark.isActive ?'dark_text':''">$5.00
                          <q-chip dense square color="green-1" class="text-caption"
                                  text-color="green">
                            Free
                          </q-chip></span>
                        </q-item-section>
                      </q-item>
                      <q-separator/>
                      <q-item class="q-mt-sm">
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                </q-card>
                <q-btn no-caps class="q-mt-sm full-width" @click="$refs.stepper.next()" color="primary"
                       label="Place Order"/>
              </div>
            </div>
          </q-step>

          <q-step
            :name="3"
            title="Payment"
            :done="step > 3"
            :icon="'img:'+payment"
            :active-icon="'img:'+payment"
            :done-icon="'img:'+payment"
          >
            <div class="row q-col-gutter-md">
              <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                <q-item :class="$q.dark.isActive ? 'dark_bg_section' : 'bg-green-1'"
                        class="q-pa-md rounded-borders text-green">
                  <q-item-section side top>
                    <q-avatar :class="$q.dark.isActive ? 'dark_bg' : 'bg-white'" class="text-green" size="26px" rounded>
                      <Icon icon="tabler:bookmarks"/>
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-subtitle1 text-weight-medium">
                      Bank Offers
                      <div class="text-subtitle2 text-weight-medium  q-pt-sm">- 10% Instant Discount on Bank
                        of America Corp Bank Debit and Credit cards
                      </div>
                    </q-item-label>
                  </q-item-section>
                </q-item>
                <div class="row q-mt-md">
                  <div class="col-md-8 col-lg-8 col-sm-12 col-xs-12">
                    <q-btn-toggle
                      v-model="selectedPaymentMethod"
                      spread
                      class="my-custom-toggle"
                      no-caps
                      unelevated
                      toggle-color="primary"
                      color="transparent"
                      text-color="grey-7"
                      :options="[
                      {value: 'card', label: 'Card'},
                      {value: 'cash_on_delivery', label: 'Cash On Delivery'},
                      {value: 'gift_card', label: 'Gift Card'}
                    ]"
                    />
                  </div>
                </div>
                <div class="row q-mt-md" v-if="selectedPaymentMethod === 'card'">
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-item class="q-pl-none">
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                        <q-item-label>
                          <q-input v-model="paymentMethod.cardNumber" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
                    <q-item class="q-pl-none">
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name</q-item-label>
                        <q-item-label>
                          <q-input v-model="paymentMethod.name" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-3 col-md-3 col-xs-12 col-sm-12">
                    <q-item>
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expiry</q-item-label>
                        <q-item-label>
                          <q-input v-model="paymentMethod.expiry" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-3 col-md-3 col-xs-12 col-sm-12">
                    <q-item>
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">CVV</q-item-label>
                        <q-item-label>
                          <q-input type="number" v-model="paymentMethod.cvv" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pt-xs">
                    <q-item class="q-pl-none">
                      <q-item-section class="q-pl-none">
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                          <q-toggle size="36px" v-model="paymentMethod.saveForFuture"/>
                          Save Card for future billing?
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pt-xs">
                    <q-btn @click="$refs.stepper.next()" class="q-mr-md" color="primary" no-caps
                           padding="sm lg">Checkout
                    </q-btn>
                    <q-btn flat class="bg-grey-2 text-grey-6" no-caps
                           padding="sm lg">Reset
                    </q-btn>
                  </div>
                </div>
                <div class="row q-mt-md text-grey-7 text-subtitle1" v-if="selectedPaymentMethod === 'cash_on_delivery'">
                  Cash on Delivery is a type of payment method where the recipient make payment for the order at the
                  time of delivery rather than in advance.
                  <q-btn @click="$refs.stepper.next()" class="q-mt-md" color="primary" no-caps
                         padding="6px lg">Pay On Delivery
                  </q-btn>
                </div>
                <div class="row q-mt-md" v-if="selectedPaymentMethod === 'gift_card'">
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-item class="q-pl-none">
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Gift Card Number
                        </q-item-label>
                        <q-item-label>
                          <q-input v-model="paymentMethod.giftCardNumber" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-item class="q-pl-none">
                      <q-item-section>
                        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Guft Card Pin
                        </q-item-label>
                        <q-item-label>
                          <q-input v-model="paymentMethod.giftCardPin" outlined dense hide-bottom-space></q-input>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pt-md">
                    <q-btn @click="$refs.stepper.next()" class="q-mr-md" color="primary" no-caps
                           padding="sm lg">Redeem Gift Card
                    </q-btn>
                  </div>
                </div>
              </div>
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-card class="no-shadow" bordered>
                  <q-card-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2">
                    Price Details
                  </q-card-section>
                  <q-card-section class="q-px-none q-pb-sm">
                    <q-list dense>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Order Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Delivery Charges
                        </q-item-section>
                        <q-item-section avatar>
                          <span style="text-decoration: line-through !important;"
                                :class="$q.dark.isActive ?'dark_text':''">$5.00
                          <q-chip dense square color="green-1" class="text-caption"
                                  text-color="green">
                            Free
                          </q-chip></span>
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                  <q-separator/>
                  <q-card-section class="q-px-none q-pb-sm">
                    <q-list dense>
                      <q-item class="q-mt-sm">
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Total
                        </q-item-section>
                        <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                          ${{ selectedListing.orderAmount }}.00
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                          Deliver to:
                        </q-item-section>
                        <q-item-section avatar>
                          <q-chip dense :dark="false" square style="background-color: #eae8fd !important"
                                  class="text-primary">
                            Home
                          </q-chip>
                        </q-item-section>
                      </q-item>
                      <q-item>
                        <q-item-section class="q-pt-sm q-pb-sm">
                          <q-item-label :class="$q.dark.isActive ?'dark_text':''">{{
                              selectedListing.addresses[0].title
                            }}
                          </q-item-label>
                          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                            {{ selectedListing.addresses[0].desc }}
                          </q-item-label>
                          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                            Mobile:{{ selectedListing.addresses[0].subtitle }}
                          </q-item-label>
                          <q-item-label class="q-pt-md text-primary cursor-pointer text-weight-medium">Change Address
                          </q-item-label>
                        </q-item-section>
                      </q-item>
                    </q-list>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-step>

          <q-step
            :name="4"
            title="Confirmation"
            :icon="'img:'+confirmation"
            :active-icon="'img:'+confirmation"
            :done-icon="'img:'+confirmation"
          >
            <div class="row q-col-gutter-md">
              <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 text-center">
                <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium text-subtitle1">
                  Thank You! 😇
                </div>
                <p class="q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  Your order <span class="text-primary">#1536548131</span> has been placed!
                </p>
                <p class="q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  We sent an email to <span class="text-primary">john.doe@example.com</span> with your order
                  confirmation and receipt.
                  <br>
                  If the email hasn't arrived within two minutes, please check your spam folder to see if the email was
                  routed there.
                </p>
                <p class="q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  <Icon class="q-pt-sm" style="font-size: 24px" icon="tabler:clock"/>
                  Time placed: 25/05/2020 13:35pm
                </p>
              </div>
              <div class="row full-width">
                <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pl-lg q-py-sm"
                     :class="$q.dark.isActive ?'dark_border':'normal_border'">
                  <q-list>
                    <q-item class="q-pa-none">
                      <q-item-section side class="q-px-none q-pr-sm">
                        <Icon style="font-size: 22px" icon="tabler:bookmarks"/>
                      </q-item-section>

                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':''">Icon as avatar
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':''">John Doe (Default)<br>
                        <span :class="$q.dark.isActive ?'dark_text':'text-grey-7'">4135 Parkway Street, Los Angeles, CA, 90017</span>
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                                      class="q-pa-none text-weight-medium">
                        +1234567890
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
                <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pl-lg q-py-sm"
                     :style="'border: 1px solid ' + ($q.dark.isActive ? 'rgba(255, 255, 255, 0.28)' : 'rgba(0, 0, 0, 0.12)')">
                  <q-list>
                    <q-item class="q-pa-none">
                      <q-item-section side class="q-px-none q-pr-sm">
                        <Icon style="font-size: 22px" icon="tabler:bookmarks"/>
                      </q-item-section>

                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':''">Icon as avatar
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':''">John Doe (Default)
                        <span :class="$q.dark.isActive ?'dark_text':'text-grey-7'">4135 Parkway Street, Los Angeles, CA, 90017</span>
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                                      class="q-pa-none text-weight-medium">
                        +1234567890
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
                <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pl-lg q-py-sm"
                     :class="$q.dark.isActive ?'dark_border_right':'normal_border_right'">
                  <q-list>
                    <q-item class="q-pa-none">
                      <q-item-section side class="q-px-none q-pr-sm">
                        <Icon style="font-size: 22px" icon="tabler:bookmarks"/>
                      </q-item-section>

                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':''">Icon as avatar
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section class="q-pa-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Preferred
                        Method:
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none">
                      <q-item-section :class="$q.dark.isActive ?'dark_text':'text-grey-7'"
                                      class="q-pa-none">
                        Standard Delivery <br>
                        ( Normally in 1 Week )
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </div>
              <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12 q-mt-md">
                <q-list separator bordered class="rounded-borders">
                  <q-item v-for="item in selectedListing.cartItems">
                    <q-item-section class="q-pr-lg q-pl-sm" avatar top>
                      <q-img style="width: 80px" :src="item.image" alt=""/>
                    </q-item-section>

                    <q-item-section>
                      <q-item-label lines="1">
                        <span class="text-subtitle2" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">{{
                            item.name
                          }}</span>
                      </q-item-label>
                      <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                                    class="text-subtitle2 text-caption q-pt-sm" lines="1">
                        Sold by: <span class="text-primary text-subtitle2">{{ item.seller }}</span>
                        <q-chip v-if="item.inStock" dense square color="green-1" class="text-caption"
                                text-color="green">
                          In Stock
                        </q-chip>
                        <q-chip v-if="!item.inStock" dense square color="red-1" class="text-caption" text-color="red">
                          Out of Stock
                        </q-chip>
                      </q-item-label>
                    </q-item-section>

                    <q-item-section top side>
                      <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="q-mt-md q-gutter-xs">
                        <span class="text-primary">${{ item.price }}/</span><span
                        style="text-decoration: line-through !important;">${{ item.discountPrice }}</span>
                      </div>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
              <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12 q-mt-md">
                <q-list dense bordered class="rounded-borders q-pt-md">
                  <q-item :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2 q-pb-none">
                    Price Details
                  </q-item>
                  <q-item>
                    <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                      Order Total
                    </q-item-section>
                    <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                      ${{ selectedListing.orderAmount }}.00
                    </q-item-section>
                  </q-item>
                  <q-item class="q-mb-md">
                    <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                      Delivery Charges
                    </q-item-section>
                    <q-item-section avatar>
                          <span :class="$q.dark.isActive ?'dark_text':''"
                                style="text-decoration: line-through !important;">$5.00
                          <q-chip dense square color="green-1" class="text-caption"
                                  text-color="green">
                            Free
                          </q-chip></span>
                    </q-item-section>
                  </q-item>
                  <q-separator/>
                  <q-item class="q-mt-sm">
                    <q-item-section :class="$q.dark.isActive ?'dark_text':''">
                      Total
                    </q-item-section>
                    <q-item-section avatar :class="$q.dark.isActive ?'dark_text':''">
                      ${{ selectedListing.orderAmount }}.00
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </div>
          </q-step>
        </q-stepper>
      </div>
    </div>
  </q-page>
</template>
<script>
import {defineComponent, ref} from 'vue';
import PersonalDetails from "components/cards/WizardExamples/PersonalDetails.vue";
import PropertyDetails from "components/cards/WizardExamples/PropertyDetails.vue";
import PropertyFeatures from "components/cards/WizardExamples/PropertyFeatures.vue";
import PropertyArea from "components/cards/WizardExamples/PropertyArea.vue";
import PriceDetails from "components/cards/WizardExamples/PriceDetails.vue";
import googleHome from '../assets/pages/google-home.png'
import iphone11 from '../assets/pages/iphone-11.png'
import cart from '../assets/svg/cart.svg'
import address from '../assets/svg/address.svg'
import payment from '../assets/svg/payment.svg'
import confirmation from '../assets/svg/confirmation.svg'


export default defineComponent({
  name: 'Checkout',
  components: {PriceDetails, PropertyArea, PropertyFeatures, PropertyDetails, PersonalDetails},
  data() {
    return {
      cart,
      address,
      payment,
      confirmation,
      selectedPaymentMethod: ref('card'),
      paymentMethod: ref({saveForFuture: true}),
      selectedSpeed: ref("Standard"),
      deliverySpeed: ref([{icon: "tabler:user", type: "Standard", desc: "Get your product in 1 Week.", chip: "Free"},
        {icon: "tabler:crown", type: "Express", desc: "Get your product in 3-4 days.", chip: "$10"},
        {icon: "tabler:rocket", type: "Overnight", desc: "Get your product in 1 day.", chip: "$15"}]),
      step: ref(1),
      selectedAddress: ref("home"),
      selectedListing: ref({
        cartItems: [
          {
            id: 1,
            name: 'Google - Google Home - White',
            seller: 'Google',
            inStock: true,
            rating: 4,
            price: 299,
            discountPrice: 359,
            image: googleHome,
            quantity: 1,
            estimatedDelivery: '18th Nov 2021',
          },
          {
            id: 2,
            name: 'Apple iPhone 11 (64GB, Black)',
            seller: 'Apple',
            inStock: true,
            rating: 4,
            price: 899,
            discountPrice: 999,
            image: iphone11,
            quantity: 1,
            estimatedDelivery: '20th Nov 2021',
          },
        ],
        promoCode: '',
        orderAmount: 1198,
        deliveryAddress: 'home',
        deliverySpeed: 'free',
        deliveryCharges: 0,
        addresses: [
          {
            title: 'John Doe (Default)',
            desc: '4135 Parkway Street, Los Angeles, CA, 90017',
            subtitle: '1234567890',
            value: 'home',
            color: 'deep-purple'
          },
          {
            title: 'ACME Inc.',
            desc: '87 Hoffman Avenue, New York, NY, 10016',
            subtitle: '1234567890',
            value: 'office',
            color: 'green'
          },
        ],
      })
    }
  }
})
</script>
<style scoped>
.dark_bg {
  background-color: #2b2c3f !important;
}

.dark_bg_section {
  background-color: #324b50 !important;
}

.normal_border {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  border-left: 1px solid rgba(0, 0, 0, 0.12);
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.dark_border {
  border-top: 1px solid rgba(255, 255, 255, 0.28);
  border-left: 1px solid rgba(255, 255, 255, 0.28);
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
}

.normal_border_right {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  border-right: 1px solid rgba(0, 0, 0, 0.12);
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.dark_border_right {
  border-top: 1px solid rgba(255, 255, 255, 0.28);
  border-right: 1px solid rgba(255, 255, 255, 0.28);
  border-bottom: 1px solid rgba(255, 255, 255, 0.28);
}

.q-stepper__dot {
  background-color: transparent !important;
}
</style>
