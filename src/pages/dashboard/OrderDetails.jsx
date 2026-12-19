import OrderDetailsContent from '../../components/OrderDetailsContent/OrderDetailsContent'
import layout from '../../styles/layout.module.css'

export default function OrderDetails() {
  return (
    <div className={layout.stackLg}>
      <h1>Order details</h1>
      <OrderDetailsContent />
    </div>
  )
}
