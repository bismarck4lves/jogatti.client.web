export default {
  protected: {},
  public: {
    signIn: "/login",
    home: "/home",
    updates: "/updates",
    search: "/search",
    account: "/account",
    groupDetail: "/group/:id",
    groupSettings: "/group/:id/settings",
    joinGroup: "/join-group/:code",
    newGathering: "/group/:id/gathering/new",
    editGathering: "/group/:id/gathering/:gatheringId/edit",
    eventDetails: "/group/:groupId/gathering/:id",
    eventPayment: "/group/:groupId/gathering/:id/payment",
    paymentSuccess: "/group/:groupId/gathering/:id/payment/success",
  },
};
