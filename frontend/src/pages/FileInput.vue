<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              q-file in its simplest form is used for file input.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-file outlined v-model="file" label="Select File"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Dense</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              q-file in its simplest form is used for file input. Dense
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Default</q-item-label>
                <q-item-label>
                  <q-file dense outlined v-model="file" label="Select File"/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Variant</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              File input components are used for collecting user-provided files.
            </div>
          </q-card-section>
          <div class="row q-mb-md">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outlined</q-item-label>
                  <q-item-label>
                    <q-file outlined v-model="file" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Filled</q-item-label>
                  <q-item-label>
                    <q-file filled v-model="file" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Solo</q-item-label>
                  <q-item-label>
                    <q-file standout="bg-teal shadow-1 text-white" v-model="file" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Plain</q-item-label>
                  <q-item-label>
                    <q-file borderless v-model="file" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Underline</q-item-label>
                  <q-item-label>
                    <q-file v-model="file" dense/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card>
      </div>


      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Multiple</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The q-file can contain multiple files at the same time when using the multiple prop.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Choose Multiple Files
                </q-item-label>
                <q-item-label>
                  <q-file outlined dense v-model="multipleFiles" label="Select Files" multiple/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Accept
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              q-file can restrict file selection to specific types.(.jpg,.png,.jpeg)
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Images Only</q-item-label>
                <q-item-label>
                  <q-file outlined dense v-model="imageFiles" label="Select Images" accept=".jpg,.png,.jpeg" multiple/>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Counter
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              When using the show-size property along with counter, the total number of files and size will be displayed
              under the input.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Images Only</q-item-label>
                <q-item-label>
                  <q-file
                    v-model="file"
                    label="Pick files"
                    outlined dense
                    counter
                    multiple
                  >
                    <template v-slot:before>
                      <Icon icon="tabler:paperclip"/>
                    </template>
                  </q-file>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Prepend icon
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              The q-file has a default before slot that can be set on the component or adjusted globally.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Prepend icon</q-item-label>
                <q-item-label>
                  <q-file
                    v-model="file"
                    label="Pick files"
                    outlined dense
                  >
                    <template v-slot:before>
                      <Icon icon="tabler:camera-filled"/>
                    </template>
                  </q-file>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Selection slot
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Using the selection slot, you can customize the appearance of your input selections.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Images Only</q-item-label>
                <q-item-label>
                  <q-file dense
                          :model-value="files"
                          @update:model-value="updateFiles"
                          outlined
                          multiple
                          :clearable="!isUploading"
                  >
                    <template v-slot:file="{ index, file }">
                      <q-chip
                        class="full-width q-my-xs"
                        :removable="isUploading && uploadProgress[index].percent < 1"
                        square
                        @remove="cancelFile(index)"
                      >
                        <q-linear-progress
                          class="absolute-full full-height"
                          :value="uploadProgress[index].percent"
                          :color="uploadProgress[index].color"
                          track-color="grey-2"
                        />

                        <q-avatar>
                          <q-icon :name="uploadProgress[index].icon"/>
                        </q-avatar>

                        <div class="ellipsis relative-position">
                          {{ file.name }}
                        </div>

                        <q-tooltip>
                          {{ file.name }}
                        </q-tooltip>
                      </q-chip>
                    </template>

                    <template v-slot:after v-if="canUpload">
                      <q-btn
                        color="primary"
                        dense
                        icon="cloud_upload"
                        round
                        @click="upload"
                        :disable="!canUpload"
                        :loading="isUploading"
                      />
                    </template>
                  </q-file>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section>
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Loading
            </div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Use loading prop to displays linear progress bar.
            </div>
          </q-card-section>
          <q-card-section class="q-pa-xs">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Loading</q-item-label>
                <q-item-label>
                  <q-file
                    v-model="file"
                    label="Pick files"
                    outlined dense loading
                  >
                    <template v-slot:before>
                      <Icon icon="tabler:camera-filled"/>
                    </template>
                  </q-file>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent, ref, onBeforeUnmount, computed} from 'vue';

export default defineComponent({
  name: 'FileInput',
  data() {
    return {
      file: null,
      multipleFiles: [],
      imageFiles: [],
    };
  },
  setup() {
    const files = ref(null)
    const uploadProgress = ref([])
    const uploading = ref(null)

    function cleanUp() {
      clearTimeout(uploading.value)
    }

    function updateUploadProgress() {
      let done = true

      uploadProgress.value = uploadProgress.value.map(progress => {
        if (progress.percent === 1 || progress.error === true) {
          return progress
        }

        const percent = Math.min(1, progress.percent + Math.random() / 10)
        const error = percent < 1 && Math.random() > 0.95

        if (error === false && percent < 1 && done === true) {
          done = false
        }

        return {
          ...progress,
          error,
          color: error === true ? 'red-2' : 'green-2',
          percent
        }
      })

      uploading.value = done !== true
        ? setTimeout(updateUploadProgress, 300)
        : null
    }

    onBeforeUnmount(cleanUp)

    return {
      files,
      uploadProgress,
      uploading,

      isUploading: computed(() => uploading.value !== null),
      canUpload: computed(() => files.value !== null),

      cancelFile(index) {
        this.uploadProgress[index] = {
          ...this.uploadProgress[index],
          error: true,
          color: 'orange-2'
        }
      },

      updateFiles(newFiles) {
        files.value = newFiles
        uploadProgress.value = (newFiles || []).map(file => ({
          error: false,
          color: 'green-2',
          percent: 0,
          icon: file.type.indexOf('video/') === 0
            ? 'movie'
            : (file.type.indexOf('image/') === 0
                ? 'photo'
                : (file.type.indexOf('audio/') === 0
                    ? 'audiotrack'
                    : 'insert_drive_file'
                )
            )
        }))
      },

      upload() {
        cleanUp()

        const allDone = uploadProgress.value.every(progress => progress.percent === 1)

        uploadProgress.value = uploadProgress.value.map(progress => ({
          ...progress,
          error: false,
          color: 'green-2',
          percent: allDone === true ? 0 : progress.percent
        }))

        updateUploadProgress()
      }
    }
  }
});
</script>

<style>
.subtitle {
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}
</style>
