import style from './Cart.module.css';

const Cart = ({titulo, descripcion, precio,imagen, buttonText}) => {
    return (
        <div className={style.product}>
  <span className={style.product__price}>{precio}</span>
  <img className={style.product__image} src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/26438/shoe.png" alt={imagen} />
  <h1 className={style.product__title}>{titulo}</h1>
  <hr />
  <p>{descripcion}</p>
  <a href="#" className={`${style.product__btn} ${style.btn}`} >{buttonText}</a> 
</div> )

}

export default Cart;


