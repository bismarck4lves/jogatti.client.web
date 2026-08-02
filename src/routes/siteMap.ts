export default {
  protected: {
    home: "/home",
    updates: "/updates",
    search: "/search",
    account: "/account",
    groupDetail: "/group/:groupId",
    groupSettings: "/group/:groupId/settings",
    newGathering: "/group/:groupId/gathering/new",
    editGathering: "/group/:groupId/gathering/:gatheringId/edit",
    gatheringHistory: "/group/:groupId/gathering/:gatheringId/history",
    eventDetails: "/group/:groupId/gathering/:gatheringId",
    eventPayment: "/group/:groupId/gathering/:gatheringId/payment",
    paymentSuccess: "/group/:groupId/gathering/:gatheringId/payment/success",
  },
  public: {
    signIn: "/login",
    joinGroup: "/join-group/:code",
    impersonate: "/admin/impersonate",
  },
};
