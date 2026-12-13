import Nav from "@/components/Nav";
import MenuButton from "@/components/MenuButton";

export default function Header() {
  return (
    <header className="header">
      <div className="brand wrap">
        <div>
          <b className="neon">
            ROB R<span className="flick">U</span>N
          </b>
          <div className="script">guide &amp; motel</div>
        </div>
        <div className="brandright">
          <div className="vacancy">
            <span className="no">NO</span> VACANCY
            <small>非公式 攻略ツール</small>
          </div>
          <MenuButton />
        </div>
      </div>
      <div className="bulbs" />
      <Nav />
    </header>
  );
}
