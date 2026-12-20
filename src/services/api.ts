// Facade over the domain-split API modules. Every public name from the former
// single-file client is re-exported here with identical names and signatures so
// importers keep using `.../services/api` unchanged.
export { getWebSessionId, setWebSessionId, refreshAccessToken } from './api/client';
export {
  loginApi,
  fetchMeApi,
  sendOtpApi,
  verifyOtpApi,
  registerWithPhoneApi,
  confirmPasswordResetApi,
  setPassword,
  changePassword,
} from './api/auth';
export { fetchKPISummary, fetchRevenueTrend, fetchAdvancedAnalytics } from './api/analytics';
export {
  fetchCustomers,
  fetchCustomerDetail,
  addCustomerInteraction,
  createCustomer,
} from './api/customers';
export {
  fetchLatestAdvisory,
  fetchAdvisoryHistory,
  triggerManualAdvisory,
} from './api/advisory';
export {
  uploadSalesFile,
  previewSalesFile,
  getSampleCSV,
  type DuplicateStrategy,
} from './api/ingestion';
export { sendChatMessage, sendChatMessageStream, fetchChatHistory, fetchChatSessions, clearChatHistory } from './api/chat';
export { fetchSalesSuggestions, createInvoice } from './api/sales';
export { fetchInvoices } from './api/invoices';
export {
  fetchSettings,
  deleteAccountApi,
  revokeWebSession,
  revokeAllOtherSessions,
  unlinkTelegramSession,
  fetchBusinessProfile,
  updateBusinessProfile,
  fetchSampleDataApi,
  exportUserDataApi,
  importUserDataApi,
  updateUserProfile,
  sendPhoneOtpApi,
  verifyPhoneOtpApi,
} from './api/settings';
export { fetchBillingOverview } from './api/billing';
export { fetchPublicPlans, fetchPublicPlansConfig } from './api/plans';
export { fetchSchedulePrefs, updateSchedulePrefs } from './api/schedule';
export { submitFeedbackApi, fetchMyFeedbackApi } from './api/feedback';
export {
  fetchAdminStats,
  fetchAdminUsers,
  fetchAdminUserDetail,
  fetchAdminUserTransactions,
  updateAdminUser,
  deleteAdminUser,
  restoreAdminUser,
  fetchAdminErrors,
  fetchAdminPlans,
  fetchAdminUserBilling,
  recordAdminPayment,
  grantAdminCredits,
  adjustAdminWallet,
  fetchAdminFeedback,
  updateAdminFeedbackStatus,
  grantAdminFeedbackReward,
  fetchAdminAlertRecipients,
  createAdminAlertRecipient,
  updateAdminAlertRecipient,
  deleteAdminAlertRecipient,
  sendAdminAlertTest,
  sendAdminAlertBroadcast,
  fetchAdminCandidateUsers,
} from './api/admin';
export {
  fetchCampaignsOverview,
  createCampaign,
  fetchCampaign,
  updateCampaign,
  deleteCampaign,
} from './api/campaigns';
