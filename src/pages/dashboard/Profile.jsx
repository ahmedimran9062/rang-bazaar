import ProfileForm from '../../components/ProfileForm/ProfileForm'
import layout from '../../styles/layout.module.css'

export default function Profile() {
  return (
    <div className={layout.stackLg}>
      <h1>Settings and profile</h1>
      <ProfileForm title="Account details" />
    </div>
  )
}
