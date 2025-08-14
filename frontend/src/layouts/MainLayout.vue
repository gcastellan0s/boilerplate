<template>
  <q-layout view="lHh LpR lff">
    <q-header :class="$q.dark.isActive ? 'q-dark' : 'bg-white'" class="shadow_custom q-mx-lg q-mt-md q-py-sm"
              style="right: 8px; border-radius: 4px">
      <q-toolbar class="no-shadow header">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          color="grey"
          class="custom-border"
          @click="drawer=!drawer"
        />
        <q-toolbar-title class="q-ml-sm">
          <div v-if="!$q.screen.lt.sm">
            <q-input
              placeholder="Search"
              class="custom-border q-pl-sm"
              borderless @click="isUpgrade=true"
              dense
            >
              <template v-slot:before>
                <q-icon class="q-pr-sm" color="grey-8" name="search"/>
              </template>
            </q-input>
          </div>
          <q-icon class="q-pr-sm" color="grey-8" v-else name="search"/>
        </q-toolbar-title>

        <div>
          <q-btn
            class="q-mr-xs" :text-color="$q.dark.isActive ?'grey-5':'grey-8'"
            flat
            round
            @click="$q.dark.toggle()"
            :icon="$q.dark.isActive ? 'nights_stay' : 'wb_sunny'"
          />
          <q-btn round flat color="white">
            <q-avatar size="45px" :text-color="$q.dark.isActive ?'grey-5':'primary'" flat>
              <Icon icon="tabler:language-hiragana"/>
              <q-menu style="border-radius: 12px;border: 1px solid rgba(0, 0, 0, 0.12);" class="no-shadow">
                <q-list>
                  <template v-for="lang in localeOptions">
                    <q-item clickable @click="locale=lang.value" v-close-popup
                            :class="locale==lang.value?'bg-primary text-white':''">
                      <q-item-section>
                        {{ lang.label }}
                      </q-item-section>
                    </q-item>
                  </template>
                </q-list>
              </q-menu>
            </q-avatar>
          </q-btn>
          <q-btn round flat color="white">
            <q-avatar size="45px" :text-color="$q.dark.isActive ?'grey-5':'grey-8'" flat>
              <Icon icon="tabler:category"/>
              <q-menu class="card_style no-shadow" style="border: 1px solid rgba(0, 0, 0, 0.12);">
                <q-card
                  class="no-shadow"
                  style="max-width: 340px; max-height: 560px;"
                >
                  <q-card-section>
                    <div class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Shortcuts

                      <q-btn class="float-right" flat dense v-close-popup>
                        <q-avatar size="35px">
                          <Icon icon="tabler-category-2"/>
                        </q-avatar>
                      </q-btn>
                    </div>
                  </q-card-section>

                  <q-separator/>

                  <div class="row">
                    <div
                      v-for="(shortcut, index) in shortcuts"
                      :key="shortcut.title"
                      class="col-lg-6 col-md-6 col-xs-6 col-sm-6 q-pa-md text-center cursor-pointer shortcut-icon"
                      :class="(index + 1) % 2 ? 'border-e' : ''"
                    >
                      <q-avatar :color="$q.dark.isActive ?'grey-9':'grey-2'" size="48px">
                        <Icon :icon="shortcut.icon"/>
                      </q-avatar>

                      <div class="q-mt-md font-weight-medium" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                        {{ shortcut.title }}
                      </div>
                      <span class="text-sm" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">{{
                          shortcut.subtitle
                        }}</span>
                    </div>
                  </div>
                </q-card>
              </q-menu>
            </q-avatar>
          </q-btn>
          <q-btn round flat color="white" id="notification-btn">
            <q-avatar size="45px" :text-color="$q.dark.isActive ?'grey-5':'grey-8'" flat>
              <Icon icon="tabler:bell-filled"/>
              <q-badge floating color="red">2</q-badge>
              <q-menu class="card_style no-shadow" style="border: 1px solid rgba(0, 0, 0, 0.12);">
                <q-card
                  class="no-shadow"
                  style="min-width: 360px; max-height: 560px;"
                >
                  <q-card-section>
                    <div class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Notifications

                      <q-btn class="float-right" flat dense v-close-popup>
                        <q-avatar size="35px">
                          <Icon icon="tabler-inbox"/>
                        </q-avatar>
                        <q-tooltip>
                          Mark all As Read
                        </q-tooltip>
                      </q-btn>
                    </div>
                  </q-card-section>

                  <q-separator/>
                  <template v-for="(notification, notification_index) in notifications">
                    <q-item @mouseover="selected_item=notification_index" @mouseleave="selected_item=''">
                      <q-item-section avatar>
                        <q-avatar>
                          <img :src="notification.img" alt="">
                        </q-avatar>
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>{{ notification.title }}</q-item-label>
                        <q-item-label caption>{{ notification.subtitle }}</q-item-label>
                        <q-item-label caption>{{ notification.time }}</q-item-label>

                      </q-item-section>
                      <q-item-section side>
                        <q-btn icon="close" v-if="notification_index===selected_item" class="q-mt-xs" flat dense @click="deleteRow(notification)"></q-btn>
                        <q-badge color="primary" class="q-mr-sm" rounded v-if="!notification.isSeen"></q-badge>
                      </q-item-section>
                    </q-item>
                  </template>
                  <q-card-section class="q-pa-xs">
                    <q-btn outline flat no-caps label="View Call Notifications" color="primary"
                           class="full-width"></q-btn>
                  </q-card-section>
                </q-card>
              </q-menu>
            </q-avatar>
          </q-btn>

        </div>

        <div class="q-mx-sm">
          <q-avatar class="cursor-pointer">
            <img src="https://cdn.quasar.dev/img/avatar3.jpg" alt="">

            <q-badge rounded color="green" class="" floating/>
            <q-menu class="no-shadow card_style" style="border: 1px solid rgba(0, 0, 0, 0.12);">
              <q-list style="min-width: 200px" class="no-shadow">
                <q-item clickable v-close-popup>
                  <q-item-section avatar>
                    <q-avatar>
                      <img src="https://cdn.quasar.dev/img/avatar3.jpg" alt="">
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>John Doe</q-item-label>
                    <q-item-label caption>Admin</q-item-label>

                  </q-item-section>
                </q-item>
                <q-separator/>
                <q-item clickable v-close-popup to="/user_view">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:user"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Profile</q-item-section>
                </q-item>
                <q-item clickable v-close-popup to="/account-settings">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:credit-card"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Billing</q-item-section>
                </q-item>
                <q-separator/>
                <q-item clickable v-close-popup to="/help-center">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:help"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Help</q-item-section>
                </q-item>
                <q-item clickable v-close-popup to="/pricing">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:currency-dollar"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Pricing</q-item-section>
                </q-item>
                <q-item clickable v-close-popup to="/faq">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:help"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Faq</q-item-section>
                </q-item>
                <q-item clickable v-close-popup to="/account-settings">
                  <q-item-section side>
                    <q-avatar rounded size="35px">
                      <Icon
                        icon="tabler:settings"
                      />
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>Settings</q-item-section>
                </q-item>
                <q-separator/>
                <q-item @click="$router.push('/login_cover')" clickable v-close-popup>
                  <q-item-section side>
                    <q-avatar rounded size="35px" icon="logout"/>
                  </q-item-section>
                  <q-item-section>Logout</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-avatar>
        </div>

      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawer"
      show-if-above
      :width="290"
      :mini-width="80"
      :mini="!drawer || miniState"
      @click.capture="drawerClick"
      :class="$q.dark.isActive ? '' : 'drawer_cls'"
    >
      <div style="height: calc(100% - 80px);padding:10px;">
        <q-toolbar @click="$router.push('/')" class="cursor-pointer" style="margin-top: 15px">
          <q-avatar rounded>
            <div style="line-height: 0;" class="text-primary">
              <q-avatar size="32px">
                <img v-if="!$q.dark.isActive" alt="" src="https://cdn.quasar.dev/logo-v2/svg/logo.svg"/>
                <img v-else alt="" src="https://cdn.quasar.dev/logo-v2/svg/logo-dark.svg"/>
              </q-avatar>
            </div>
          </q-avatar>

          <q-toolbar-title style="font-size: 1.40rem;letter-spacing: -.5px;" class="text-weight-medium"
                           :class="$q.dark.isActive ? 'dark_text' : 'quasar_color'">
            Quasar Framework
          </q-toolbar-title>
        </q-toolbar>
        <q-scroll-area style="height:100%;">
          <q-list padding>
            <q-expansion-item
              class="overflow-hidden q-mx-sm"
              style="border-radius: 12px"
              icon="drafts"
              :label="$t('Dashboards')"
              group="dashboard"
              :header-class="['/analytics', '/crm', '/ecommerce_dashboard'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                        to="/analytics" exact clickable :class="$q.dark.isActive ? 'dark_text' : ''"
                        v-ripple>
                  <q-item-section avatar>
                    <q-icon name="inbox"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Analytics') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/crm"
                        clickable :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="list"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('CRM') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                        to="/ecommerce_dashboard" exact
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="inbox"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('eCommerce') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>


            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="dashboard"
              :header-class="['/widgets', '/card-basic', '/advance-card','/card-statistics','/action-cards'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Cards')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/widgets" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="widgets"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Widgets') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/card-basic" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="shopping_bag"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Basic') + " " + $t('Cards') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/advance-card" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="redeem"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Advance') + " " + $t('Cards') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/card-statistics" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="medical_information"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Card') + " " + $t('Statistics') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/action-cards" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="view_agenda"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Action') + " " + $t('Cards') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/mail" clickable :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="mail"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Email') }}
              </q-item-section>
            </q-item>

            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/chat" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="message"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Chat') }}
              </q-item-section>
            </q-item>

            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/calendar" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="event"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Calendar') }}
              </q-item-section>
            </q-item>


            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="request_quote"
              :header-class="['/invoice_add', '/invoice_edit', '/invoice_preview', '/invoice_list'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Invoice')"
              group="dashboard"
              expand-icon-class="text-primary"
            >

              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/invoice_list" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="monetization_on"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Invoice') + " " + $t('List') }}
                </q-item-section>
              </q-item>

              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/invoice_preview" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="preview"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Invoice') + " " + $t('Preview') }}
                </q-item-section>
              </q-item>

              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/invoice_edit" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="list"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Invoice') + " " + $t('Edit') }}
                </q-item-section>
              </q-item>

              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/invoice_add" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="add"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Invoice') + " " + $t('Add') }}
                </q-item-section>
              </q-item>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="auto_stories"
              :header-class="['/user_list', 'user_view'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('User')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/user_list"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="grid_view"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('List') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/user_view"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="grid_view"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('View') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="menu_book"
              :header-class="['/autocomplete','/textfield','/textarea','/checkbox','/file-input','/range-slider','/datetime-picker','/rating-input','/radio-input','/slider','/switch','/custom_input', '/select'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Form Elements')"
              group="dashboard"
              expand-icon-class="text-primary"
            >

              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/autocomplete" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="refresh"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Autocomplete') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/textfield" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="edit_document"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Textfield') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/textarea" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="keyboard_alt"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Textarea') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/checkbox" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="check_box"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Checkbox') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/datetime-picker" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="calendar_month"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Datetime Picker') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/file-input" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="file_copy"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('File Input') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/radio-input" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="radio_button_checked"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Radio Input') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/rating-input" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="star"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Rating Input') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/select" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="arrow_drop_down"/>
                </q-item-section>

                <q-item-section>
                  Select
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/slider" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="linear_scale"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Slider') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/switch" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="toggle_on"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Switch') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/range-slider" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="hdr_weak"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Range Slider') }}
                </q-item-section>
              </q-item>
              <q-item class="navigation-item q-mx-sm q-mt-xs"
                      :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/custom_input" clickable
                      :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                <q-item-section avatar>
                  <q-icon name="edit_square"/>
                </q-item-section>

                <q-item-section>
                  {{ $t('Custom Inputs') }}
                </q-item-section>
              </q-item>

            </q-expansion-item>

            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/form-layouts" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="list_alt"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Form Layouts') }}
              </q-item-section>
            </q-item>


            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/form-validations" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="event_available"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Form Validation') }}
              </q-item-section>
            </q-item>

            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/dialog-examples" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="model_training"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Dialog Examples') }}
              </q-item-section>
            </q-item>
            <q-item class="navigation-item q-mx-sm q-mt-xs" :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                    to="/icons" clickable
                    :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
              <q-item-section avatar>
                <q-icon name="format_color_text"/>
              </q-item-section>

              <q-item-section>
                {{ $t('Icons') }}
              </q-item-section>
            </q-item>
            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="article"
              :header-class="['/help-center','/faq','/account-settings', '/user-profile'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Pages')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/help-center"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="table_rows"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Help Center') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/user-profile"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="person"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('User Profile') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/pricing"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="attach_money"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Pricing') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/faq"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="quiz"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('FAQ') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/account-settings"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="settings"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Account Settings') }}
                  </q-item-section>
                </q-item>

                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/coming-soon','/under-maintenance', '/not-found','/not-authorized','/internal-server-error'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Miscellaneous')"
                  group="Miscellaneous"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/coming-soon')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                      <q-icon name="lens" size="10px"/>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Coming Soon') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/under-maintenance')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                      <q-icon name="lens" size="10px"/>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Under Maintenance') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/not-found')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                      <q-icon name="lens" size="10px"/>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Not Found') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/not-authorized')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                      <q-icon name="lens" size="10px"/>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Not Authorized') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/internal-server-error')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                      <q-icon name="lens" size="10px"/>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Internal Server Error') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="table_view"
              :header-class="['/simple-table','/data-table'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Tables')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/simple-table"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="table_rows"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Simple Table') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/data-table"
                        clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="table_view"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Data Table') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>


            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="auto_stories"
              :header-class="['/academy_dashboard','/academy_my_course','/academy_course_details'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Academy')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/academy_dashboard"
                        clickable :class="$q.dark.isActive ? 'dark_text' : ''"
                        v-ripple>
                  <q-item-section avatar>
                    <q-icon name="space_dashboard"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Dashboard') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/academy_my_course"
                        clickable :class="$q.dark.isActive ? 'dark_text' : ''"
                        v-ripple>
                  <q-item-section avatar>
                    <q-icon name="grid_view"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('My Course') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs" :class="$q.dark.isActive ? 'dark_text' : ''"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/academy_course_details"
                        clickable
                        v-ripple>
                  <q-item-section avatar>
                    <q-icon name="grid_view"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Course Details') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="lock"
              :header-class="['/login_basic','/login_cover'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Authentication')"
              group="authentications"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/login_basic','/login_cover'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Login')"
                  group="login"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/login_basic')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Basic') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/login_cover')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Cover') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/register_v1','/register_v2', 'register_multi-steps'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Register')"
                  group="register"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/register_v1')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Register v1') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/register_v2')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Register v2') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/register_multi-steps')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Register Multi-Steps') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/verify_email_v1','/verify_email_v2'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Verify Email')"
                  group="Verify Email"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/verify_email_v1')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Verify Email v1') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/verify_email_v2')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Verify Email v2') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/forgot_password_v1','/forgot_password_v2'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Forgot Password')"
                  group="Forgot Password"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/forgot_password_v1')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Forgot Password v1') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/forgot_password_v2')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Forgot Password v2') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/reset_password_v1','/reset_password_v2'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Reset Password')"
                  group="Reset Password"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/reset_password_v1')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Reset Password v1') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/reset_password_v2')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Reset Password v2') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
                <q-expansion-item
                  class="overflow-hidden q-mx-sm q-mt-xs"
                  style="border-radius: 12px"
                  icon="circle"
                  :header-class="['/two_steps_v1','/two_steps_v2'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
                  :label="$t('Two Steps')"
                  group="Two Steps"
                  expand-icon-class="text-primary"
                >
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/two_steps_v1')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Two Steps v1') }}
                    </q-item-section>
                  </q-item>
                  <q-item class="navigation-item q-ml-sm q-mt-xs"
                          :active-class="$q.dark.isActive ?'dark_active':'tab-active'"
                          @click.native="window.open('/two_steps_v2')"
                          clickable
                          :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                    <q-item-section avatar>
                    </q-item-section>

                    <q-item-section>
                      {{ $t('Two Steps v2') }}
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="chat"
              :header-class="['/property-listing', '/create-deal', '/checkout'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Wizard Examples')"
              group="Wizard Examples"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/Checkout" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="shopping_cart_checkout"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Checkout') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/property-listing" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="add_shopping_cart"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Property Listing') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/create-deal" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="point_of_sale"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Create Deal') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="dashboard"
              :header-class="['/roles', '/permissions'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Roles & Permissions')"
              group="Roles & Permissions"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/roles" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="widgets"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Roles') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/permissions" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="shopping_bag"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Permissions') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="dashboard"
              :header-class="['/alert', '/avatar', '/buttons', '/badges','/expansion-panel', '/chip','/progress-circular',
              '/menu', '/list', '/pagination','/tooltip','/tabs','/dialog', '/treeview'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              :label="$t('Components')"
              group="dashboard"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/alert" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="badge"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Alerts') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/avatar" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="camera"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Avatars') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/buttons" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="dialpad"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Buttons') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/chip" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="memory"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Chip') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/list" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="list"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('List') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/pagination" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="123"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Pagination') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/tooltip" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="build"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Tooltip') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/tabs" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="tab"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Tabs') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/snackbar" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="notifications"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Snackbar') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/timeline" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="timeline"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Timeline') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/menu" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="summarize"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Menu') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/expansion-panel" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="square"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Expansion Panel') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/badges" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="badge"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Badges') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/progress-circular" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="donut_large"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Progress Circular') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/dialog" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="donut_large"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Dialog') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/treeview" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="forest"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Treeview') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              :header-class="['/tour','/map','/leaflet','/miscellaneous', '/drag_and_drop', '/scrollbar', '/mediaplayer'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              icon="extension"
              group="dashboard"
              :label="$t('Extensions')"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/tour" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="tour"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Tour') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/map" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="map"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Maps') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/leaflet" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="nest_eco_leaf"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Leaflet') }}
                  </q-item-section>
                </q-item>
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/miscellaneous" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="send_time_extension"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Miscellaneous') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/drag_and_drop" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="drag_indicator"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Drag & Drop') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/scrollbar" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="gavel"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Scrollbar') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/mediaplayer" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="movie"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Mediaplayer') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>

            <q-separator class="q-my-md q-mx-lg"/>
            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              :header-class="['/apex-chart', '/chartjs', '/echarts'].includes($route.path)?($q.dark.isActive ?'expantion_bg dark_text':'bg-grey-2'):($q.dark.isActive ?'dark_text':'')"
              icon="analytics"
              group="dashboard"
              :label="$t('Charts')"
              expand-icon-class="text-primary"
            >
              <div class="q-pa-none q-ma-none">
                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/apex-chart" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="bar_chart"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Apex Chart') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/chartjs" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="show_chart"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Chartjs') }}
                  </q-item-section>
                </q-item>

                <q-item class="navigation-item q-mx-sm q-mt-xs"
                        :active-class="$q.dark.isActive ?'dark_active':'tab-active'" to="/echarts" clickable
                        :class="$q.dark.isActive ? 'dark_text' : ''" v-ripple>
                  <q-item-section avatar>
                    <q-icon name="analytics"/>
                  </q-item-section>

                  <q-item-section>
                    {{ $t('Echarts') }}
                  </q-item-section>
                </q-item>
              </div>
            </q-expansion-item>
            <q-expansion-item
              class="overflow-hidden q-mx-sm q-mt-xs"
              style="border-radius: 12px"
              icon="menu"
              group="dashboard"
              :header-class="($q.dark.isActive ?'dark_text':'')"
              :label="$t('Menu Levels')"
              expand-icon-class="text-primary"
            >
              <q-item class="q-ml-xl" active-class="q-item-no-link-highlighting">
                <q-item-section>
                  <q-item-label :class="($q.dark.isActive ?'dark_text':'')">{{ $t('Level 1') }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-expansion-item
                :header-inset-level="0.85"
                label="Level 2"
                :header-class="($q.dark.isActive ?'dark_text':'')"
              >
                <q-item class="q-ml-xl" style="margin-left: 55px  !important;"
                        active-class="q-item-no-link-highlighting">
                  <q-item-section>
                    <q-item-label :class="($q.dark.isActive ?'dark_text':'')">{{ $t('Level 2.1') }}</q-item-label>
                  </q-item-section>
                </q-item>
                <q-expansion-item
                  :header-inset-level="1"
                  label="Level 2.2"
                  :header-class="($q.dark.isActive ?'dark_text':'')"
                >
                  <q-item style="margin-left: 65px  !important;" active-class="q-item-no-link-highlighting">
                    <q-item-section>
                      <q-item-label :class="($q.dark.isActive ?'dark_text':'')">{{ $t('Level 2.2.1') }}</q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-item style="margin-left: 65px  !important;" active-class="q-item-no-link-highlighting">
                    <q-item-section>
                      <q-item-label>{{ $t('Level 2.2.2') }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-expansion-item>
              </q-expansion-item>
            </q-expansion-item>
          </q-list>
        </q-scroll-area>
      </div>
      <div class="q-mini-drawer-hide absolute" style="top: 30px; right: -17px">
        <q-btn
          dense
          round
          style="background-color: #696cff;color: white;border: 6px solid #f2f2f7;"
          unelevated
          icon="chevron_left"
          @click="miniState = true"
        />
      </div>
    </q-drawer>

    <q-page-container>
      <q-page class="row no-wrap">
        <div class="col">
          <div class="full-height">
            <q-scroll-area class="col q-pr-sm q-scrollarea--only-vertical full-height" visible>
              <router-view/>
            </q-scroll-area>
          </div>
        </div>
        <q-page-sticky position="bottom-right" :offset="[25, 10]">
          <q-btn :style="btnStyles" label="Buy Now" no-caps text-color="white" type="a"
          href="https://github.com/sponsors/pratik227?frequency=one-time&amount=249"
          />
        </q-page-sticky>
      </q-page>
      <SearchDialog :isUpgrade="isUpgrade" @close="isUpgrade=false"/>
    </q-page-container>

    <q-footer class="bg-transparent layout-footer q-pa-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
      Copyright &copy;
      {{ new Date().getFullYear() }}
      Pratik Patel, Mayur Patel & Mayank Patel

      <span class="float-right q-mr-lg">
        <a href="https://quasar-prime-admin-documentation.netlify.app/" target="_blank" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" style="text-decoration: none">
          Documentation
        </a>
      </span>
    </q-footer>

  </q-layout>
</template>


<script>
import {ref} from 'vue'
import {useI18n} from 'vue-i18n'

import avatar5 from '../assets/avatars/avatar-5.png'
import avatar6 from '../assets/avatars/avatar-6.png'
import avatar4 from '../assets/avatars/avatar-4.png'
import paypal from '../assets/svg/paypal.svg'
import avatar3 from '../assets/avatars/avatar-3.png'
import SearchDialog from "components/cards/Dialog/SearchDialog.vue";

export default {
  components: {SearchDialog},
  setup() {
    const miniState = ref(false)
    const isUpgrade = ref(false)
    const {locale} = useI18n({useScope: 'global'})
    const shortcuts = [
      {
        icon: 'tabler-calendar',
        title: 'Calendar',
        subtitle: 'Appointments',
        to: {name: 'apps-calendar'},
      },
      {
        icon: 'tabler-file',
        title: 'Invoice App',
        subtitle: 'Manage Accounts',
        to: {name: 'apps-invoice-list'},
      },
      {
        icon: 'tabler-user',
        title: 'Users',
        subtitle: 'Manage Users',
        to: {name: 'apps-user-list'},
      },
      {
        icon: 'tabler-layout',
        title: 'Dashboard',
        subtitle: 'Dashboard Analytics',
        to: {name: 'dashboards-analytics'},
      },
      {
        icon: 'tabler-settings',
        title: 'Settings',
        subtitle: 'Account Settings',
        to: {
          name: 'pages-account-settings-tab',
          params: {tab: 'account'},
        },
      },
      {
        icon: 'tabler-help',
        title: 'Help Center',
        subtitle: 'FAQs & Articles',
        to: {name: 'pages-help-center'},
      },
    ]
    return {
      drawer: ref(false),
      window: window,
      miniState,
      locale,
      isUpgrade,
      selected_item:ref(''),
      notifications: ref([
        {
          id: 1,
          img: avatar4,
          title: 'Congratulation Flora! 🎉',
          subtitle: 'Won the monthly best seller badge',
          time: 'Today',
          isSeen: true,
        },
        {
          id: 2,
          img: avatar6,
          text: 'Tom Holland',
          title: 'New user registered.',
          subtitle: '5 hours ago',
          time: 'Yesterday',
          isSeen: false,
        },
        {
          id: 3,
          img: avatar5,
          title: 'New message received 👋🏻',
          subtitle: 'You have 10 unread messages',
          time: '11 Aug',
          isSeen: true,
        },
        {
          id: 4,
          img: paypal,
          title: 'Paypal',
          subtitle: 'Received Payment',
          time: '25 May',
          isSeen: false,
          color: 'error',
        },
        {
          id: 5,
          img: avatar3,
          title: 'Received Order 📦',
          subtitle: 'New order received from john',
          time: '19 Mar',
          isSeen: true,
        },
      ]),
      btnStyles: {
        background: 'linear-gradient(-45deg, #ffa63d, #338aff)',
        borderRadius: '6px',
        fontWeight: 700,
      },
      localeOptions: [
        {value: 'en-US', label: 'English'},
        {value: 'es', label: 'Spanish'},
        {value: 'fr', label: 'French'},
        {value: 'ru', label: 'Russian'},
        {
          value: 'ko',
          label: 'Korean',
        }
      ],
      drawerClick(e) {
        // if in "mini" state and user
        // click on drawer, we switch it to "normal" mode
        if (miniState.value) {
          miniState.value = false

          // notice we have registered an event with capture flag;
          // we need to stop further propagation as this click is
          // intended for switching drawer to "normal" mode only
          e.stopPropagation()
        }
      },
      shortcuts
    }
  },
  methods: {
    deleteRow(row) {
      this.notifications.splice(this.notifications.indexOf(row), 1)
    }
  }
}
</script>

<style>
body {
  background-color: #f3f3f7;
}

body.body--dark {
  background: #232333
}

.q-dark {
  background: #2b2c40 !important;
}

.dark_active {
  background: linear-gradient(72.47deg, rgb(115, 103, 240) 22.16%, rgba(115, 103, 240, 0.7) 76.47%) !important;
  box-shadow: 0 2px 6px rgba(115, 103, 240, 0.48);
  color: #ffffff !important;
}

.tab-active {
  background: linear-gradient(72.47deg, rgb(115,103,240) 22.16%, rgba(115,103,240, 0.7) 76.47%) !important;
  box-shadow: 0 2px 6px rgba(115,103,240, 0.48);
  color: white !important;
}

/* Dark Mode */
@media (prefers-color-scheme: dark) {
  .tab-active {
    background-color: transparent !important;
    color: #aeb0cc !important; /* White text color */
  }
}

.navigation-item {
  border-radius: 5px;
  min-height: 44px !important;
}

.shadow_custom {
  box-shadow: 0 2px 6px 0 rgb(67 89 113 / 12%) !important;
}

.q-scrollarea--only-vertical .q-scrollarea__content {
  width: 100%
}

.drawer_cls {
  background-color: #fff !important;
  color: #697a8d !important;
}

.expantion_bg {
  background-color: #373b51 !important;
}

.quasar_color {
  color: #566a7f
}
</style>
