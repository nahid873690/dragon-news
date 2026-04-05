import React from 'react';

const PricingCard = ({pricing}) => {
    console.log(pricing)
    return (
        <div>
            {/* { card hearder} */}
            <div>
                <h1 className="text-7xl">{pricing.name}</h1>
                <h4 className="text-3xl">{pricing.price}</h4>
            </div>
            {/* {card body} */}
            <div>
                
            </div>
        </div>
    );
};

export default PricingCard;