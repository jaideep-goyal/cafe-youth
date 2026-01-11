import React, { useState } from "react";
import { menuData } from "../data/menuData";
import "./Menu.css";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", name: "All Items", icon: "🍽️" },
    { id: "starters", name: "Starters", icon: "🍗" },
    { id: "momos", name: "Momos", icon: "🥟" },
    { id: "noodles", name: "Noodles", icon: "🍜" },
    { id: "rice", name: "Rice", icon: "🍚" },
    { id: "burgers", name: "Burgers", icon: "🍔" },
    { id: "beverages", name: "Beverages", icon: "☕" },
  ];

  const getCategoryItems = (categoryId) => {
    switch (categoryId) {
      case "starters":
        return [menuData.nonVegStarters, menuData.vegStarters];
      case "momos":
        return [menuData.momos];
      case "noodles":
        return [menuData.noodles];
      case "rice":
        return [menuData.friedRice];
      case "burgers":
        return [menuData.burgers, menuData.sandwiches, menuData.garlicBreads];
      case "beverages":
        return [menuData.coldCoffee, menuData.quenchers, menuData.shakes];
      default:
        return Object.values(menuData);
    }
  };

  const filteredItems =
    activeCategory === "all"
      ? Object.values(menuData)
      : getCategoryItems(activeCategory);

  return (
    <section id="menu" className="menu">
      <div className="menu-container">
        <div className="section-badge">🍴 Delicious</div>
        <h2 className="section-title">
          Our <span>Menu</span>
        </h2>
        <p className="menu-subtitle">
          Explore our wide variety of delicious offerings
        </p>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for your favorite dish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-btn ${
                activeCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="cat-icon">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((category, index) => (
            <MenuCategory
              key={index}
              category={category}
              searchTerm={searchTerm}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuCategory = ({ category, searchTerm }) => {
  const filteredItems = category.items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (filteredItems.length === 0) return null;

  return (
    <div className="menu-category">
      <div
        className="category-header"
        style={{ borderBottomColor: category.color }}
      >
        <h3>{category.title}</h3>
      </div>
      <div className="menu-items">
        {filteredItems.map((item, idx) => (
          <div key={idx} className="menu-item">
            <div className="item-info">
              <h4>{item.name}</h4>
              {item.price && (
                <span className="price" style={{ color: category.color }}>
                  ₹{item.price}/-
                </span>
              )}
              {item.vegPrice && (
                <div className="dual-price">
                  <span className="price veg" style={{ color: "#7bed9f" }}>
                    <span className="label">Veg</span> ₹{item.vegPrice}/-
                  </span>
                  <span className="price non-veg" style={{ color: "#ff6b35" }}>
                    <span className="label">Non-Veg</span> ₹{item.nonVegPrice}/-
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
