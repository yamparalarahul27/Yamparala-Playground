"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Showcase from "@/components/showcase/Showcase";
import {
  AccountNavigation,
  Registration,
  GuestOptions,
  SignIn,
} from "./Account";
import styles from "./freight.module.css";

const steps = [
  "Shipment Details",
  "Location",
  "Optional Services",
  "Quotation",
];
const paths = ["shipment", "location", "services", "quotation"];
const services = [
  [
    "Insurance",
    "Protect your shipment with our comprehensive insurance options, covering potential loss or damage during transit.",
  ],
  [
    "Tracking",
    "Stay informed with real-time tracking updates. Monitor your shipment's progress from origin to destination with ease.",
  ],
  [
    "Expedited Shipping",
    "Need it faster? Choose our expedited shipping service for quicker delivery times and prioritized handling of your shipment.",
  ],
];

type Draft = Record<string, string>;
const FormContext = createContext<{
  values: Draft;
  update: (key: string, value: string) => void;
}>({ values: {}, update: () => {} });
function useField(name: string) {
  const { values, update } = useContext(FormContext);
  return {
    value: values[name] ?? "",
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => update(name, event.target.value),
  };
}

function Layout({
  children,
  locked = false,
}: {
  children: ReactNode;
  locked?: boolean;
}) {
  return (
    <div className="relative size-full bg-white">
      <div inert={locked}>
        <header className="flex h-[83px] items-center justify-between px-[48px] font-medium">
          <a
            href="#home"
            className="flex items-center gap-[6px] text-[24px] font-semibold text-black"
          >
            <span className={styles.logo} />
            FreightQuote
            <span className={styles.flag} />
          </a>
          <div className="flex gap-[40px] text-[#6b7280]">
            <span>Our Services</span>
            <span>Industries</span>
            <span>About Us</span>
            <span>Resources</span>
          </div>
          <div className="flex gap-[12px] text-[14px] text-[#374151]">
            <span className="w-[137px] rounded-[4px] bg-[#f3f4f6] py-[6px] text-center">
              Track Shipment
            </span>
            <a
              href="#guest"
              className="w-[96px] rounded-[4px] bg-[#f3f4f6] py-[6px] text-center"
            >
              Sign In
            </a>
          </div>
        </header>
        <div className={styles.canvas}>{children}</div>
      </div>
      {locked && (
        <>
          <a
            aria-label="Dismiss sign in"
            href="#quotation"
            className="absolute inset-0 bg-black/20"
          />
          <SignIn />
        </>
      )}
    </div>
  );
}

function Home() {
  return (
    <Layout>
      <h1 className="w-[1020px] text-center text-[62px] leading-[80px] font-medium text-[#374151]">
        FreightQuote, your one-stop portal for obtaining competitive air and
        ocean freight rates.
      </h1>
      <a href="#guest" className={styles.start}>
        Get a Quote Now
      </a>
    </Layout>
  );
}

function Guest() {
  return (
    <Layout>
      <AccountNavigation />
      <Registration />
      <GuestOptions />
    </Layout>
  );
}

function Select({
  name,
  options,
  placeholder,
}: {
  name: string;
  options: string[];
  placeholder?: string;
}) {
  const field = useField(name);
  return (
    <select
      aria-label={name}
      {...field}
      className={placeholder ? styles.field : styles.unit}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}

function Entry({ name, hint }: { name: string; hint?: string }) {
  return (
    <input
      className={styles.field}
      aria-label={name}
      inputMode="decimal"
      placeholder={hint ?? name}
      {...useField(name)}
    />
  );
}

function Shipment() {
  const description = useField("Description");
  return (
    <>
      <p>Please provide the details of your shipment.</p>
      <div className="grid grid-cols-2 gap-[24px]">
        <label className={styles.label}>
          Shipment Type*
          <Select
            name="Transport"
            placeholder="Select the mode of transport"
            options={["Air Cargo", "Ocean Freight"]}
          />
        </label>
        <label className={styles.label}>
          Type of Shipment*
          <Select
            name="Packaging"
            placeholder="Choose the type of packaging"
            options={["Boxes", "Pallets", "Containers"]}
          />
        </label>
      </div>
      <div>
        <h3 className={styles.title}>
          Shipment Size <i />
        </h3>
        <div className="mt-[12px] grid grid-cols-2 gap-[24px]">
          <div>
            <div className={styles.row}>Number of Items*</div>
            <Entry name="Items" hint="Enter the number of items" />
          </div>
          <div>
            <div className={styles.row}>
              <span>
                Weight* <i />
              </span>
              <Select name="Weight unit" options={["KG", "LB"]} />
            </div>
            <Entry name="Weight" hint="Enter total weight in kg" />
          </div>
        </div>
        <div className="mt-[12px]">
          <div className={styles.row}>
            Dimension*
            <Select name="Dimension unit" options={["CM", "IN"]} />
          </div>
          <div className="mt-[8px] grid grid-cols-3 gap-[4px]">
            <Entry name="Length" />
            <Entry name="Width" />
            <Entry name="Height" />
          </div>
          <p className="mt-[8px] text-[14px] text-[#4b5563]">
            Ensure that the dimensions include the packaging.
          </p>
        </div>
      </div>
      <div>
        <div className="flex justify-between">
          <h3 className={styles.title}>Item Description</h3>
          <span className="text-[12px] text-[#6b7280]">
            {description.value.length}/150
          </span>
        </div>
        <textarea
          aria-label="Item Description"
          maxLength={150}
          className={styles.field}
          placeholder="Provide a brief description of the items being shipped (e.g., electronics, clothing, documents)."
          {...description}
        />
        <p className="mt-[8px] text-[12px] text-[#4b5563]">
          Briefly describe the items
        </p>
      </div>
    </>
  );
}

function Place({ name }: { name: string }) {
  return (
    <label className={styles.label}>
      <span>
        {name}* <i />
      </span>
      <input
        list="cities"
        placeholder="Search & Select"
        className={styles.field}
        {...useField(name)}
      />
    </label>
  );
}

function Location() {
  return (
    <>
      <p>Specify the origin and destination locations for your shipment.</p>
      <div>
        <Place name="Origin" />
        <div
          className={styles.map}
          role="img"
          aria-label="Map of the shipment area"
        />
      </div>
      <Place name="Destination" />
      <datalist id="cities">
        <option>Hyderabad, India, 500075</option>
        <option>Mumbai, India, 400070</option>
      </datalist>
    </>
  );
}

function Services() {
  const { values, update } = useContext(FormContext);
  return (
    <>
      <p>Enhance your shipment with additional services.</p>
      {services.map(([name, copy]) => (
        <div key={name} className="flex justify-between">
          <div>
            <h3 className={styles.title}>{name}</h3>
            <p className="mt-[4px] w-[600px] text-[12px]">{copy}</p>
          </div>
          <button
            className={styles.toggle}
            role="switch"
            aria-checked={!!values[name]}
            aria-label={name}
            onClick={() => update(name, values[name] ? "" : "Yes")}
          />
        </div>
      ))}
    </>
  );
}

const carriers = [
  ["dhl", 20, "FRE67***", 184],
  ["fedex", 10, "FRE87***", 207],
  ["ups", 30, "FRE97***", 161],
] as const;
function Quotation() {
  const { values } = useContext(FormContext);
  const entries = Object.entries(values).filter(([, value]) => value);
  return (
    <>
      <p>Review your shipment details and get your quote.</p>
      <details className={styles.review}>
        <summary>Review Shipment Details</summary>
        {entries.length ? (
          entries.map(([name, value]) => (
            <p key={name}>
              {name} · {value}
            </p>
          ))
        ) : (
          <a href="#shipment">Add shipment details</a>
        )}
      </details>
      <div className={styles.estimate}>
        <h3 className={styles.title}>Estimated Quote:</h3>
        <div>
          <span>Base Cost:</span>$200
        </div>
        <div>
          <span>Insurance:</span>$20
        </div>
        <div>
          <span>Tracking:</span>$10
        </div>
        <div>
          <span>Total</span>$230
        </div>
      </div>
      <div>
        <h3 className="mb-[12px] text-[14px] font-medium text-[#020d19]">
          Other Options
        </h3>
        <div className={styles.offers}>
          {carriers.map(([logo, discount, code, price]) => (
            <article key={logo}>
              <div
                className="h-[38px] rounded-[4px] bg-cover bg-center"
                style={{
                  width: logo === "ups" ? 35 : 75,
                  backgroundImage: "url(/freightquote/" + logo + ".png)",
                }}
                role="img"
                aria-label={logo.toUpperCase()}
              />
              <div className="flex justify-between">
                <span className="w-[163px] text-[14px]">
                  Apply Freight Promo Code to get {discount}%:
                </span>
                <span className="font-medium">{code}</span>
              </div>
              <div className="font-semibold leading-[24px]">
                <del className="mr-[12px] text-[#a0a0a0] decoration-orange-400">
                  $230
                </del>
                ${price}
              </div>
              <a href="#unlock" className={styles.secondary}>
                Unlock Code
              </a>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

function Quote({ step, locked }: { step: number; locked?: boolean }) {
  const Panel = [Shipment, Location, Services, Quotation][step];
  return (
    <Layout locked={locked}>
      <div className={styles.card}>
        <div className="flex justify-between">
          <h2 className="text-[20px] leading-[28px] font-medium">
            Quote Request
          </h2>
          <a href="#home" aria-label="Close quote" className={styles.close} />
        </div>
        <div
          className="mt-[12px] flex gap-[32px]"
          style={{ height: step === 1 ? 650 : 658 }}
        >
          <nav aria-label="Quote progress" className={styles.progress}>
            {steps.map((name, n) => (
              <a
                key={name}
                href={"#" + paths[n]}
                aria-current={n === step ? "step" : undefined}
                className={n < step ? styles.done : ""}
              >
                <span>{n + 1}</span>
                {name}
              </a>
            ))}
          </nav>
          <div className="flex w-[724px] flex-col justify-between">
            <div className="flex flex-col gap-[24px]">
              <Panel />
            </div>
            <div className="flex h-[52px] items-center gap-[12px]">
              {step < 3 && (
                <a
                  href={"#" + (paths[step - 1] ?? "guest")}
                  className={styles.secondary}
                >
                  Back
                </a>
              )}
              <a
                href={"#" + (paths[step + 1] ?? "unlock")}
                className={styles.primary}
              >
                {step === 3 ? "Sign Up and Save Quote" : "Next"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const screens = [
  { id: 6376, slug: "home", title: "Home", View: Home },
  {
    id: 6829,
    slug: "guest",
    title: "Sign in or continue as guest",
    View: Guest,
  },
  ...steps.map((title, step) => ({
    id: [6553, 7103, 7335, 7564][step],
    slug: paths[step],
    title,
    View: () => <Quote step={step} />,
  })),
  {
    id: 7831,
    slug: "unlock",
    title: "Sign in to unlock",
    View: () => <Quote step={3} locked />,
  },
].map((screen) => ({ ...screen, group: "FreightQuote" }));

export default function FreightQuote() {
  const [values, setValues] = useState<Draft>({});
  function update(key: string, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }
  return (
    <FormContext.Provider value={{ values, update }}>
      <Showcase
        screens={screens}
        height={900}
        name="FreightQuote"
        className={styles.frame}
      />
    </FormContext.Provider>
  );
}
