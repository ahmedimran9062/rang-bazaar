import { Link } from 'react-router-dom'
import OrderDetailsContent from '../../components/OrderDetailsContent/OrderDetailsContent'
import Icon from '../../components/Icon/Icon'
import layout from '../../styles/layout.module.css'

export default function OrderDetails() {
  return (
    <div className={layout.stackLg}>
      <div className={layout.stack}>
        <Link to="/dashboard/orders" className={layout.back}>
          <Icon name="arrowLeft" size={18} /> Back to orders
        </Link>
        <h1>Order details</h1>
      </div>
      <OrderDetailsContent backTo="/dashboard/orders" backLabel="Back to orders" />
    </div>
  )
}
