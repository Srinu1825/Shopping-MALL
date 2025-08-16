import React from 'react'

const WomenCollections = (props) => {
 const{title,image1,image2,image3,image4,image5,image6,price1,price2,price3,price4,price5,price6}=props.ladiesFashion


  return (
    <div className='collectionsSection'>
        <h2 style={{color:'green'}}>{title}</h2>
        
      <div className='bannerBox'>
           <img src="assets/LadiesBanner.gif" alt="" />
        </div>
     
        <div className='menImages'>
           <img src={image1}  alt={title}/><br />
           {/* <h3>Price:{price1}</h3><br /> */}
            <img src={image2}  alt={title}/><br />
               {/* <h3>Price:{price2}</h3><br /> */}
             <img src={image3}  alt={title}/><br />
                {/* <h3>Price:{price3}</h3><br /> */}
              <img src={image4}  alt={title}/><br />
                 {/* <h3>Price:{price4}</h3><br /> */}
               <img src={image5}  alt={title}/><br />
                  {/* <h3>Price:{price5}</h3><br /> */}
                <img src={image6}  alt={title}/><br />
                   {/* <h3>Price:{price6}</h3><br /> */}
        </div>

    </div>
  )

}

export default WomenCollections