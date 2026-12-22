
import styles from "./Product.module.css";
import { useState ,useEffect } from 'react';
import axios from 'axios'

function Product() {

  let [Products,setProducts] =useState([])

  async function getData(){
    await axios.get('https://ecommerce.routemisr.com/api/v1/products')
    .then((response)=>{
      console.log(response.data.data)
      setProducts(response.data.data)
    })
    .catch((error)=>{
      console.log("Error")
    })
  }

  useEffect(()=>{
    getData()
  },[])

  return (
    <>
      <div className={`${styles.parent}`}>
            { Products.length > 0 ? Products.map((item)=>{
              return (
                <>
                  <div className={`${styles.card} `}>
                  {/* Image */}
                  <div className={styles.imageWrap}>
                    <img
                      src={item.imageCover}
                      alt="Product"
                      className={styles.image}
                    />
                  </div>

                  {/* Info */}
                  <div className={styles.body}>
                    <span className={styles.category}> {item.category.name}  </span>
                    <h3 className={styles.name}>{ item.name}</h3>
                    <p className={styles.price}>{item.price} EGP</p>

                    {/* Buttons */}
                    <div className={styles.actions}>
                      <button type="button" className={`btn ${styles.addBtn}`}>
                        Add to Cart
                      </button>
                      <a href="#" className={`btn ${styles.detailsBtn}`}>
                        Details
                      </a>
                    </div>
                  </div>
                </div>
                </>
              )
            }) :  <div className={`${styles.spinner}`}> <div className= {`spinner-grow text-primary`}></div> </div>  }
      </div>
    </>
  );
}

export default Product;