import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header className="h-15 flex items-center justify-between px-10 bg-white">
      <div>
        <h1 className="text-2xl tracking-wide font-medium">
          Todo a<span className="text-green-500">pp</span>
        </h1>
      </div>
      <nav>
        <Link to="login">Logout</Link>
      </nav>
    </header>
  );
};

export default Header;
