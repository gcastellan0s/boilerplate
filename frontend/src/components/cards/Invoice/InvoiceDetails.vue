<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card bordered class="card_style no-shadow shadow_custom">
          <q-card-section class="row q-pb-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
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
            <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12 q-mt-lg q-pt-xs">
              <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="text-weight-medium text-h6">INVOICE #ABC123</div>
                Date Issued: <span class="text-weight-medium">November 10, 2023</span><br>
                Due Date: <span class="text-weight-medium">December 10, 2023</span>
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
          <q-card-section class="row q-pa-none" style="border-bottom: 1px solid lightgrey">
            <q-table title-class="text-grey-7 text-h6" flat class="full-width"
                     :rows="data"
                     :columns="columns"
                     :grid="mode==='grid'"
                     :hide-header="mode === 'grid'"
                     :filter="filter"
                     hide-bottom>
              <template v-slot:header="props">
                <q-tr :props="props" style="height: 60px">
                  <q-th
                    v-for="col in props.cols"
                    :key="col.name"
                    :props="props"
                    class="text-weight-bold" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                    style="font-size: 13px"
                  >
                    {{ col.label }}
                  </q-th>
                </q-tr>
              </template>


              <template v-slot:body-cell-item="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <span style="font-size: 16px">{{ props.row.item }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-description="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <span style="font-size: 16px">{{ props.row.description }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-cost="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.cost }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-quantity="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.quantity }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-price="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.price }}</div>
                </q-td>
              </template>

            </q-table>
          </q-card-section>
          <q-card-section class="row q-pb-lg q-pt-lg" style="border-bottom: 1px solid lightgrey">
            <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="q-pb-sm text-weight-medium">Salesperson:<span
                  class="text-weight-regular">Alfie Solomons</span></div>
                Thanks for your business
              </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <div class="text-subtitle1 q-px-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                <div class="row">
                  <div class="col-4 text-right q-pr-md">
                    Subtotal:<br>
                    Discount:<br>
                    Tax:<br>
                    Total:<br>
                  </div>
                  <div class="col-4">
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
                <span class="q-pb-sm text-weight-medium">Note:</span> It was a pleasure working with you and your team.
                We hope you will keep us in mind for future freelance projects. Thank You!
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
  name: "InvoiceDetails",
  data() {
    return {
      select_status: 'Select Status',
      select_show_per_page: '10',
      filter: '',
      data: [
        {
          "item": "Quasar Framework",
          "description": "HTML Admin Template",
          "cost": "$32",
          "quantity": "1",
          "price": "$32.00"
        },
        {
          "item": "Quasar Framework",
          "description": "Angular Admin Template",
          "cost": "$22",
          "quantity": "1",
          "price": "$22.00"
        },
        {
          "item": "Quasar Framework",
          "description": "HTML Admin Template",
          "cost": "$17",
          "quantity": "2",
          "price": "$34.00"
        },
        {
          "item": "Quasar Framework",
          "description": "React Admin Template",
          "cost": "$66",
          "quantity": "1",
          "price": "$66.00"
        }
      ],
      columns: [
        {
          name: "item",
          align: "left",
          label: "ITEM",
          field: "item",
          sortable: false
        },
        {
          name: "description",
          required: true,
          label: "DESCRIPTION",
          align: "left",
          field: "description",
          sortable: false
        },
        {
          name: "cost",
          required: true,
          label: "COST",
          align: "left",
          field: "cost",
          sortable: false
        },
        {
          name: "quantity",
          align: "left",
          label: "QUANTITY",
          field: "quantity",
          sortable: false
        },
        {
          name: "price",
          align: "left",
          label: "PRICE",
          field: "price",
          sortable: false
        }
      ]
    }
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
