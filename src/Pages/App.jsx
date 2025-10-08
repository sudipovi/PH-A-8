import React from 'react';

const App = ({singleApp}) => {
    console.log(singleApp);

    const {title, companyName, image, ratingAvg, downloads} = singleApp;

    return (
        <div className="card bg-base-100 w-80 shadow-sm">
          <figure>
            <img
              src={image}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {title}
            </h2>
            <h2 className="card-title">
                {companyName}
            </h2>
            
            <div className="card-actions justify-between">
              <div className="badge badge-outline">
                <img src="../assets/icon-downloads.png" alt="" />
                <p>{downloads}</p>
              </div>
              <div className="badge badge-outline">
                <img src="../assets/icon-ratings.png" alt="" />
                <p>{ratingAvg}</p>
              </div>
            </div>
          </div>
        </div>
    );
};

export default App;