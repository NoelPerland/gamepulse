import Duel from "../duel";
export const dynamic = "force-dynamic";
export const metadata = { title: "Studio Call · GamePulse" };
export default function Page() {
  return <Duel mode="studio" day={new Date().toISOString().slice(0,10)} />;
}

