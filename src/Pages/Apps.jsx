import React, { Suspense } from 'react';
import App from './App';
import { Link } from 'react-router';

const Apps = ({data}) => {
    // const [allApps, setAllApps] = useState([]);

    // useEffect(() => {
    //     fetch("/App.json")
    //     .then(res => res.json())
    //     .then(data => {
    //         setAllApps(data);
    //     })
    // },[])
    const seeMore =<>
        <Link to='/app'>
            <button className="btn btn-primary">See More</button>
        </Link>
    </>

    return (
    
        <div className='container mx-auto mb-9'>
            <div className='mb-9'>
                <h1 className='font-bold text-5xl mb-3'>Treanding Apps</h1>
                <p>Explore All Trending Apps on the Market developed by us</p>
            </div>

            <div className='grid grid-cols-4 gap-9'>
                <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
                    {
                        data.map((singleApp)=><App key={singleApp.id} singleApp={singleApp}></App>)
                    }
                </Suspense>
            </div>

            <div className='mt-9'>
                    {seeMore}
            </div>
            
        </div>
    );
};

export default Apps;