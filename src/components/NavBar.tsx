import Logo from "../assets/Logo2.svg";
import "./NavBar.css";

export default function NaVbar() {
  return (
    <div className="containerNavBar">
      <img src={Logo} alt="logo" />
    </div>
  );
}
