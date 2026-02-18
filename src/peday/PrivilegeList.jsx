const getPrivilegeList = () => {
  const privilege = JSON.parse(localStorage.getItem("privilege") || "{}");
  return {
    Login: !!privilege["32TMN5JG"],
    customerDetailsView: !!privilege["4XOZPPXG"],
    loanDetailsView: !!privilege["66NEFO0J"],
    disbursementDetailsView: !!privilege["5TC4NKON"],
    customerDocumentsView: !!privilege["B9O0PMVE"],
    addProductView: !!privilege["0AO9S7HI"],


    productTabView: !!privilege["H5V9VN0T"],
    creditTabView: !!privilege["THA21NFK"],
    employeeTabView: !!privilege["ZND65G0H"],
    todayEmiTabView: !!privilege["JS55B2XW"],
    overDewTabView: !!privilege["N0UEATFY"],
    customerTabView: !!privilege["AUIU0K08"],
    loanTabView: !!privilege["TV1M7XWP"],
    rejectTabView: !!privilege["PAJPALAG"],
    collectionTabView: !!privilege["E2VPNFMX"],
    disbursementTabView: !!privilege["3VJZ3DKS"],
    privilegeTabView: !!privilege["MJ7L3MGJ"],
    addEmployeeTabView: !!privilege["5VDYYIFJ"],
    paymentTabView: !!privilege["FFHF26Q8"],
    reportingTabView: !!privilege["Q8VWM6XT"],
    payoutRequestTabView: !!privilege["JLQSXWYQ"],

    blockTabView: !!privilege["Q8W7616P"],
    breButtonView: !!privilege["R56ANDEQ"],
    LoginTabView: !!privilege["564JW89Z"],
    appStatusView: !!privilege["MU23F1DV"],
    emiCalculateTabView: !!privilege["ZKIITIQV"],


    
    productEdit: privilege["WDU2QSMM"] === 2,
    employeeEdit: privilege["2KQGMEZO"] === 2,
    personalDetailsEdit: privilege["TT6L1YQR"] === 2,
    currentAddressEdit: privilege["L5CK7CNF"] === 2,
    permanenetAddressEdit: privilege["JREC9IAE"] === 2,
    referenceDetailsEdit: privilege["IENCF259"] === 2,
    professionalDetailsEdit: privilege["O91UNDIA"] === 2,
    bankDetailsEdit: privilege["WJ1TNNKX"] === 2,
    statusEdit: privilege["9V12O7ZU"] === 2,

    overdewActionColumn: !!privilege["NHTCRM0O"],
    uploadSalarySlip: !!privilege["R1XFXYPR"],
    breView: !!privilege["RFLZJLIP"],

    MandateRegistrationView: !!privilege["S5GX3UHE"]


  };
};

export default getPrivilegeList;

