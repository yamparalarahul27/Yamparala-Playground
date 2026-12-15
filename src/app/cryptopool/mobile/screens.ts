import Checkout from "./Checkout";
import CryptoPoolSelected from "./CryptoPoolSelected";
import PaymentGateway from "./PaymentGateway";
import PaymentForm from "./PaymentForm";
import CurrencyChoice from "./CurrencyChoice";
import PaymentQR from "./PaymentQR";
import PaymentDetails from "./PaymentDetails";
import PartialPayment from "./PartialPayment";
import ExtraPayment from "./ExtraPayment";
import PaymentComplete from "./PaymentComplete";
import MerchantDashboard from "./MerchantDashboard";
import Menu from "./Menu";
import ReceivePayment from "./ReceivePayment";
import ShareLink from "./ShareLink";
import Invoice from "./Invoice";
import APIButton from "./APIButton";
import LinkSent from "./LinkSent";
import RefundRequests from "./RefundRequests";
import Settlement from "./Settlement";
import Profile from "./Profile";
import ProfileInformation from "./ProfileInformation";
import MerchantDetails from "./MerchantDetails";
import PaymentSettings from "./PaymentSettings";
import APISettings from "./APISettings";
import LinkSettings from "./LinkSettings";
import InvoiceSettings from "./InvoiceSettings";
import ShareQR from "./ShareQR";
import WithdrawFlow from "./WithdrawFlow";
import ChooseCurrency from "./ChooseCurrency";
import WithdrawFunds from "./WithdrawFunds";
import WithdrawalComplete from "./WithdrawalComplete";
import AppDashboard from "./AppDashboard";
import WithdrawBalance from "./WithdrawBalance";
import TransactionFees from "./TransactionFees";
import WithdrawalSent from "./WithdrawalSent";

export const screens = [
  { id: 31720, slug: "checkout", title: "Checkout", group: "Checkout", width: 375, height: 812, View: Checkout },
  { id: 31832, slug: "cryptopool-selected", title: "CryptoPool Selected", group: "Checkout", width: 375, height: 812, View: CryptoPoolSelected },
  { id: 31946, slug: "payment-gateway", title: "Payment Gateway", group: "Checkout", width: 375, height: 812, View: PaymentGateway },
  { id: 32004, slug: "payment-form", title: "Payment Form", group: "Checkout", width: 375, height: 812, View: PaymentForm },
  { id: 32022, slug: "currency-choice", title: "Currency Choice", group: "Checkout", width: 375, height: 812, View: CurrencyChoice },
  { id: 32037, slug: "payment-qr", title: "Payment QR", group: "Checkout", width: 375, height: 880, View: PaymentQR },
  { id: 32092, slug: "payment-details", title: "Payment Details", group: "Checkout", width: 375, height: 1192, View: PaymentDetails },
  { id: 32171, slug: "partial-payment", title: "Partial Payment", group: "Checkout", width: 375, height: 812, View: PartialPayment },
  { id: 32236, slug: "extra-payment", title: "Extra Payment", group: "Checkout", width: 375, height: 812, View: ExtraPayment },
  { id: 32301, slug: "payment-complete", title: "Payment Complete", group: "Checkout", width: 375, height: 812, View: PaymentComplete },
  { id: 33056, slug: "merchant-dashboard", title: "Merchant Dashboard", group: "Merchant", width: 375, height: 1485, View: MerchantDashboard },
  { id: 33244, slug: "menu", title: "Menu", group: "Merchant", width: 90, height: 683, View: Menu },
  { id: 32350, slug: "receive-payment", title: "Receive Payment", group: "Merchant", width: 375, height: 833, View: ReceivePayment },
  { id: 32436, slug: "share-link", title: "Share Link", group: "Merchant", width: 375, height: 262, View: ShareLink },
  { id: 32464, slug: "invoice", title: "Invoice", group: "Merchant", width: 375, height: 599, View: Invoice },
  { id: 32559, slug: "api-button", title: "API Button", group: "Merchant", width: 375, height: 559, View: APIButton },
  { id: 32411, slug: "link-sent", title: "Link Sent", group: "Merchant", width: 375, height: 833, View: LinkSent },
  { id: 32676, slug: "refund-requests", title: "Refund Requests", group: "Merchant", width: 375, height: 809, View: RefundRequests },
  { id: 32748, slug: "settlement", title: "Settlement", group: "Merchant", width: 375, height: 809, View: Settlement },
  { id: 33811, slug: "profile", title: "Profile", group: "Profile", width: 375, height: 808, View: Profile },
  { id: 33715, slug: "profile-information", title: "Profile Information", group: "Profile", width: 375, height: 837, View: ProfileInformation },
  { id: 32990, slug: "merchant-details", title: "Merchant Details", group: "Profile", width: 375, height: 809, View: MerchantDetails },
  { id: 33870, slug: "payment-settings", title: "Payment Settings", group: "Profile", width: 375, height: 809, View: PaymentSettings },
  { id: 32910, slug: "api-settings", title: "API Settings", group: "Profile", width: 375, height: 510, View: APISettings },
  { id: 32952, slug: "link-settings", title: "Link Settings", group: "Profile", width: 375, height: 470, View: LinkSettings },
  { id: 32874, slug: "invoice-settings", title: "Invoice Settings", group: "Profile", width: 375, height: 539, View: InvoiceSettings },
  { id: 32851, slug: "share-qr", title: "Share QR", group: "Profile", width: 375, height: 569, View: ShareQR },
  { id: 33341, slug: "withdraw-flow", title: "Withdraw Flow", group: "Merchant Withdrawal", width: 375, height: 812, View: WithdrawFlow },
  { id: 33287, slug: "choose-currency", title: "Choose Currency", group: "Merchant Withdrawal", width: 375, height: 812, View: ChooseCurrency },
  { id: 33386, slug: "withdraw-funds", title: "Withdraw Funds", group: "Merchant Withdrawal", width: 375, height: 812, View: WithdrawFunds },
  { id: 33361, slug: "withdrawal-complete", title: "Withdrawal Complete", group: "Merchant Withdrawal", width: 375, height: 833, View: WithdrawalComplete },
  { id: 33434, slug: "app-dashboard", title: "App Dashboard", group: "App Withdrawal", width: 375, height: 1485, View: AppDashboard },
  { id: 33647, slug: "withdraw-balance", title: "Withdraw Balance", group: "App Withdrawal", width: 375, height: 539, View: WithdrawBalance },
  { id: 33694, slug: "transaction-fees", title: "Transaction Fees", group: "App Withdrawal", width: 293, height: 158, View: TransactionFees },
  { id: 33622, slug: "withdrawal-sent", title: "Withdrawal Sent", group: "App Withdrawal", width: 375, height: 833, View: WithdrawalSent },
];
