// Updated CheckIn frames in walkthrough order. The initial verification card
// is already part of the welcome screen in Figma.
export const additions = [
  [6,"language","Language"],[8,"welcome","Verify number"],[37,"otp","Enter demo code"],
  [38,"resend","Resend code"],[39,"verified","Number verified"],[7,"details","Personal details"],
  [17,"concerns","Health concern"],[18,"symptoms","Symptoms"],[19,"selected","Selected symptoms"],
  [20,"duration","Duration"],[9,"medical","Medical details"],[16,"medication","Add medication"],
  [12,"search","Medication search"],[13,"added","Medication added"],[14,"review","Review medication"],
  [10,"history","Medical history"],[11,"payment","Check-in payment"],[15,"success","Payment complete"],
  [21,"queue","Live waiting room"],[22,"notification","Notifications"],
  [31,"home","Home"],[30,"hospital","Hospital"],[24,"appointments","Appointments"],
  [25,"availability","Doctor availability"],[26,"slot","Selected time"],[27,"confirm","Confirm appointment"],
  [28,"checkout","Appointment payment"],[29,"booked","Booking complete"],[32,"labs","Lab progress"],
  [33,"info","Result details"],[35,"explore","Explore"]
] as const;

export type LinkArea=[string,number,number,number,number,string?];
const row=(slug:string,top:number,height=66):LinkArea=>[slug,12,top,369,height];
const nav=(y:number):LinkArea[]=>[["hospital",0,y,140,72],["home",140,y,112,72],["explore",252,y,141,72]];
const slots:LinkArea[]=[row("appointments",572,52),...nav(1234)];
export const updatedAreas:Record<string,LinkArea[]>={
  language:[row("welcome",375,145)],
  welcome:[row("otp",321,92)],
  otp:[row("verified",486,71),["resend",264,421,106,61,"Show expired code"]],
  resend:[row("verified",486,71),["otp",240,421,132,61,"Resend demo code"]],
  verified:[row("details",494,78)],
  details:[row("concerns",665,68)],
  concerns:[row("symptoms",297,417)],
  symptoms:[row("selected",323,313),row("selected",653,68)],
  selected:[row("symptoms",321,318),row("duration",653,68)],
  duration:[["selected",20,647,151,68],["medical",228,647,150,68]],
  medical:[row("medication",196,131),row("payment",739,74)],
  medication:[row("search",220,81),["history",300,462,93,56,"Done"]],
  search:[row("added",302,127),["review",300,462,93,56,"Done"]],
  added:[row("review",400,120),["review",300,462,93,56,"Done"]],
  review:[row("added",308,79),row("history",644,72)],
  history:[row("review",199,107),row("payment",722,74)],
  payment:[row("success",1153,96)],
  success:[row("queue",537,85)],
  queue:[row("waiting",112,247),row("app",720,101),row("explore",902,302)],
  notification:[row("queue",483,110),row("app",598,113)],
  home:[["notification",312,42,81,65],row("score",117,132),row("medicines",266,188),row("log",692,81),...nav(892)],
  hospital:[row("appointments",109,156),row("labs",279,186),row("insurance",618,267),...nav(1127)],
  appointments:[["availability",301,672,83,83,"New appointment"],row("availability",326,62),["availability",24,620,164,77],["language",195,620,177,77,"Check in"],...nav(1234)],
  availability:[row("slot",352,80),row("slot",468,103),...slots],
  slot:[row("availability",470,97),row("confirm",624,63),...slots],
  confirm:[row("slot",83,262),row("checkout",662,87),...nav(774)],
  checkout:[row("booked",1097,96),...nav(1184)],
  booked:[row("hospital",486,83),...nav(774)],
  labs:[row("results",444,84),row("info",717,258),row("reports",979,225),...nav(1235)],
  info:[row("labs",47,258),row("results",634,144),...nav(811)],
  explore:[row("nearby",108,82),row("labs",458,102),...nav(807)]
};
