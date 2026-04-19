import React from "react";

const Card = ({ product }) => {

    const {id, name, price,} = product
  return (
    <div className="card bg-primary text-primary-content">
      <div className="card-body">
        <h2 className="card-title">Name : {name}</h2>
        <p>
         Price : {price}
        </p>
        <div className="card-actions justify-end">
          <button className="btn">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
