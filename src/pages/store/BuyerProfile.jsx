import ProfileForm from '../../components/ProfileForm/ProfileForm'
import layout from '../../styles/layout.module.css'

export default function BuyerProfile() {
  return (
    <div className={layout.stackLg}>
      <h1>My profile</h1>
      <ProfileForm title="Account details" />
    </div>
  )
}
