import Dashboard from "./Dashboard";
import AssetOverview from "./AssetOverview";
import Reports from "./Reports";
import Profile from "./Profile";
import Login from "./Login";
import Wallets from "./Wallets";
import Deposit from "./Deposit";
import DepositComplete from "./DepositComplete";
import ChooseAsset from "./ChooseAsset";
import WithdrawFunds from "./WithdrawFunds";
import AuthorizeTransfer from "./AuthorizeTransfer";
import TwoFactorVerification from "./TwoFactorVerification";
import WithdrawalComplete from "./WithdrawalComplete";

export const screens = [
  { id: 27998, slug: "dashboard", title: "Dashboard", group: "Workspace", width: 1440, height: 960, View: Dashboard },
  { id: 27377, slug: "asset-overview", title: "Asset Overview", group: "Workspace", width: 1452, height: 940, View: AssetOverview },
  { id: 27694, slug: "reports", title: "Reports", group: "Workspace", width: 1434, height: 815, View: Reports },
  { id: 27819, slug: "profile", title: "Profile", group: "Workspace", width: 1452, height: 930, View: Profile },
  { id: 31335, slug: "login", title: "Login", group: "Workspace", width: 1440, height: 960, View: Login },
  { id: 28328, slug: "wallets", title: "Wallets", group: "Wallet", width: 1440, height: 960, View: Wallets },
  { id: 28759, slug: "deposit", title: "Deposit", group: "Wallet", width: 1440, height: 960, View: Deposit },
  { id: 29115, slug: "deposit-complete", title: "Deposit Complete", group: "Wallet", width: 1440, height: 960, View: DepositComplete },
  { id: 29461, slug: "choose-asset", title: "Choose Asset", group: "Withdrawal", width: 1440, height: 960, View: ChooseAsset },
  { id: 29825, slug: "withdraw-funds", title: "Withdraw Funds", group: "Withdrawal", width: 1440, height: 960, View: WithdrawFunds },
  { id: 30228, slug: "authorize-transfer", title: "Authorize Transfer", group: "Withdrawal", width: 1440, height: 960, View: AuthorizeTransfer },
  { id: 30606, slug: "two-factor-verification", title: "Two-Factor Verification", group: "Withdrawal", width: 1440, height: 960, View: TwoFactorVerification },
  { id: 30989, slug: "withdrawal-complete", title: "Withdrawal Complete", group: "Withdrawal", width: 1440, height: 960, View: WithdrawalComplete },
];
