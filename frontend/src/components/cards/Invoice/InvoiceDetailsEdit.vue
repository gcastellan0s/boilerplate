<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card flat class="shadow_custom">
          <q-card-section class="row q-pb-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
              <q-toolbar style="margin-top: 15px">
                <q-avatar rounded>
                  <div style="line-height: 0;" class="text-primary">
                    <q-avatar size="32px">
                      <img src="https://cdn.quasar.dev/logo-v2/svg/logo.svg" alt=""/>
                    </q-avatar>
                  </div>
                </q-avatar>

                <q-toolbar-title style="color: #566a7f;font-size: 1.40rem;letter-spacing: -.5px;"
                                 class="text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  Quasar
                </q-toolbar-title>
              </q-toolbar>
              <div class="q-px-md text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div>123 Main Street, Suite 456</div>
                <div>San Francisco, CA 94105, USA</div>
                <div>+1 (555) 123 4567, +44 (987) 654 3210</div>
              </div>
            </div>
            <div class="col-lg-4 q-pr-md col-md-4 col-sm-12 col-xs-12 q-mt-lg q-pt-xs">

              <div class="row text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="col-6 text-right text-h5 q-pr-xl q-pt-xs">
                  Invoice
                </div>
                <div class="col-6">
                  <q-input outlined dense model-value="74909" disable>
                    <template v-slot:prepend>
                      <span class="text-subtitle1">#</span>
                    </template>
                  </q-input>
                </div>
              </div>
              <div class="row q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="col-6 text-right q-pr-xl q-pt-xs">
                  Date:
                </div>
                <div class="col-6">
                  <q-input v-model="date" outlined dense>
                  </q-input>
                </div>
              </div>
              <div class="row q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="col-6 text-right q-pr-xl q-pt-xs">
                  Due Date:
                </div>
                <div class="col-6">
                  <q-input v-model="due_date" outlined dense>
                  </q-input>
                </div>
              </div>
            </div>

          </q-card-section>

          <q-card-section class="row q-pb-lg q-pt-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="q-pb-sm text-weight-medium">Invoice To:</div>
                Thomas Shelby<br>
                Shelby Company Limited<br>
                Small Heath, B10 0HF, UK<br>
                718-986-6062<br>
                peakyFBlinders@gmail.com<br>
              </div>
            </div>
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="q-pb-sm text-weight-medium">Bill To:</div>

                <div class="row">
                  <div class="col-4">
                    Total Due:<br>
                    Bank name:<br>
                    Country:<br>
                    IBAN:<br>
                    SWIFT code<br>
                  </div>
                  <div class="col-4">
                    $12,110.55<br>
                    American Bank<br>
                    United States<br>
                    ETD95476213874685<br>
                    BR91905<br>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
          <q-card-section class="q-pa-none q-mt-md q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                          style="border-bottom: 1px solid lightgrey">
            <div class="q-pa-md" v-for="(item, index) in all_items" v-if="!$q.screen.lt.md">
              <div class="row">
                <div class="col-4">Item</div>
                <div class="col-3">Cost</div>
                <div class="col-2 q-pl-md">Qty</div>
                <div class="col-3 q-pl-sm">Price</div>
              </div>

              <div class="row q-mt-sm q-pa-none" style="border: 1px solid lightgrey;border-radius: 5px;">
                <div class="col-4 q-pa-md">
                  <q-select v-model="item.item" style="margin: auto;" color="primary" label-color="primary" outlined
                            dense :options="['App Design','App Customization', 'App Template', 'App Development']"/>
                  <q-input class="q-mt-md" type="textarea" autogrow v-model="item.description" outlined dense></q-input>
                </div>
                <div class="col-3 q-py-md">
                  <q-input class="" v-model="item.cost" placeholder="00" outlined dense></q-input>
                  <div class="q-mt-md">
                    <span>Discount:</span>
                    <span class="q-pl-xs">0%</span>
                    <span class="q-pl-md">0%</span>
                    <span class="q-pl-md">0%</span>
                  </div>
                </div>
                <div class="col-2 q-py-md q-px-md">
                  <q-input v-model="item.quantity" placeholder="1" outlined dense></q-input>
                </div>
                <div class="col-2 q-pl-sm q-pt-md">$24.00</div>
                <div class="col-1 text-center q-pt-sm relative-position" style="border-left: 1px solid lightgrey">
                  <q-icon @click="all_items.splice(index,1)" class="cursor-pointer" size="20px" name="close"></q-icon>

                  <q-avatar class="absolute-bottom cursor-pointer" style="margin: auto;margin-bottom: 8px;" size="35px">
                    <Icon icon="tabler:settings"/>
                  </q-avatar>
                </div>
              </div>
            </div>

            <div class="q-pa-md" v-for="(item, index) in all_items" v-if="$q.screen.lt.md">
              <div class="row q-mt-sm q-pa-none" style="border: 1px solid lightgrey;border-radius: 5px;" >
                <div class="col-lg-10 col-md-10 col-sm-10 col-xs-10 q-pa-md">
                  <div>
                    Item
                  </div>
                  <q-select v-model="item.item" style="margin: auto;" color="primary" label-color="primary" outlined
                            dense :options="['App Design','App Customization', 'App Template', 'App Development']"/>
                  <q-input class="q-mt-md" type="textarea" autogrow v-model="item.description" outlined dense rows="3"></q-input>
                  <div class="q-pt-md">
                    Cost
                  </div>
                  <q-input class="" v-model="item.cost" placeholder="00" outlined dense></q-input>
                  <div class="q-mt-md">
                    <span>Discount:</span>
                    <span class="q-pl-xs">0%</span>
                    <span class="q-pl-md">0%</span>
                    <span class="q-pl-md">0%</span>
                  </div>
                  <div class="q-pt-md">
                    Qty
                  </div>
                  <q-input v-model="item.quantity" placeholder="1" outlined dense></q-input>
                  <div class="q-pt-md">
                    Price
                  </div>
                  $24.00
                </div>
                <div class="col-lg-1 col-md-1 col-sm-1 col-xs-1 text-center q-pt-sm relative-position" style="border-left: 1px solid lightgrey">
                  <q-icon @click="all_items.splice(index,1)" class="cursor-pointer q-ml-sm" size="20px" name="close"></q-icon>

                  <q-avatar class="absolute-bottom cursor-pointer" style="margin: auto;margin-bottom: 8px;" size="35px">
                    <Icon icon="tabler:settings"/>
                  </q-avatar>
                </div>
              </div>
            </div>

            <q-btn @click="all_items.push(obj_item)" color="primary" class="q-pl-md q-ml-md q-mb-lg" no-caps
                   padding="xs lg">Add Item
            </q-btn>
          </q-card-section>
          <q-card-section class="row q-pb-lg q-pt-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="row q-pb-sm">
                  <div class="col-lg-3 col-md-3 col-xs-12 col-sm-12 q-pt-xs">Salesperson:</div>
                  <div class="col-lg-5 col-md-5 col-xs-12 col-sm-12 text-weight-regular">
                    <q-input v-model="salesperson" outlined dense></q-input>
                  </div>
                </div>
                <div class="row q-pb-sm">
                  <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12 q-pt-xs">
                    <q-input v-model="message" outlined dense></q-input>
                  </div>
                </div>

              </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="row">
                  <div class="col-lg-4 col-md-4 col-xs-6 col-sm-6 q-pr-md">
                    Subtotal:<br>
                    Discount:<br>
                    Tax:<br>
                    Total:<br>
                  </div>
                  <div class="col-lg-4 col-md-4 col-xs-6 col-sm-6 text-right">
                    $154.25<br>
                    $00.00<br>
                    $50.00<br>
                    $204.25<br>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
          <q-card-section class="row q-pb-lg q-pt-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="q-pb-sm text-weight-medium">Note:</div>
                <q-input type="textarea" autogrow v-model="message_last" outlined dense></q-input>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: "InvoiceDetailsEdit",
  data() {
    return {
      select_status: 'Select Status',
      select_show_per_page: '10',
      salesperson: 'Edward Crowley',
      message: 'Thanks for your business',
      message_last: 'It was a pleasure working with you and your team. We hope you will keep us in mind for future freelance projects. Thank You!',
      date: '2023-09-10',
      due_date: '2023-09-15',
      filter: '',
      obj_item: {
        item: "App Customization",
        description: "Designed UI kit & app pages.\n\n",
        cost: "24",
        quantity: "1",
        price: '24.00'
      },
      all_items: []
    }
  },
  created() {
    this.all_items.push(this.obj_item);
  }
}
</script>

<style>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.q-table__top {
  border-bottom: 1px solid lightgrey;
}
</style>
