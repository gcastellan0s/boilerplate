<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section ref="el">
            <div class="text-h6 q-mb-md">
              Tour
            </div>
            <q-btn
              color="primary" no-caps
              @click="startTour"
            >
              Start Tour
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {useShepherd} from 'vue-shepherd'
import 'shepherd.js/dist/css/shepherd.css';

export default {
  setup() {
    const tour = useShepherd({
      useModalOverlay: true,
      defaultStepOptions: {
        cancelIcon: {enabled: true},
        modalOverlayOpeningPadding: 5,
        modalOverlayOpeningRadius: 5,
      },
    });

    return {
      tour
    }
  },
  methods: {
    startTour() {
      console.log(document.querySelector('.header'))
      this.tour.addStep(
        {
          id: 'welcome',
          title: 'Welcome',
          arrow: true,
          attachTo: {
            element: document.querySelector('.header'),
            on: 'bottom',
          },
          text: 'Welcome to our tour page, Guide users to the key features of the product.',
          buttons: [
            {
              action: this.tour.cancel,
              classes: 'backBtnClass',
              text: 'Back',
            },
            {
              action: this.tour.next,
              text: 'Next',
              classes: 'nextBtnClass',
            },
          ],
        });
      this.tour.addStep(
        {
          id: 'notification',
          title: 'Notifications',
          arrow: true,
          attachTo: {
            element: document.querySelector('#notification-btn'),
            on: 'bottom',
          },
          text: 'Manage your notifications and stay up-to-date with latest updates.',
          buttons: [
            {
              label: 'Back',
              text: 'Back',
              action: this.tour.back,
              classes: 'backBtnClass',
            },
            {
              label: 'Next',
              text: 'Next',
              action: this.tour.next,
              classes: 'nextBtnClass',
            },
          ],
        });
      this.tour.addStep(
        {
          id: 'footer',
          title: 'Footer',
          arrow: true,
          attachTo: {
            element: document.querySelector('.layout-footer'),
            on: 'bottom',
          },
          text: 'Footer section of the page.',
          buttons: [
            {
              label: 'Back',
              text: 'Back',
              action: this.tour.back,
              classes: 'backBtnClass',
            },
            {
              label: 'Finish',
              text: 'Finish',
              action: this.tour.complete,
              classes: 'nextBtnClass',
            },
          ],
        });
      this.tour.start();
    }
  }
}
</script>
