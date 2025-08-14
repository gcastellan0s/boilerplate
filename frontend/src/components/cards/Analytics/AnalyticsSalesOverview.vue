<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-pb-none">
      <q-item>
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Sales Summary</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : ''">$87.5k</div>
          </q-item-label>
        </q-item-section>
        <q-item-section top side class="text-warning">
          +18.2%
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-py-none">
      <div class="row">
        <div class="col-6">
          <q-item>
            <q-item-section side>
              <q-avatar
                size="30px" rounded dark
                :style="{'background-color':$q.dark.isActive ?'#314d63' : '#e1f8fc'}" text-color="info"
              >
                <Icon icon="tabler:shopping-bag" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
            <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
              Request
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label class="text-h5" :class="$q.dark.isActive ? 'dark_text' : ''">
                62.2%
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
                6,440
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-6">
          <q-item>
            <q-item-section side>
              <q-avatar
                size="30px" rounded dark
                :style="{'background-color':$q.dark.isActive ?'#3a3c64' : '#e8e7fd'}" text-color="primary"
              >
                <Icon icon="tabler:link" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
            <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
              Calls
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label class="text-h5" :class="$q.dark.isActive ? 'dark_text' : ''">
                25.5%
              </q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
                12,749
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>
      <q-linear-progress rounded size="md" class="q-my-sm"
                  :value="40/100"
                />
    </q-card-section>

  </q-card>
</template>

<script>
export default {
  name: "AnalyticsSalesOverview"
}
</script>

<style scoped>
.text-h5 {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
