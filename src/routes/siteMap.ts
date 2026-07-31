export default {
  protected: {
    home: "/home",
    updates: "/updates",
    search: "/search",
    account: "/account",
    groupDetail: "/group/:id",
    groupSettings: "/group/:id/settings",
    newGathering: "/group/:id/gathering/new",
    editGathering: "/group/:id/gathering/:gatheringId/edit",
    eventDetails: "/group/:groupId/gathering/:id",
    eventPayment: "/group/:groupId/gathering/:id/payment",
    paymentSuccess: "/group/:groupId/gathering/:id/payment/success",
  },
  public: {
    signIn: "/login",
    joinGroup: "/join-group/:code",
    impersonate: "/admin/impersonate",
  },
};
