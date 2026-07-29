export default {
  protected: {},
  public: {
    signIn: "/login",
    home: "/home",
    groupDetail: "/grupos/:id",
    groupSettings: "/grupos/:id/configuracoes",
    joinGroup: "/join-group/:code",
    newGathering: "/grupos/:id/novo-evento",
    editGathering: "/grupos/:id/evento/:gatheringId/editar",
    eventDetails: "/evento/:id",
    eventPayment: "/evento/:id/pagamento",
    paymentSuccess: "/evento/:id/pagamento/sucesso",
  },
};
