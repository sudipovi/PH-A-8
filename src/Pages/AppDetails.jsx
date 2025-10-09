import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadIcon from '../../src/assets/icon-downloads.png'
import ratingIcon from '../../src/assets/icon-ratings.png'
import reviewIcon from '../../src/assets/icon-review.png'

const AppDetails = () => {
    const {id} = useParams();
    const appId = parseInt(id);
    const data = useLoaderData();
    const singleApp = data.find(app=> app.id === appId);
    const {companyName, description, downloads, image, ratingAvg, ratings, reviews, size, title} = singleApp;
    return (
        <div className='container mx-auto my-9'>
            <div className='flex  justify-center-safe gap-10'>
                <figure>
                    <img src={image} alt="" />
                </figure>
                <div>
                    <h1 className='text-5xl font-bold'>{title}</h1>
                    <p>Developed by <span className='text-purple-600'>{companyName}</span></p>

                    <div className='my-5 flex justify-around gap-15'>
                        <div>
                            <figure>
                                <img src={downloadIcon} alt="" />
                                <p>Downloads</p>
                                <p className='text-4xl font-bold'>{downloads}M</p>
                            </figure>
                        </div>
                        <div>
                            <figure>
                                <img src={ratingIcon} alt="" />
                                <p>Rating</p>
                                <p className='text-4xl font-bold'>{ratingAvg}</p>
                            </figure>
                        </div>
                        <div>
                            <figure>
                                <img src={reviewIcon} alt="" />
                                <p>Review</p>
                                <p className='text-4xl font-bold'>{reviews}K</p>
                            </figure>
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-success text-white">Install now ({size}MB)</button>
                    </div>
                </div>
            </div>
            <div>
                <p className='font-bold text-2xl mt-5'>Discription</p>
                <p>{description}</p>
            </div>
            
        </div>
    );
};

export default AppDetails;