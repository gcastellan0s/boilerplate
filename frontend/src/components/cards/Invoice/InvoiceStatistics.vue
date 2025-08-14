<template>
  <q-card style="height: 100%" class="shadow_custom box q-pa-none q-ma-none">
    <q-card-section class="">
      <div class="row">
        <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
          <q-item style="border-right: 1px solid lightgrey;">

            <q-item-section>
              <q-item-label class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                42
              </q-item-label>
              <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Customers
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :color="$q.dark.isActive ? 'grey-8':'grey-3'"
              >
                <Icon icon="tabler:user" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
          <q-item style="border-right: 1px solid lightgrey;">

            <q-item-section>
              <q-item-label class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                245
              </q-item-label>
              <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Transactions
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :color="$q.dark.isActive ? 'grey-8':'grey-3'"
              >
                <Icon icon="tabler:file-invoice" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
          <q-item style="border-right: 1px solid lightgrey;">

            <q-item-section>
              <q-item-label class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                $2,460
              </q-item-label>
              <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Transaction Value
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :color="$q.dark.isActive ? 'grey-8':'grey-3'"
              >
                <Icon icon="tabler:checks" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">

          <q-item>

            <q-item-section>
              <q-item-label class="text-h4" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                $1,234.56
              </q-item-label>
              <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Outstanding Balance
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :color="$q.dark.isActive ? 'grey-8':'grey-3'"
              >
                <Icon icon="tabler:circle-off" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "InvoiceStatistics"
}
</script>

<style scoped>
.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
