import { Routes, Route, Navigate } from "react-router-dom";
import siteMap from "./siteMap";
import RequireAuth from "./RequireAuth";
import GuestOnly from "./GuestOnly";
import Signin from "../pages/Signin";
import EventDetails from "../pages/EventDetails";
import Payment from "../pages/Payment";
import PaymentSuccess from "../pages/PaymentSuccess";
import Home from "../pages/Home";
import GroupDetail from "../pages/GroupDetail";
import GroupSettings from "../pages/GroupSettings";
import NewGathering from "../pages/NewGathering";
import UpdateGathering from "../pages/UpdateGathering";
import JoinGroup from "../pages/JoinGroup";
import Updates from "../pages/Updates";
import Search from "../pages/Search";
import Account from "../pages/Account";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={siteMap.public.signIn} />} />
      <Route path={siteMap.public.joinGroup} element={<JoinGroup />} />

      <Route element={<GuestOnly />}>
        <Route path={siteMap.public.signIn} element={<Signin />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path={siteMap.public.home} element={<Home />} />
        <Route path={siteMap.public.updates} element={<Updates />} />
        <Route path={siteMap.public.search} element={<Search />} />
        <Route path={siteMap.public.account} element={<Account />} />
        <Route path={siteMap.public.groupDetail} element={<GroupDetail />} />
        <Route path={siteMap.public.groupSettings} element={<GroupSettings />} />
        <Route path={siteMap.public.newGathering} element={<NewGathering />} />
        <Route path={siteMap.public.editGathering} element={<UpdateGathering />} />
        <Route path={siteMap.public.eventDetails} element={<EventDetails />} />
        <Route path={siteMap.public.eventPayment} element={<Payment />} />
        <Route path={siteMap.public.paymentSuccess} element={<PaymentSuccess />} />
      </Route>
    </Routes>
  );
}
