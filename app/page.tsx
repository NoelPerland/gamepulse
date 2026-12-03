import Duel from "./duel";

export const dynamic = "force-dynamic";

export default function Home() {
  return <Duel day={new Date().toISOString().slice(0, 10)} />;
}
