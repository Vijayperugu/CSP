import React from 'react';
import '../../style/GovernmentSchema.css';

const GovernmentSchema = ({ category = "General" }) => {
  // 1. Data array for easy management
  const schemes = [
    {
      id: 1,
      title: "Post Matric Scholarship",
      description: "Financial assistance to students belonging to SC/ST/OBC categories for higher education.",
      eligibility: "Students studying post-matric courses",
      benefits: "Tuition fee reimbursement and stipend"
    },
    {
      id: 2,
      title: "National Means-cum-Merit Scholarship",
      description: "Scholarship provided to meritorious students from economically weaker sections.",
      eligibility: "Students securing above 55% marks",
      benefits: "Annual scholarship support"
    }
  ];

  return (
    <main className="scheme-list">
      {/* 2. Capitalize category dynamically */}
      <h2 className="scheme-list__title">
        {category.charAt(0).toUpperCase() + category.slice(1)} Schemes
      </h2>

      {/* 3. Loop through the data to create cards */}
      {schemes.map((scheme) => (
        <div className="scheme-card" key={scheme.id}>
          <h3 className="scheme-card__title">
            {scheme.title}
          </h3>

          <p className="scheme-card__text">
            {scheme.description}
          </p>

          <p className="scheme-card__meta">
            <strong>Eligibility:</strong> {scheme.eligibility}
          </p>

          <p className="scheme-card__meta">
            <strong>Benefits:</strong> {scheme.benefits}
          </p>
        </div>
      ))}
    </main>
  );
};

export default GovernmentSchema;
