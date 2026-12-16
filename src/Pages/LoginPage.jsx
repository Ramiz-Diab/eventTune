import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/Context'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, reload } from 'firebase/auth'
import { auth, db } from '../firebase/config'
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore'
import AuthFields from '../Forms/AuthFields'
import { authError } from '../labels'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useContext(AuthContext)
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('user')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const getFirestoreUserData = async (userEmail) => {
    try {
      const usersRef = collection(db, 'Users')
      const q = query(usersRef, where('email', '==', userEmail))
      const querySnapshot = await getDocs(q)
      if (!querySnapshot.empty) {
        const docSnap = querySnapshot.docs[0]
        return { id: docSnap.id, ...docSnap.data() }
      }
      return null
    } catch (error) {
      console.error('Error:', error)
      return null
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      let firebaseUser
      if (mode === 'login') {
        const userCredential = await signInWithEmailAndPassword(auth, email, password)
        firebaseUser = userCredential.user
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        firebaseUser = userCredential.user
        await updateProfile(firebaseUser, { displayName: name || (role === 'dj' ? 'DJ' : 'User') })
        await reload(firebaseUser)
      }

      const freshUser = auth.currentUser
      let firestoreData = null

      if (mode === 'login') {
        firestoreData = await getFirestoreUserData(freshUser.email)
      } else {
        firestoreData = {
          name: name || (role === 'dj' ? 'DJ' : 'User'),
          email: freshUser.email,
          phone: phone,
          profileImage: '',
          role: role,
          createdAt: new Date().toISOString(),
        }
        await addDoc(collection(db, 'Users'), firestoreData)
      }

      const user = {
        id: freshUser.uid,
        name: firestoreData?.name || (role === 'dj' ? 'DJ' : 'User'),
        email: firestoreData?.email || freshUser.email,
        phone: firestoreData?.phone || '',
        profileImage: firestoreData?.profileImage || '',
        role: firestoreData?.role || role,
      }

      login(user)
      navigate('/')
    } catch (err) {
      console.error(err)
      setError(authError(err))
    }
  }

  return (
    <div className="mx-auto max-w-[480px] px-4 pb-20 pt-8 md:pt-14">
      <h1 className="mb-5 text-3xl">{mode === 'login' ? 'أهلا فيك' : 'حساب جديد'}</h1>
      <AuthFields {...{ mode, setMode, role, setRole, name, setName, phone, setPhone, email, setEmail, password, setPassword, error, setError }} onSubmit={handleSubmit} />
    </div>
  )
}
