import RaidClock from "@/components/RaidClock";
import RoutePlanner from "@/components/RoutePlanner";

export default function PlanPage() {
  return (
    <>
      <h1>The Game Plan</h1>
      <p className="sub">どこをどの順で回るか。40分に収まるか、危険に見合うかを出発前に確認</p>
      <RaidClock />
      <RoutePlanner />
    </>
  );
}
