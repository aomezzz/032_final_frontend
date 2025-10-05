import React from "react";

const NavBar = () => {
  const menuItems = [
    { name: "Add Book", url: "/add-book", isButton: true },
    { name: "Add Journal", url: "/add-journal", isButton: true },
    { name: "Add Comic", url: "/add-comic", isButton: true },
  ];

  return (
    <nav className="w-full bg-gray-900 shadow-lg rounded-b-xl px-4 py-3 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold text-white hover:text-gray-300 transition-colors"
        >
          Library
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-4">
          {menuItems.map((item) =>
            item.isButton ? (
              <a
                key={item.name}
                href={item.url}
                className="text-white bg-gray-800 hover:bg-gray-700 rounded-md py-2 px-4 font-medium shadow-md hover:shadow-lg transition-all"
              >
                {item.name}
              </a>
            ) : (
              <a
                key={item.name}
                href={item.url}
                className="text-white hover:text-gray-300 font-medium transition-colors"
              >
                {item.name}
              </a>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
