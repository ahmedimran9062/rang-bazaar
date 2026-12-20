import { Link } from 'react-router-dom'
import OrderDetailsContent from '../../components/OrderDetailsContent/OrderDetailsContent'
import Icon from '../../components/Icon/Icon'
import layout from '../../styles/layout.module.css'

export default function OrderDetails() {
  return (
    <div className={layout.stackLg}>
      <div className={layout.stack}>
        <Link to="/orders" className={layout.back}>
          <Icon name="arrowLeft" size={18} /> Back to my orders
        </Link>
        <h1>Order details</h1>
      </div>
      <OrderDetailsContent backTo="/orders" backLabel="Back to my orders" />
    </div>
  )
}
