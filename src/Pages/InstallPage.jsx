import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getInstalledApp } from '../Utility/addToDB';

const InstallPage = () => {
    const [installApp,setInstallApp] = useState([]);
    const data = useLoaderData();

    useEffect(()=>{
        const installedAppData = getInstalledApp();
        const ConvertedInstalledApps = installedAppData.map(id => parseInt(id));
        const myAppList = data.filter(app => ConvertedInstalledApps.includes(app.id));
        setInstallApp(myAppList)
    },[])
    return (
        <div>
            <div className='text-center my-5'>
                <h1 className='font-bold text-5xl'>Your Installed Apps</h1>
                <p className='text-xl mt-3'>Explore All Trending Apps on the Market developed by us</p>
            </div>
            <div>
                <p>{installApp.length} Apps Installed</p>

                {
                    installApp.map(b=><App key={b.id} singleApp={b}></App>)
                }
            </div>
        </div>
    );
};

export default InstallPage;