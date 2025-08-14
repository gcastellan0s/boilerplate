<template>
  <q-page class="q-pa-lg q-mt-md">
    <q-card class="no-shadow card_style" bordered>
      <q-card-section>
        <div class="row q-col-gutter-lg">
          <div class="col-md-12 col-lg-12 col-xs-12 col-sm-12">
            <div class="text-h1 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 1
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 6rem;
                line-height: 1.167;
                font-weight: 300;
              </div>
            </div>

            <div class="text-h2 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 2
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 3.75rem;
                line-height: 1.2;
                font-weight: 300;
              </div>
            </div>

            <div class="text-h3 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 3
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 3rem;
                line-height: 1.167;
                font-weight: 400;
              </div>
            </div>

            <div class="text-h4 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 4
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 2.125rem;
                line-height: 1.235;
                font-weight: 400;
              </div>
            </div>

            <div class="text-h5 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 5
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 1.5rem;
                line-height: 1.334;
                font-weight: 400;
              </div>
            </div>

            <div class="text-h6 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Heading 6
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 1.25rem;
                line-height: 1.6;
                font-weight: 500;
              </div>

            </div>
          </div>
        </div>
      </q-card-section>
    </q-card>

    <q-card class="no-shadow card_style q-mt-md" bordered>
      <q-card-section>
        <div class="row q-col-gutter-lg">
          <div class="col-md-12 col-lg-12 col-xs-12 col-sm-12">


            <div class="text-subtitle-1 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Subtitle 1
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 1rem;
                line-height: 1.75;
                font-weight: 400;
              </div>
            </div>

            <div class="text-subtitle-2 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Subtitle 2
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 0.875rem;
                line-height: 1.57;
                font-weight: 500;
              </div>
            </div>

            <div class="text-body-1 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Body 1
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 1rem;
                line-height: 1.5;
                font-weight: 400;
              </div>
            </div>

            <div class="text-body-2 q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Body 2
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 0.875rem;
                line-height: 1.43;
                font-weight: 400;
              </div>
            </div>

            <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Caption
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 0.75rem;
                line-height: 1.66;
                font-weight: 400;
              </div>
            </div>

            <div class="text-overline" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Overline
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 0.75rem;
                line-height: 2.66;
                font-weight: 400;
              </div>
            </div>

            <div class="text-button q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Text Button
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> font-size: 0.875rem;
                line-height: 2.66;
                font-weight: 500;
              </div>
            </div>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script>
export default {
  name: "Typography"
}
</script>
