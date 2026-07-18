import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        borderBottom: "1px solid #f3f3f3",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          width: "calc(100% - 48px)",
          maxWidth: "1280px",
          height: "68px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          columnGap: "32px",
        }}
      >
        <div style={{ justifySelf: "start" }}>
          <Logo />
        </div>

        <div style={{ justifySelf: "center" }}>
          <Navigation />
        </div>

        <div style={{ justifySelf: "end" }}>
          <HeaderActions />
        </div>
      </div>
    </header>
  );
}