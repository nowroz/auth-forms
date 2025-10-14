import NavigationLink from "../navigationLink/NavigationLink";

const navPaths = [
  { id: 1, path: "/", name: "Home" },
  { id: 2, path: "/login", name: "Login" },
  { id: 3, path: "/register", name: "Register" },
];

const Navbar = () => {
  return (
    <nav className="container mx-auto p-4 flex justify-between items-center">
      <h3>Navbar</h3>
      <ul className="flex items-center gap-8">
        {navPaths.map((navPath) => (
          <NavigationLink
            key={navPath.id}
            path={navPath.path}
            name={navPath.name}
          ></NavigationLink>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
