import React, { use, useState } from 'react';

const Model = ({modelPromise}) => {
    const models = use(modelPromise)
    console.log(models)
    const [isSubcribed , setIsSubscribed] =useState(false)
    return (
        <div>
            <div className='text-center'>
                <h3 className='text-3xl font-bold'>Choose Your Al Model</h3>
                <p>One subscription gives you access to all fromlier Ai models </p>
            </div>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 p-4'>
                {
                    models.map(model  => <div className="shadow-lg rounded-lg overflow-hidden border bg-zinc-5 ">
                     
                        <div className='justify-center items-center'>
                            <img className='h-40 w-40 object-contain 'src={model.image}></img>
                        </div>
                        <div  className='p-4 space-y-5'>
                            <h2 className='text-2xl font-bold'>{model.title}</h2>
                            <p>{model.description}</p>
                            <di className="text-2xl font-bold ">${model.price}/month</di>
                            
                        </div>
                        <button className="p-2 btn w-full bg-red-500 text-white rounded-lg mt-5 {isSubcribed ? 'Subscribe' : 'Subscribe Now '}">Subscribe Now </button>
                    </div>)
                    
                }
            </div>
        </div>
    );
};

export default Model;