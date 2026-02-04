import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../style/Schemas.css'

const Schemas = () => {
    // Array to keep code clean and easily expandable
    const categories = [
        { name: "Education Schemes", path: "/user/schemes/education" },
        { name: "Health Schemes", path: "/user/schemes/health" },
        { name: "Agriculture Schemes", path: "/user/schemes/agriculture" },
        { name: "Employment Schemes", path: "/user/schemes/employment" },
    ];

    return (
        <section className="schemes-hero">
            <h1 className="schemes-hero__title">Government Schemes</h1>

            {/* CATEGORY TABS */}
            <div className="schemes-tabs">
                {categories.map((cat, index) => (
                    <NavLink 
                        key={index}
                        to={cat.path} 
                        className={({ isActive }) => 
                            isActive ? "schemes-tab active-tab" : "schemes-tab"
                        }
                    >
                        {cat.name}
                    </NavLink>
                ))}
            </div>
        </section>
    );
};

export default Schemas;
