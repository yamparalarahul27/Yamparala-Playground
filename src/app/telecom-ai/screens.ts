import Dashboard from "./Dashboard";
import Loading from "./Loading";
import NetworkSummary from "./NetworkSummary";
import AlarmReport from "./AlarmReport";
import RevenueUpdate from "./RevenueUpdate";
import YouthOpportunity from "./YouthOpportunity";
import TargetSegment from "./TargetSegment";
import AgeRange from "./AgeRange";
import RevenueTarget from "./RevenueTarget";
import CalculatingPlan from "./CalculatingPlan";
import RecommendedPlan from "./RecommendedPlan";
import CompetitorOverview from "./CompetitorOverview";
import Roaming from "./Roaming";
import Gaming from "./Gaming";
import HeadsetDemand from "./HeadsetDemand";
import PlanDistribution from "./PlanDistribution";
import NetworkConfiguration from "./NetworkConfiguration";
import LaunchApproval from "./LaunchApproval";
import LaunchComplete from "./LaunchComplete";

export const screens=[
  {id:41259,title:"Dashboard",slug:"dashboard",group:"Dashboard",View:Dashboard},
  {id:41377,title:"Loading",slug:"loading",group:"Dashboard",View:Loading},
  {id:41471,title:"Network Summary",slug:"network-summary",group:"Network updates",View:NetworkSummary},
  {id:41582,title:"Alarm Report",slug:"alarm-report",group:"Network updates",View:AlarmReport},
  {id:41710,title:"Revenue Update",slug:"revenue-update",group:"Network updates",View:RevenueUpdate},
  {id:41832,title:"Youth Opportunity",slug:"youth-opportunity",group:"Youth plan",View:YouthOpportunity},
  {id:41952,title:"Target Segment",slug:"target-segment",group:"Youth plan",View:TargetSegment},
  {id:42071,title:"Age Range",slug:"age-range",group:"Youth plan",View:AgeRange},
  {id:42197,title:"Revenue Target",slug:"revenue-target",group:"Youth plan",View:RevenueTarget},
  {id:42316,title:"Calculating Plan",slug:"calculating-plan",group:"Youth plan",View:CalculatingPlan},
  {id:42446,title:"Recommended Plan",slug:"recommended-plan",group:"Youth plan",View:RecommendedPlan},
  {id:42587,title:"Competitor Overview",slug:"competitor-overview",group:"Plan rationale",View:CompetitorOverview},
  {id:42720,title:"Roaming",slug:"roaming",group:"Plan rationale",View:Roaming},
  {id:42864,title:"Gaming",slug:"gaming",group:"Plan rationale",View:Gaming},
  {id:43019,title:"Headset Demand",slug:"headset-demand",group:"Plan rationale",View:HeadsetDemand},
  {id:43181,title:"Plan Distribution",slug:"plan-distribution",group:"Plan rationale",View:PlanDistribution},
  {id:43353,title:"Network Configuration",slug:"network-configuration",group:"Launch",View:NetworkConfiguration},
  {id:43532,title:"Launch Approval",slug:"launch-approval",group:"Launch",View:LaunchApproval},
  {id:43701,title:"Launch Complete",slug:"launch-complete",group:"Launch",View:LaunchComplete},
];
