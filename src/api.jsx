import config from "config/config.jsx";
const baseUrl = config.API_BASE_URL;

export const URL = {

      USER_LOGIN: `${baseUrl}/login/loginUser`,
      GET_ALL: `${baseUrl}/customer/get_by_customerId`,
      COLLECTION_LIST : `${baseUrl}/payment/collectionList`,
      OVERDUE_LIST : `${baseUrl}/emi/scheduleList`,
      FULL_DETAILS: `${baseUrl}/customer/full_details`,
      UPDATE_CUSTOMER_DETAILS: `${baseUrl}/customer/customer_update`,
      UPDATE_EMPLOYMENT_DETAILS: `${baseUrl}/employment/update`,
      UPDATE_REFERENCE_DETAILS: `${baseUrl}/reference/update`,
      UPDATE_ADDRESS_DETAILS: `${baseUrl}/address/update_by_customer`,
      LOAN_LIST: `${baseUrl}/loans/details`,
      GET_ALL_EMI: `${baseUrl}/payment/emi_schedule`,
      EMPLOYEE_LIST: `${baseUrl}/login/employees`,
      EDIT_EMPLOYEE: `${baseUrl}/login/updateUserFields`,
      CREATE_EMPLOYEE: `${baseUrl}/login/create`,
      DOCUMENT_GET_ALL: `${baseUrl}/documents/get_all`,
      DISBURSAL_LIST: `${baseUrl}/disbursal/list`,
      DISBURSAL_VIEW: `${baseUrl}/disbursal/disbursal_view`,
      COUNTS: `${baseUrl}/customer/status_counts`,
      LOAN_REJECT: `${baseUrl}/loans/rejected`,


     UPDATE_BANK_DETAILS: `${baseUrl}/bank/update`,
     PRODUCT_LIST: `${baseUrl}/products/details`,
     PRODUCT_CREATE: `${baseUrl}/products/create`,
     PRODUCT_CREATE: `${baseUrl}/products/create`,

     ALL_STATUS_CHANGE: `${baseUrl}/status/update`,
     LOGIN_FEE: `${baseUrl}/api/login-fee/all`,

     REJECT_ON_APP: `${baseUrl}/step-status/reject`,
     RJECT_BY_LOAN: `${baseUrl}/step-status/update-all`,

      GET_USER_LIST: `${baseUrl}/login/users`,
      GET_PRIVILEGE_LIST: `${baseUrl}/privilege/get_all`,
      USER_PRIVILEGE:`${baseUrl}/privilege/get_user_privilege`,
      SET_TITLE: `${baseUrl}/privilege/add_title`,
      SET_SUBTITLE: `${baseUrl}/privilege/add_subtitle`,
      UPDATE_USER_PRIVILEGE: `${baseUrl}/privilege/update_privilege`,
      ASSIGN_BULK_PRIVILEGE: `${baseUrl}/login/assign_bulk_privilege`,
      GET_TODAY_EMI: `${baseUrl}/emi/emiYesterday`,
      CIBIL_VIEW: `${baseUrl}/jsonReport/generate-cibil-pdf`,

      DIGILOCKER_VIEW: `${baseUrl}/jsonReport/digilockerView`,
      ONEMONEY_VIEW: `${baseUrl}/jsonReport/oneMoneySalaryView`,
      DISBURSAL_STATUS: `${baseUrl}/disbursal/Status`,


      REJECT_COMMNET:`${baseUrl}/comment/export/type-1/csv`,

      JUSAPY_MANDATE_REGISTRATION: `${baseUrl}/web/mandates`,
      MANDATE_REGISTRATION_LIST: `${baseUrl}/juspayMandates/registered`,
      RECURRING_PAYMENTS: `${baseUrl}/juspayMandates/execution`,

      PAYMENT_LINK: `${baseUrl}/payin/create-link`,
      PAYMENTS: `${baseUrl}/payments/adjust`,
      COMMENT_ADD: `${baseUrl}/comment/add`,
      DOCUMENT_UPLOAD: `${baseUrl}/documents/upload`,
      UPDATE_DOCUMENT: `${baseUrl}/documents/update`,
      Comment_GET: `${baseUrl}/comment/get`,
      LOAN_AGREEMENT: `${baseUrl}/agreement/generate`,
      KFS_AGREEMENT: `${baseUrl}/kfs-agreement/generate`,

      DISBURSAL_REPORTING: `${baseUrl}/reporting/disbursement_summary`,

      SUCCESS_FUND: `${baseUrl}/disbursal/completed`,
      APPROVE_REQUEST: `${baseUrl}/disbursal/approve`,

      RULE_ENGINE: `${baseUrl}/rule/engine`,
      RERUN_RULE_ENGINE: `${baseUrl}/rule/engine`,
      BRE_ACTION_UPDATE: `${baseUrl}/bre_action/update_status`,
      BRE_RULES: `${baseUrl}/bre/getAll`,
      UPDATE_POLICY: `${baseUrl}/bre/update`,
      REJECT_SUMMERY: `${baseUrl}/bre_action/list_bre_action`,



SEND_NOC:`${baseUrl}/agreements/send-noc`,
LOAN_OUTSTANDING: `${baseUrl}/emi/loan-outstanding`,
      E_SIGN:`${baseUrl}/esign/details`,
      LAT_AND_LONG:`${baseUrl}/api/permission/get`,
      EDIT_SOFT_APPROVAL: `${baseUrl}/soft-approval/edit`,
      UPDATE_STEP_STATUS:`${baseUrl}/soft-approval/update-step-status`,
      REPORTING_PAYMENT_SUMMARY: `${baseUrl}/reporting/payment-summary`,
      DIGILOCKER_ADDRESS: `${baseUrl}/jsonReport/getDigilockerAddress`,
      CUSTOMER_EYE_VIEW: `${baseUrl}/jsonReport/aadhaar_from_digilocker`,
      SoftApprovalList: `${baseUrl}/soft-approval`,

     STATUS_BRE_BUTTON: `${baseUrl}/rule/status`,
     TOGGLE_BRE_BUTTON: `${baseUrl}/rule/toggle`,
     RUN_NOW_BRE_ALL: `${baseUrl}/rule/run-now`,
     BLOCKED_AREA: `${baseUrl}/blocked`,
     RULE_AGENT: `${baseUrl}/policies`,
    OVERDUE_REPORTING: `${baseUrl}/reporting/overdueReporting`,
    BUREAU_REPORTING: `${baseUrl}/reporting/bureauReporting`,
    NOC_GENERATE: `${baseUrl}/noc/generate`,
   SAVE_ONEMONEY: `${baseUrl}/jsonReport/saveOneMoney`,
   EMI_CALCULATE: `${baseUrl}/emi/calculate`,
   CURRENT_LOCATION: `${baseUrl}/location/current`,
   GENERATE_QR: `${baseUrl}/qr/create`,
   GET_QR_CODE: `${baseUrl}/qr/download`,


   

    DISBURSAL_OUTSTANDING_REPORTING: `${baseUrl}/reporting/disbursal-with-outstanding`,

   // Wallet
   WALLET_LIST: `${baseUrl}/wallet/list`,
   WALLET_BALANCE_ADD: `${baseUrl}/wallet/add-balance`,
   WALLET_SEND_OTP: `${baseUrl}/wallet/send-otp`,
   WALLET_VERIFY_OTP: `${baseUrl}/wallet/verify-otp`,
   WALLET_LAST_TRANSACTIONS: `${baseUrl}/wallet/last-transactions`,







      
};
