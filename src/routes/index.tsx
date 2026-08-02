import { Routes, Route, Navigate } from "react-router-dom";
import siteMap from "./siteMap";
import RequireAuth from "middlewares/RequireAuth";
import RequireGroupMember from "middlewares/RequireGroupMember";
import RequireGroupAdmin from "middlewares/RequireGroupAdmin";
import GuestOnly from "middlewares/GuestOnly";
import Signin from "../pages/Signin";
import EventDetails from "../pages/EventDetails";
import Payment from "../pages/Payment";
import PaymentSuccess from "../pages/PaymentSuccess";
import Home from "../pages/Home";
import GroupDetail from "../pages/GroupDetail";
import GroupSettings from "../pages/GroupSettings";
import NewGathering from "../pages/NewGathering";
import UpdateGathering from "../pages/UpdateGathering";
import GatheringHistory from "../pages/GatheringHistory";
import JoinGroup from "../pages/JoinGroup";
import Impersonate from "../pages/Impersonate";
import Updates from "../pages/Updates";
import Search from "../pages/Search";
import Account from "../pages/Account";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={siteMap.public.signIn} />} />
      <Route path={siteMap.public.joinGroup} element={<JoinGroup />} />
      <Route path={siteMap.public.impersonate} element={<Impersonate />} />

      <Route element={<GuestOnly />}>
        <Route path={siteMap.public.signIn} element={<Signin />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path={siteMap.protected.home} element={<Home />} />
        <Route path={siteMap.protected.updates} element={<Updates />} />
        <Route path={siteMap.protected.search} element={<Search />} />
        <Route path={siteMap.protected.account} element={<Account />} />
        <Route element={<RequireGroupMember />}>
          <Route path={siteMap.protected.groupDetail} element={<GroupDetail />} />
          <Route path={siteMap.protected.groupSettings} element={<GroupSettings />} />
          <Route element={<RequireGroupAdmin />}>
            <Route path={siteMap.protected.newGathering} element={<NewGathering />} />
            <Route path={siteMap.protected.editGathering} element={<UpdateGathering />} />
          </Route>
          <Route path={siteMap.protected.gatheringHistory} element={<GatheringHistory />} />
          <Route path={siteMap.protected.eventDetails} element={<EventDetails />} />
          <Route path={siteMap.protected.eventPayment} element={<Payment />} />
          <Route path={siteMap.protected.paymentSuccess} element={<PaymentSuccess />} />
        </Route>
      </Route>
    </Routes>
  );
}
