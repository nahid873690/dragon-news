import React, { use } from 'react';
import PricingCard from '../pricingCard/PricingCard';
import DaisyNev from '../DaisyNev/DaisyNev';

const PricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
   
    return (
        <div>
            <h2 className='text-5xl'>Get our Membership</h2>
            <div classname='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {/* {
                    pricingData.map(pricing => <PricingCard
                    key={pricing.id}
                    pricing={pricing}
                    ></PricingCard>)
                } */}
                {
                    pricingData.map(pricing => <DaisyNev
                        key={pricing.id}
                        pricing={pricing}
                    
                    ></DaisyNev>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;