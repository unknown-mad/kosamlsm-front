import { Link } from "react-router-dom";
import kosamLogo from "../assets/images/logos/kosam-logo.png";

const Logo = () => {
  return (
    <Link to="/">
      <img
        src={kosamLogo}
        alt="Kosam Fintech"
        style={{ height: 40 }}
      />
    </Link>
  );
};

export default Logo;
