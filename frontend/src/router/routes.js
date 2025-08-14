const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'apex-chart', component: () => import('pages/ApexChart.vue') },
      { path: 'mail', component: () => import('pages/Mail.vue') },
      { path: 'calendar', component: () => import('pages/Calendar.vue') },
      { path: 'chat', component: () => import('pages/Chat.vue') },
      { path: 'analytics', component: () => import('pages/Analytics.vue') },
      { path: 'crm', component: () => import('pages/CRM.vue') },
      { path: 'ecommerce_dashboard', component: () => import('pages/EcommerceDashboard.vue') },
      { path: 'invoice_list', component: () => import('pages/InvoiceList.vue') },
      { path: 'invoice_preview', component: () => import('pages/InvoicePreview.vue') },
      { path: 'invoice_edit', component: () => import('pages/InvoiceEdit.vue') },
      { path: 'invoice_add', component: () => import('pages/InvoiceAdd.vue') },
      { path: 'academy_dashboard', component: () => import('pages/AcademyDashboard.vue') },
      { path: 'academy_my_course', component: () => import('pages/AcademyMyCourse.vue') },
      { path: 'academy_course_details', component: () => import('pages/AcademyCourseDetails.vue') },
      { path: 'widgets', component: () => import('pages/Widgets.vue') },
      { path: 'advance-card', component: () => import('pages/AdvanceCard.vue') },
      { path: 'card-basic', component: () => import('pages/BasicCard.vue') },
      { path: 'form-layouts', component: () => import('pages/Formlayout.vue') },
      { path: 'form-validations', component: () => import('pages/FormValidations.vue') },
      { path: 'chartjs', component: () => import('pages/Chartjs.vue') },
      { path: 'simple-table', component: () => import('pages/SimpleTable.vue') },
      { path: 'data-table', component: () => import('pages/DataTable.vue') },
      { path: 'textfield', component: () => import('pages/Textboxes.vue') },
      { path: 'textarea', component: () => import('pages/Textarea.vue') },
      { path: 'checkbox', component: () => import('pages/Checkbox.vue') },
      { path: 'roles', component: () => import('pages/Roles.vue') },
      { path: 'permissions', component: () => import('pages/Permissions.vue') },
      { path: 'datetime-picker', component: () => import('pages/DateTimePicker.vue') },
      { path: 'user_list', component: () => import('pages/UserList.vue') },
      { path: 'user_view', component: () => import('pages/UserView.vue') },
      { path: 'file-input', component: () => import('pages/FileInput.vue') },
      { path: 'radio-input', component: () => import('pages/RadioInput.vue') },
      { path: 'rating-input', component: () => import('pages/RatingInput.vue') },
      { path: 'slider', component: () => import('pages/SliderExample.vue') },
      { path: 'datetime-picker', component: () => import('pages/DateTimePicker.vue') },
      { path: 'switch', component: () => import('pages/Switch.vue') },
      { path: 'range-slider', component: () => import('pages/RangeSlider.vue') },
      { path: 'faq', component: () => import('pages/FAQ.vue') },
      { path: 'help-center', component: () => import('pages/HelpCenter.vue') },
      { path: 'help-center-getting-started', component: () => import('pages/HelpCenterGettingStarted.vue') },
      { path: 'pricing', component: () => import('pages/Pricing.vue') },
      { path: 'account-settings', component: () => import('pages/AccountSettings.vue') },
      { path: 'user-profile', component: () => import('pages/UserProfile.vue') },
      { path: 'typography', component: () => import('pages/Typography.vue') },
      { path: 'alert', component: () => import('pages/Alert.vue') },
      { path: 'buttons', component: () => import('pages/Buttons.vue') },
      { path: 'avatar', component: () => import('pages/Avatar.vue') },
      { path: 'chip', component: () => import('pages/Chip.vue') },
      { path: 'progress-circular', component: () => import('pages/ProgressCircular.vue') },
      { path: 'badges', component: () => import('pages/Badges.vue') },
      { path: 'expansion-panel', component: () => import('pages/ExpansionPanel.vue') },
      { path: 'list', component: () => import('pages/Lists.vue') },
      { path: 'menu', component: () => import('pages/Menu.vue') },
      { path: 'pagination', component: () => import('pages/Pagination.vue') },
      { path: 'tooltip', component: () => import('pages/Tooltipw.vue') },
      { path: 'tabs', component: () => import('pages/Tabs.vue') },
      { path: 'snackbar', component: () => import('pages/Snackbar.vue') },
      { path: 'dialog', component: () => import('pages/Dialog.vue') },
      { path: 'timeline', component: () => import('pages/Timeline.vue') },
      { path: 'custom_input', component: () => import('pages/CustomInputs.vue') },
      { path: 'card-statistics', component: () => import('pages/CardStatistics.vue') },
      { path: 'dialog-examples', component: () => import('pages/DialogExamples.vue') },
      { path: 'checkout', component: () => import('pages/Checkout.vue') },
      { path: 'property-listing', component: () => import('pages/PropertyListing.vue') },
      { path: 'create-deal', component: () => import('pages/CreateDeal.vue') },
      { path: 'autocomplete', component: () => import('pages/Autocomplete.vue') },
      { path: 'select', component: () => import('pages/Select.vue') },
      { path: 'icons', component: () => import('pages/Icons.vue') },
      { path: 'action-cards', component: () => import('pages/CardActions.vue') },
      { path: 'tour', component: () => import('pages/Tour.vue') },
      { path: 'map', component: () => import('pages/Maps.vue') },
      { path: 'echarts', component: () => import('pages/Echarts.vue') },
      { path: 'leaflet', component: () => import('pages/Leaflet.vue') },
      { path: 'miscellaneous', component: () => import('pages/Miscellaneous.vue') },
      { path: 'drag_and_drop', component: () => import('pages/DragandDrop.vue') },
      { path: 'scrollbar', component: () => import('pages/Scrollbar.vue') },
      { path: 'treeview', component: () => import('pages/TreeView.vue') },
      { path: 'mediaplayer', component: () => import('pages/MediaPlayer.vue') },
      { path: 'mapbox', component: () => import('pages/Mapbox.vue') },
    ]
  },
  {
    path: '/login_basic',
    component: () => import('pages/LoginBasic.vue')
  },
  {
    path: '/coming-soon',
    component: () => import('pages/ComingSoon.vue')
  },
  {
    path: '/not-found',
    component: () => import('pages/NotFound.vue')
  },
  {
    path: '/not-authorized',
    component: () => import('pages/NotAuthorized.vue')
  },
  {
    path: '/internal-server-error',
    component: () => import('pages/InternalServerError.vue')
  },
  {
    path: '/under-maintenance',
    component: () => import('pages/UnderMaintenance.vue')
  },
  {
    path: '/login_cover',
    component: () => import('pages/LoginCover.vue')
  },
  {
    path: '/register_v1',
    component: () => import('pages/RegisterV1.vue')
  },
  {
    path: '/register_v2',
    component: () => import('pages/RegisterV2.vue')
  },
  {
    path: '/register_multi-steps',
    component: () => import('pages/RegisterMultiSteps.vue')
  },
  {
    path: '/verify_email_v1',
    component: () => import('pages/VerifyEmailV1.vue')
  },
  {
    path: '/verify_email_v2',
    component: () => import('pages/VerifyEmailV2.vue')
  },
  {
    path: '/forgot_password_v1',
    component: () => import('pages/ForgotPasswordV1.vue')
  },
  {
    path: '/forgot_password_v2',
    component: () => import('pages/ForgotPasswordV2.vue')
  },
  {
    path: '/reset_password_v1',
    component: () => import('pages/ResetPasswordV1.vue')
  },
  {
    path: '/reset_password_v2',
    component: () => import('pages/ResetPasswordV2.vue')
  },
  {
    path: '/two_steps_v1',
    component: () => import('pages/TwoStepsV1.vue')
  },
  {
    path: '/two_steps_v2',
    component: () => import('pages/TwoStepsV2.vue')
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
