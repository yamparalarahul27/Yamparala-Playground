import CheckIn from "./CheckIn";

export default function Page(){
  return <CheckIn localAddress={process.env.NEXT_PUBLIC_PREVIEW_HOST}/>;
}
