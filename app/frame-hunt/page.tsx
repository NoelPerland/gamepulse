import Duel from "../duel";
export const dynamic = "force-dynamic";
export const metadata = { title: "Frame Hunt · GamePulse" };
export default function Page() {
  return <Duel mode="frame" day={new Date().toISOString().slice(0,10)} />;
}
