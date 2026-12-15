import RiderSplash from "./RiderSplash";
import GetStarted from "./GetStarted";
import MobileNumber from "./MobileNumber";
import VerificationCode from "./VerificationCode";
import Loading from "./Loading";
import EnterEmail from "./EnterEmail";
import Name from "./Name";
import Terms from "./Terms";
import Payment from "./Payment";
import AddCard from "./AddCard";
import TripUpdates from "./TripUpdates";
import Welcome from "./Welcome";
import Home from "./Home";
import ChooseaPlace from "./ChooseaPlace";
import EnterAddress from "./EnterAddress";
import AddressResults from "./AddressResults";
import SavePlace from "./SavePlace";
import SavedPlaces from "./SavedPlaces";
import WhereTo from "./WhereTo";
import ChooseaRide from "./ChooseaRide";
import RideOptions from "./RideOptions";
import ConfirmPickup from "./ConfirmPickup";
import FindingaDriver from "./FindingaDriver";
import DriverMatched from "./DriverMatched";
import TripOverview from "./TripOverview";
import TripConfirmed from "./TripConfirmed";
import SeeRoutes from "./SeeRoutes";
import DriverProfile from "./DriverProfile";
import SwitchRider from "./SwitchRider";
import RequestforOthers from "./RequestforOthers";
import ChooseaRider from "./ChooseaRider";
import NewRider from "./NewRider";
import DriverSplash from "./DriverSplash";
import DriverPhone from "./DriverPhone";
import EarnwithUber from "./EarnwithUber";
import Vehicle from "./Vehicle";
import Language from "./Language";
import DriverWelcome from "./DriverWelcome";
import Licence from "./Licence";
import Go from "./Go";
import GoLive from "./GoLive";
import GoOffline from "./GoOffline";
import Today from "./Today";
import Earnings from "./Earnings";
import Wallet from "./Wallet";
import SidePanel from "./SidePanel";
import EditProfile from "./EditProfile";
import TripRadar from "./TripRadar";
import RideOffer from "./RideOffer";
import StartRide from "./StartRide";
import CompleteRide from "./CompleteRide";
import RiderOptions from "./RiderOptions";
import RateRider from "./RateRider";

export const screens = [
  { id:37523, title:"Rider Splash", slug:"rider-splash", group:"Rider · Getting started", height:844, View:RiderSplash },
  { id:37532, title:"Get Started", slug:"get-started", group:"Rider · Getting started", height:844, View:GetStarted },
  { id:38667, title:"Mobile Number", slug:"mobile-number", group:"Rider · Getting started", height:844, View:MobileNumber },
  { id:39947, title:"Verification Code", slug:"verification-code", group:"Rider · Getting started", height:844, View:VerificationCode },
  { id:39968, title:"Loading", slug:"loading", group:"Rider · Getting started", height:844, View:Loading },
  { id:39972, title:"Enter Email", slug:"enter-email", group:"Rider · Getting started", height:844, View:EnterEmail },
  { id:39990, title:"Name", slug:"name", group:"Rider · Getting started", height:844, View:Name },
  { id:40012, title:"Terms", slug:"terms", group:"Rider · Getting started", height:844, View:Terms },
  { id:40046, title:"Payment", slug:"payment", group:"Rider · Getting started", height:844, View:Payment },
  { id:40089, title:"Add Card", slug:"add-card", group:"Rider · Getting started", height:844, View:AddCard },
  { id:40035, title:"Trip Updates", slug:"trip-updates", group:"Rider · Getting started", height:844, View:TripUpdates },
  { id:37544, title:"Welcome", slug:"welcome", group:"Rider · Getting started", height:844, View:Welcome },
  { id:38586, title:"Home", slug:"home", group:"Rider · Book a ride", height:1051, View:Home },
  { id:37554, title:"Choose a Place", slug:"choose-a-place", group:"Rider · Book a ride", height:844, View:ChooseaPlace },
  { id:38485, title:"Enter Address", slug:"enter-address", group:"Rider · Book a ride", height:844, View:EnterAddress },
  { id:38503, title:"Address Results", slug:"address-results", group:"Rider · Book a ride", height:844, View:AddressResults },
  { id:38557, title:"Save Place", slug:"save-place", group:"Rider · Book a ride", height:844, View:SavePlace },
  { id:37568, title:"Saved Places", slug:"saved-places", group:"Rider · Book a ride", height:844, View:SavedPlaces },
  { id:37590, title:"Where To", slug:"where-to", group:"Rider · Book a ride", height:844, View:WhereTo },
  { id:37673, title:"Choose a Ride", slug:"choose-a-ride", group:"Rider · Book a ride", height:844, View:ChooseaRide },
  { id:38386, title:"Ride Options", slug:"ride-options", group:"Rider · Book a ride", height:844, View:RideOptions },
  { id:38133, title:"Confirm Pickup", slug:"confirm-pickup", group:"Rider · Book a ride", height:844, View:ConfirmPickup },
  { id:38148, title:"Finding a Driver", slug:"finding-a-driver", group:"Rider · Book a ride", height:844, View:FindingaDriver },
  { id:38168, title:"Driver Matched", slug:"driver-matched", group:"Rider · Book a ride", height:844, View:DriverMatched },
  { id:38334, title:"Trip Overview", slug:"trip-overview", group:"Rider · Book a ride", height:844, View:TripOverview },
  { id:38189, title:"Trip Confirmed", slug:"trip-confirmed", group:"Rider · Book a ride", height:1638, View:TripConfirmed },
  { id:37731, title:"See Routes", slug:"see-routes", group:"Rider · Book a ride", height:844, View:SeeRoutes },
  { id:37953, title:"Driver Profile", slug:"driver-profile", group:"Rider · Book a ride", height:844, View:DriverProfile },
  { id:37774, title:"Switch Rider", slug:"switch-rider", group:"Rider · Guest trips", height:844, View:SwitchRider },
  { id:37800, title:"Request for Others", slug:"request-for-others", group:"Rider · Guest trips", height:844, View:RequestforOthers },
  { id:38051, title:"Choose a Rider", slug:"choose-a-rider", group:"Rider · Guest trips", height:844, View:ChooseaRider },
  { id:37821, title:"New Rider", slug:"new-rider", group:"Rider · Guest trips", height:844, View:NewRider },
  { id:37530, title:"Driver Splash", slug:"driver-splash", group:"Driver · Getting started", height:844, View:DriverSplash },
  { id:38811, title:"Driver Phone", slug:"driver-phone", group:"Driver · Getting started", height:844, View:DriverPhone },
  { id:38952, title:"Earn with Uber", slug:"earn-with-uber", group:"Driver · Getting started", height:844, View:EarnwithUber },
  { id:39883, title:"Vehicle", slug:"vehicle", group:"Driver · Getting started", height:844, View:Vehicle },
  { id:38986, title:"Language", slug:"language", group:"Driver · Getting started", height:844, View:Language },
  { id:39815, title:"Driver Welcome", slug:"driver-welcome", group:"Driver · Getting started", height:844, View:DriverWelcome },
  { id:39013, title:"Licence", slug:"licence", group:"Driver · Getting started", height:844, View:Licence },
  { id:39044, title:"Go", slug:"go", group:"Driver · Dashboard", height:844, View:Go },
  { id:39435, title:"Go Live", slug:"go-live", group:"Driver · Dashboard", height:844, View:GoLive },
  { id:39494, title:"Go Offline", slug:"go-offline", group:"Driver · Dashboard", height:844, View:GoOffline },
  { id:39128, title:"Today", slug:"today", group:"Driver · Dashboard", height:844, View:Today },
  { id:39570, title:"Earnings", slug:"earnings", group:"Driver · Dashboard", height:844, View:Earnings },
  { id:39665, title:"Wallet", slug:"wallet", group:"Driver · Dashboard", height:844, View:Wallet },
  { id:39105, title:"Side Panel", slug:"side-panel", group:"Driver · Dashboard", height:844, View:SidePanel },
  { id:37999, title:"Edit Profile", slug:"edit-profile", group:"Driver · Dashboard", height:844, View:EditProfile },
  { id:39195, title:"Trip Radar", slug:"trip-radar", group:"Driver · Trips", height:844, View:TripRadar },
  { id:39304, title:"Ride Offer", slug:"ride-offer", group:"Driver · Trips", height:844, View:RideOffer },
  { id:39372, title:"Start Ride", slug:"start-ride", group:"Driver · Trips", height:844, View:StartRide },
  { id:39332, title:"Complete Ride", slug:"complete-ride", group:"Driver · Trips", height:844, View:CompleteRide },
  { id:39706, title:"Rider Options", slug:"rider-options", group:"Driver · Trips", height:844, View:RiderOptions },
  { id:39412, title:"Rate Rider", slug:"rate-rider", group:"Driver · Trips", height:844, View:RateRider },
];
