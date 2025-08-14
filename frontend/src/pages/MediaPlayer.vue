<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Markup equivalent

              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <div class="q-video">
                  <iframe
                    src="https://www.youtube.com/embed/k3_tw44QsZQ?rel=0"
                    frameborder="0"
                    allowfullscreen
                  />
                </div>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Audio

              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <audio class="" id="plyr-audio-player" controls>
                  <source src="https://cdn.plyr.io/static/demo/Kishi_Bashi_-_It_All_Began_With_a_Burst.mp3"
                          type="audio/mp3"/>
                </audio>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Basic
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <video poster="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-HD.jpg" style="border-radius: 12px !important;"
                       id="plyr-video-player" playsinline controls>
                  <source src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-576p.mp4"
                          type="video/mp4"/>
                </video>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import Plyr from 'plyr';
import 'plyr/dist/plyr.css';


export default {
  name: "MediaPlayer",
  components: {},
  mounted() {
    const audioPlayer = new Plyr('#plyr-audio-player');
    const videoPlayer = new Plyr('#plyr-video-player');
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
